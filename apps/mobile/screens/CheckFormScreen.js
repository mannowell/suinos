// screens/CheckFormScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { salvarRegistro } from '../data/db';

const CheckFormScreen = ({ route, navigation }) => {
  const { pavilhaoId, parqueNumber, onComplete } = route.params;
  
  const [formData, setFormData] = useState({
    animaisMortos: '0',
    animaisDoentes: '0',
    aguaFuncionando: true,
    alimentacaoOk: true,
    temperatura: '',
    fossasLimpas: true,
    presencaPragas: false,
    observacoes: ''
  });

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!formData.temperatura.trim()) {
      Alert.alert('Atenção', 'Por favor, informe a temperatura registrada');
      return;
    }

    if (isNaN(parseFloat(formData.temperatura))) {
      Alert.alert('Atenção', 'Por favor, informe uma temperatura válida');
      return;
    }

    setLoading(true);

    try {
      const agora = new Date();
      const registro = {
        pavilhaoId,
        parqueNumber,
        animaisMortos: parseInt(formData.animaisMortos) || 0,
        animaisDoentes: parseInt(formData.animaisDoentes) || 0,
        aguaFuncionando: formData.aguaFuncionando,
        alimentacaoOk: formData.alimentacaoOk,
        temperatura: parseFloat(formData.temperatura),
        fossasLimpas: formData.fossasLimpas,
        presencaPragas: formData.presencaPragas,
        observacoes: formData.observacoes,
        dataRegistro: agora.toISOString().split('T')[0],
        horaRegistro: agora.toTimeString().split(' ')[0]
      };

      await salvarRegistro(registro);
      
      Alert.alert(
        'Sucesso',
        'Registro salvo com sucesso!',
        [
          {
            text: 'OK',
            onPress: () => {
              if (onComplete) onComplete();
              navigation.goBack();
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o registro');
    } finally {
      setLoading(false);
    }
  };

  const BooleanSelector = ({ label, value, onValueChange, trueText = 'Sim', falseText = 'Não' }) => (
    <View style={styles.booleanContainer}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.booleanButtons}>
        <TouchableOpacity
          style={[styles.booleanButton, value && styles.booleanButtonSelected]}
          onPress={() => onValueChange(true)}
        >
          <Text style={[styles.booleanButtonText, value && styles.booleanButtonTextSelected]}>
            {trueText}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.booleanButton, !value && styles.booleanButtonSelected]}
          onPress={() => onValueChange(false)}
        >
          <Text style={[styles.booleanButtonText, !value && styles.booleanButtonTextSelected]}>
            {falseText}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Parque {parqueNumber}</Text>
          <Text style={styles.headerSubtitle}>
            {new Date().toLocaleDateString('pt-BR')} • {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Animais Mortos</Text>
              <TextInput
                style={styles.numberInput}
                value={formData.animaisMortos}
                onChangeText={(text) => setFormData({...formData, animaisMortos: text})}
                keyboardType="numeric"
                placeholder="0"
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Animais Doentes</Text>
              <TextInput
                style={styles.numberInput}
                value={formData.animaisDoentes}
                onChangeText={(text) => setFormData({...formData, animaisDoentes: text})}
                keyboardType="numeric"
                placeholder="0"
              />
            </View>
          </View>

          <BooleanSelector
            label="Sistema de água funcionando?"
            value={formData.aguaFuncionando}
            onValueChange={(value) => setFormData({...formData, aguaFuncionando: value})}
          />

          <BooleanSelector
            label="Sistema de alimentação OK?"
            value={formData.alimentacaoOk}
            onValueChange={(value) => setFormData({...formData, alimentacaoOk: value})}
          />

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Temperatura (°C) *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.temperatura}
              onChangeText={(text) => setFormData({...formData, temperatura: text})}
              keyboardType="numeric"
              placeholder="Ex: 22.5"
            />
          </View>

          <BooleanSelector
            label="Fossas limpas?"
            value={formData.fossasLimpas}
            onValueChange={(value) => setFormData({...formData, fossasLimpas: value})}
          />

          <BooleanSelector
            label="Presença de pragas?"
            value={formData.presencaPragas}
            onValueChange={(value) => setFormData({...formData, presencaPragas: value})}
            trueText="Sim"
            falseText="Não"
          />

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Observações</Text>
            <TextInput
              style={styles.textArea}
              value={formData.observacoes}
              onChangeText={(text) => setFormData({...formData, observacoes: text})}
              multiline
              numberOfLines={4}
              placeholder="Descreva qualquer situação relevante..."
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.saveButton, loading && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Salvando...' : '💾 Salvar Registro'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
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
  headerSubtitle: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
  },
  form: {
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  halfWidth: {
    width: '48%',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#333',
  },
  numberInput: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  textArea: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#333',
    minHeight: 100,
  },
  booleanContainer: {
    marginBottom: 20,
  },
  booleanButtons: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 4,
  },
  booleanButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  booleanButtonSelected: {
    backgroundColor: '#2E7D32',
  },
  booleanButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  booleanButtonTextSelected: {
    color: 'white',
  },
  footer: {
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  saveButton: {
    backgroundColor: '#2E7D32',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CheckFormScreen;