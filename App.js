import React, {use, useState} from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';


let timer = null;
let ss = 0;
let mm = 0;
let hh = 0;


export default function App() {
const [numero, setNumero] = useState(0);
const [botao, setBotao] = useState(' INICIAR ');
const [ultimoTime, setUltimoTime] = useState(null)

function start() {
   if (timer !== null) {
    clearInterval(timer);
    timer = null;
    setBotao('INICIAR');

   }else {
     timer = setInterval(() => {
      ss++;
      if(ss === 60) {
        ss = 0;
        mm ++  
      }
       
      if(mm === 600) {
        mm = 0;
        hh++;
      }
      
     let format  = ( hh < 10 ? '0' + hh : hh) + ':' + (mm < 10 ? '0' + mm : mm) + ':' + (ss < 10 ? '0' + ss : ss);
     setNumero(format);
     

      
     }, 1000);

    setBotao('PARAR');

   }
}

function stop() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }



    setUltimoTime(numero);
   
    setNumero(0);
    ss = 0;
    mm = 0;
    hh = 0;
    return(setBotao('INICIAR'));
    




  }

  return (

    <View style={styles.container}>
      <Text style={styles.title}> CRONOMETRO</Text>
      
   
           <Image
            source={require('./src/crono.png')}
            style={styles.image}
           />

         <Text style={styles.tempo}> {numero} </Text>
        
            <View style={styles.btnArea}>

             <TouchableOpacity style={styles.button} onPress={ start }>
                 <Text style={styles.buttonText}> {botao} </Text>
             </TouchableOpacity>

             <TouchableOpacity style={styles.button} onPress={ stop }>
                 <Text style={styles.buttonText}> LIMPAR </Text>
             </TouchableOpacity>
       </View>

        <View style={styles.areaUltima}>
          <Text style={styles.timeUltima}> 
            { ultimoTime ? 'Ultimo tempo: ' + ultimoTime : 'Nenhum tempo registrado'}
          </Text>
        </View>



       
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00aeef',
    alignItems: 'center',
    justifyContent: 'center',
  
  },


   title:{
    marginTop: -60,
    color: '#fff',
    fontSize: 25,
    fontWeight: 'bold',
    height: 100,
    
   },




  tempo:{
    margin: -165,
    justifyContent: 'center',
    alignItems: 'center',
    color:'white',
    fontWeight: 'bold',
    fontSize: 45

  },

  btnArea:{
    flexDirection: 'row',
    marginTop: 290,
    height: 40,

  },

  button:{
   flex: 1,
   justifyContent: 'center',
   alignItems: 'center',
   backgroundColor: '#fff',
   height: 40,
   margin: 17,
   borderRadius: 9
  },

  buttonText:{
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00aeef'

  },

  areaUltima:{
    marginTop: 40,
  },

  timeUltima:{
    fontStyle: 'italic',
    fontSize: 28,
    color: '#fff',
    

  }


  


  

});
