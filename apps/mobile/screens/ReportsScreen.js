import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Alert
} from 'react-native';
import { obterRegistrosDoDia } from '../data/db';
import { pavilhoes } from '../data/pavilhoes';

const ReportsScreen = () => {
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [dataHoje] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    carregarRegistrosDoDia();
  }, []);

  const carregarRegistrosDoDia = async () => {
    try {
      const dados = await obterRegistrosDoDia(dataHoje);
      setRegistros(dados);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os registros');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await carregarRegistrosDoDia();
    setRefreshing(false);
  };

  const getNomePavilhao = (pavilhaoId) => {
    const pavilhao = pavilhoes.find(p => p.id === pavilhaoId);
    return pavilhao ? pavilhao.name : `Pavilhão ${pavilhaoId}`;
  };

  const calcularResumo = () => {
    const resumo = {
      totalRegistros: registros.length,
      totalAnimaisMortos: registros.reduce((sum, r) => sum + (r.animais_mortos || 0), 0),
      totalAnimaisDoentes: registros.reduce((sum, r) => sum + (r.animais_doentes || 0), 0),
      problemasAgua: registros.filter(r => !r.agua_funcionando).length,
      problemasAlimentacao: registros.filter(r => !r.alimentacao_ok).length,
      fossasSujas: registros.filter(r => !r.fossas_limpas).length,
      presencaPragas: registros.filter(r => r.presenca_pragas).length,
      temperaturaMedia: registros.length > 0 ? 
        (registros.reduce((sum, r) => sum + (r.temperatura || 0), 0) / registros.length).toFixed(1) : '0.0'
    };
    return resumo;
  };

  const agruparPorPavilhao = () => {
    const grupos = {};
    registros.forEach(registro => {
      const pavilhaoId = registro.pavilhao_id;
      if (!grupos[pavilhaoId]) {
        grupos[pavilhaoId] = [];
      }
      grupos[pavilhaoId].push(registro);
    });
    return grupos;
  };

  const resumo = calcularResumo();
  const registrosPorPavilhao = agruparPorPavilhao();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Carregando relatório...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl 
          refreshing={refreshing} 
          onRefresh={onRefresh} 
        />
      }
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Relatório Diário</Text>
        <Text style={styles.headerDate}>
          {new Date().toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          })}
        </Text>
      </View>

      {registros.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateTitle}>Nenhum registro encontrado</Text>
          <Text style={styles.emptyStateText}>
            Ainda não há registros para hoje. Comece fazendo a ronda nos pavilhões.
          </Text>
        </View>
      ) : (
        <>
          {/* Resumo Geral */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📊 Resumo Geral</Text>
            <View style={styles.resumoGrid}>
              <View style={styles.resumoCard}>
                <Text style={styles.resumoNumber}>{resumo.totalRegistros}</Text>
                <Text style={styles.resumoLabel}>Registros</Text>
              </View>
              <View style={styles.resumoCard}>
                <Text style={[styles.resumoNumber, { color: '#f44336' }]}>
                  {resumo.totalAnimaisMortos}
                </Text>
                <Text style={styles.resumoLabel}>Mortos</Text>
              </View>
              <View style={styles.resumoCard}>
                <Text style={[styles.resumoNumber, { color: '#ff9800' }]}>
                  {resumo.totalAnimaisDoentes}
                </Text>
                <Text style={styles.resumoLabel}>Doentes</Text>
              </View>
              <View style={styles.resumoCard}>
                <Text style={styles.resumoNumber}>{resumo.temperaturaMedia}°C</Text>
                <Text style={styles.resumoLabel}>Temp. Média</Text>
              </View>
            </View>
          </View>

          {/* Alertas */}
          {(resumo.problemasAgua > 0 || resumo.problemasAlimentacao > 0 || 
            resumo.fossasSujas > 0 || resumo.presencaPragas > 0) && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>⚠️ Problemas Detectados</Text>
              
              {resumo.problemasAgua > 0 && (
                <View style={styles.alertCard}>
                  <Text style={styles.alertText}>
                    🚰 {resumo.problemasAgua} parque(s) com problema de água
                  </Text>
                </View>
              )}
              
              {resumo.problemasAlimentacao > 0 && (
                <View style={styles.alertCard}>
                  <Text style={styles.alertText}>
                    🍽️ {resumo.problemasAlimentacao} parque(s) com problema de alimentação
                  </Text>
                </View>
              )}
              
              {resumo.fossasSujas > 0 && (
                <View style={styles.alertCard}>
                  <Text style={styles.alertText}>
                    🧹 {resumo.fossasSujas} parque(s) com fossas sujas
                  </Text>
                </View>
              )}
              
              {resumo.presencaPragas > 0 && (
                <View style={styles.alertCard}>
                  <Text style={styles.alertText}>
                    🐛 {resumo.presencaPragas} parque(s) com presença de pragas
                  </Text>
                </View>
              )}
            </View>
          )}

          {/* Registros por Pavilhão */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📋 Registros por Pavilhão</Text>
            
            {Object.keys(registrosPorPavilhao).map(pavilhaoId => (
              <View key={pavilhaoId} style={styles.pavilhaoSection}>
                <Text style={styles.pavilhaoTitle}>
                  {getNomePavilhao(parseInt(pavilhaoId))}
                </Text>
                
                {registrosPorPavilhao[pavilhaoId].map(registro => (
                  <View key={`${registro.pavilhao_id}-${registro.parque_number}`} style={styles.registroCard}>
                    <View style={styles.registroHeader}>
                      <Text style={styles.registroParque}>
                        Parque {registro.parque_number || 'N/A'}
                      </Text>
                      <Text style={styles.registroHora}>
                        {registro.hora_registro ? registro.hora_registro.substring(0, 5) : '--:--'}
                      </Text>
                    </View>
                    
                    <View style={styles.registroDetails}>
                      <Text style={styles.registroDetail}>
                        🌡️ {registro.temperatura || 'N/A'}°C
                      </Text>
                      
                      {registro.animais_mortos > 0 && (
                        <Text style={[styles.registroDetail, { color: '#f44336' }]}>
                          ☠️ {registro.animais_mortos} mortos
                        </Text>
                      )}
                      
                      {registro.animais_doentes > 0 && (
                        <Text style={[styles.registroDetail, { color: '#ff9800' }]}>
                          🤒 {registro.animais_doentes} doentes
                        </Text>
                      )}
                      
                      {!registro.agua_funcionando && (
                        <Text style={[styles.registroDetail, { color: '#f44336' }]}>
                          🚰 Problema de água
                        </Text>
                      )}
                      
                      {!registro.alimentacao_ok && (
                        <Text style={[styles.registroDetail, { color: '#f44336' }]}>
                          🍽️ Problema alimentação
                        </Text>
                      )}
                      
                      {!registro.fossas_limpas && (
                        <Text style={[styles.registroDetail, { color: '#ff9800' }]}>
                          🧹 Fossas sujas
                        </Text>
                      )}
                      
                      {registro.presenca_pragas && (
                        <Text style={[styles.registroDetail, { color: '#ff9800' }]}>
                          🐛 Presença de pragas
                        </Text>
                      )}
                    </View>
                    
                    {registro.observacoes && (
                      <Text style={styles.observacoes}>
                        💬 {registro.observacoes}
                      </Text>
                    )}
                  </View>
                ))}
              </View>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#2E7D32',
    padding: 20,
    paddingBottom: 25,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
    textAlign: 'center',
  },
  headerDate: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
  },
  section: {
    margin: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  resumoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  resumoCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    width: '48%',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  resumoNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
  },
  resumoLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  alertCard: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffeaa7',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  alertText: {
    color: '#856404',
    fontSize: 14,
    fontWeight: '500',
  },
  pavilhaoSection: {
    marginBottom: 20,
  },
  pavilhaoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 10,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    textAlign: 'center',
  },
  registroCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  registroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  registroParque: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  registroHora: {
    fontSize: 14,
    color: '#666',
  },
  registroDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  registroDetail: {
    fontSize: 12,
    color: '#333',
    marginRight: 15,
    marginBottom: 5,
  },
  observacoes: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    marginTop: 50,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default ReportsScreen;