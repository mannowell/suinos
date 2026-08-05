// screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl
} from 'react-native';
import { pavilhoes, getTotalAnimaisPavilhao } from '../data/pavilhoes';
import { obterStatusPavilhao } from '../data/db';

const HomeScreen = ({ navigation }) => {
  const [pavilhoesStatus, setPavilhoesStatus] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [dataHoje] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    carregarStatusPavilhoes();
  }, []);

  const carregarStatusPavilhoes = async () => {
    try {
      const statusPromises = pavilhoes.map(async (pavilhao) => {
        const registrosFeitos = await obterStatusPavilhao(pavilhao.id, dataHoje);
        const totalParques = pavilhao.parques.length;
        const status = registrosFeitos === totalParques ? 'Concluído' : 'Pendente';
        const progresso = `${registrosFeitos}/${totalParques}`;
        
        return {
          ...pavilhao,
          status,
          progresso,
          registrosFeitos
        };
      });

      const resultados = await Promise.all(statusPromises);
      setPavilhoesStatus(resultados);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar o status dos pavilhões');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await carregarStatusPavilhoes();
    setRefreshing(false);
  };

  const renderPavilhao = ({ item }) => {
    const totalAnimais = getTotalAnimaisPavilhao(item);
    const statusColor = item.status === 'Concluído' ? '#4CAF50' : '#FF9800';
    const statusIcon = item.status === 'Concluído' ? '✓' : '○';

    return (
      <TouchableOpacity 
        style={[styles.card, { borderLeftColor: statusColor }]}
        onPress={() => navigation.navigate('PavilionDetail', { pavilion: item })}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.pavilionName}>{item.name}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
            <Text style={styles.statusText}>{statusIcon} {item.status}</Text>
          </View>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>
            {item.parques.length} parques • {totalAnimais} animais
          </Text>
          <Text style={styles.progressText}>
            Progresso: {item.progresso}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const pavilhoesConcluidos = pavilhoesStatus.filter(p => p.status === 'Concluído').length;
  const totalPavilhoes = pavilhoes.length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ronda Diária</Text>
        <Text style={styles.headerDate}>{new Date().toLocaleDateString('pt-BR')}</Text>
        <Text style={styles.headerProgress}>
          {pavilhoesConcluidos}/{totalPavilhoes} pavilhões concluídos
        </Text>
      </View>

      <FlatList
        data={pavilhoesStatus}
        renderItem={renderPavilhao}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.listContainer}
      />

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.reportsButton}
          onPress={() => navigation.navigate('Reports')}
        >
          <Text style={styles.reportsButtonText}>📊 Ver Relatório</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2E7D32',
    padding: 20,
    paddingBottom: 25,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerDate: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  headerProgress: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
    marginTop: 5,
  },
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  pavilionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  footer: {
    padding: 15,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  reportsButton: {
    backgroundColor: '#1976D2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  reportsButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;