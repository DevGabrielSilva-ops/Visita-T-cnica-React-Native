
import { View , StyleSheet, TouchableOpacity, Text, TextInput} from 'react-native';



export default function HomeScreen() {
  
  
  return (
    <View style={styles.container}>
      
      
      <View style={styles.formLayout}>
      <Text style={{fontSize: 20, marginBottom: 20, textAlign: 'center'}}>Faça Login Para Visita</Text>
      <Text style={{fontSize: 14, textAlign: 'center', color: 'gray'}}>Caso não tenha uma conta, clique em Registrar</Text>
      
      <TextInput
        placeholder="Digite o E-mail"
        style={{
          height: 40,
          width: 300,
          backgroundColor: 'rgb(205, 205, 205)',
          
          borderRadius: 6,
          margin: 10,
          
          paddingLeft: 10,
          color: 'black'
        }}
      />

      <TextInput
        placeholder="Digite a senha"
        style={{
          height: 40,
           width: 300,
          backgroundColor: 'rgb(205, 205, 205)',
          
          borderRadius: 6,
          margin: 10,
          paddingLeft: 10,
          color: 'black',
        }}
      /> 
      <View style={styles.buttonsLayout}>
        <TouchableOpacity onPress={() => navigation.navigate('/agendaVisitas')}>
          <Text style={styles.botao} >Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('/cadastro')} >
          <Text style={{marginLeft:48}} >Registrar</Text>
        </TouchableOpacity>
      
      </View>
         
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    
  },

  botao: {
    
    width: 100,
    height: 25,
    borderRadius: 6,
    textAlign: 'center',
    marginLeft: 9,
    paddingTop: 2,
      backgroundColor: 'rgb(6, 87, 251)',
      color: 'white',
      

  },


  formLayout: {
      display: 'flex',
      justifyContent: 'flex-end',
      boxShadow: '1px 8px 12px rgba(0, 0, 0, 0.45)',
      padding: 40,
      borderRadius: 6,
        
      
  },

  buttonsLayout: {
    display: 'flex',
    flexDirection: 'row',
    gap: 100,
  }
});

