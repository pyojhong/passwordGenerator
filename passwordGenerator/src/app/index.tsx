import { View, Text, StyleSheet, ScrollView, Pressable} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import passwordGen from './passwordGen';

import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { useState, useEffect} from 'react';

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);
  const [passwordList, setPasswordList] = useState<string[]>([]); // 화면 렌더링

  function savePassword(password: string) {
    try {
      setPasswordList((prev) => [password, ...prev]);
    } catch(e) {
      console.log('패스워드 저장 에러', e);
    }
  }

  const storeData = async (value: object) => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('passwordList', jsonValue);
    } catch(e) {
      console.log(`패스워드 저장 에러 발생`, e);
    }
  };

  const getData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('passwordList');
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch(e) {
      console.log('데이터 로딩 에러 발생', e);
    } 
  };

  function deleteList(passIndex: number) {
    setPasswordList((prev) => prev.filter((_, index) => index !== passIndex));
  } // filter 가 삭제할 인덱스(passIndex) 가 아닌 것만 남긴 새 배열을 한 번에 만들어 줌
  // filter 는 element, index 의 원소 값을 받지만, element 를 쓰지 않으니 _ 라고 표기한 것


  useEffect(() => {
    getData().then((saved) => {
      if (Array.isArray(saved)) {
        setPasswordList(saved);
      }
      setLoading(true);
    });
  }, []);

  useEffect(() => {
    if (!loading) return;
    storeData(passwordList);
  }, [passwordList, loading]);

  return (
    <View style={styles.container}>
      <View style={styles.titleView}>
        <Text style={styles.titleText}>패스워드 생성기</Text>
      </View>

      <View style={styles.mainView}>
        <View>
          <Text style={styles.mainViewText}>패스워드 목록</Text>
        </View>
        <ScrollView style={styles.scrollViewContainer} contentContainerStyle={styles.scrollContent}>
          <View>
            {passwordList.map((element, index) => (
              <View key={index} style={styles.passwordListView}>
                <Text style={styles.passwordListStyle}>구글</Text>
                <Text style={styles.passwordListStyle}>{element}</Text>
                <Pressable onPress={() => deleteList(index)}>
                  <MaterialIcons name="delete-outline" style={styles.passwordListStyleDelete} />
                </Pressable>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
      <View style={styles.bottomView}>
        <Pressable onPress={() => {
          const password = passwordGen();
          if (password !== null) {
            savePassword(password);
          } else {
            console.log('null 에러 발생');
            return;
          }
          console.log(password);
        }}>
          {({pressed}) => (
            <View style={styles.buttonBox}>
              <Entypo name="squared-plus" style={pressed ? styles.bottomButtonTextPressed : styles.bottomButtonText}/>
            </View>
            )}
        </Pressable>
      </View>
    </View>
  );
}


const GREY = '#5e5d5d';
const RED = '#d23232';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3f1f7',
  },
  titleView: {
    backgroundColor: 'red',
    paddingTop: 15,
    paddingBottom: 15,
    paddingLeft: 25,
    marginTop: 60,
    marginHorizontal: 10,
    borderRadius: 24,
  },
  titleText: {
    fontSize: 32,
  },
  scrollViewContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1, //내용이 적어도 ScroolView 높이를 채움
  },
  mainView: {
    flex: 1,
    paddingTop: 15,
    paddingBottom: 15,
    paddingLeft: 25,
    marginTop: 10,
    marginBottom: 10,
    marginHorizontal: 10,
    backgroundColor: 'green',
  },
  mainViewText: {
    fontSize: 32,
    marginBottom: 7,
  },
  passwordListView: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginRight: 25,
    borderRadius: 10,
  },
  passwordListStyle: {
    fontSize: 21,
    paddingVertical: 6,
    paddingHorizontal: 15,
  },
    passwordListStyleDelete: {
    fontSize: 24,
    paddingVertical: 6,
    paddingHorizontal: 15,
    color: RED,
  },
  bottomView: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    marginTop: 5,
    marginBottom: 45,
    marginHorizontal: 10,
    backgroundColor: 'cyan',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonBox: {
    backgroundColor: 'yellow',
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  bottomText: {
    fontSize: 32,
  },
  bottomButtonTextPressed: {
    fontSize: 32,
    color: GREY,
  },
  bottomButtonText: {
    fontSize: 32,
  },
});
