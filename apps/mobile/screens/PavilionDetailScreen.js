// screens/PavilionDetailScreen.js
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
import { verificarRegistroExiste } from '../data/db';

const PavilionDetailScreen = ({ route, navigation }) => {
  const { pavilion } = route.params;
  const [parquesStatus, setParquesStatus] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [dataHoje] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    carregarStatusParques();
  }, []);

  const carregarStatusParques = async () => {
    try {
      const statusPromises = pavilion.parques.map(async (parqueNum) => {
        const jaRegistrado = await verificarRegistroExiste(pavilion.id, parqueNum, dataHoje);
        return {
          numero: parqueNum,
          status: jaRegistrado ? 'Concluído' : 'Pendente',
          animais: pavilion.animaisPorParque
        };
      });

      const resultados = await Promise.all(statusPromises);
      setParquesStatus(resultados);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar o status dos parques');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await carregarStatusParques();
    setRefreshing(false);
  };

  const renderParque = ({ item }) => {
    const statusColor = item.status === 'Concluído' ? '#4CAF50' : '#FF9800';
    const statusIcon = item.status === 'Concluído' ? '✓' : '○';

    return (
      <TouchableOpacity 
        style={[styles.parqueCard, { borderLeftColor: statusColor }]}
        onPress={() => navigation.navigate('CheckForm', { 
          pavilhaoId: pavilion.id,
          parqueNumber: item.numero,
          onComplete: carregarStatusParques
        })}
      >
        <View style={styles.parqueHeader}>
          <Text style={styles.parqueTitle}>Parque {item.numero}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
            <Text style={styles.statusText}>{statusIcon} {item.status}</Text>
          </View>
        </View>
        
        <Text style={styles.parqueInfo}>
          {item.animais} animais aproximadamente
        </Text>
        
        <Text style={styles.actionText}>
          {item.status === 'Concluído' ? 'Toque para revisar' : 'Toque para registrar'}
        </Text>
      </TouchableOpacity>
    );
  };

  const parquesConcluidos = parquesStatus.filter(p => p.status === 'Concluído').length;
  const totalParques = pavilion.parques.length;
  const totalAnimais = totalParques * pavilion.animaisPorParque;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{pavilion.name}</Text>
        <Text style={styles.headerInfo}>
          {totalParques} parques • {totalAnimais} animais
        </Text>
        <Text style={styles.headerProgress}>
          Progresso: {parquesConcluidos}/{totalParques} parques
        </Text>
      </View>

      <FlatList
        data={parquesStatus}
        renderItem={renderParque}
        keyExtractor={(item) => item.numero.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.listContainer}
        numColumns={2}
      />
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
  headerInfo: {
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
    padding: 10,
  },
  parqueCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    margin: 5,
    flex: 1,
    borderLeftWidth: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  parqueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  parqueTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  parqueInfo: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 11,
    color: '#2E7D32',
    fontStyle: 'italic',
  },
});

export default PavilionDetailScreen;