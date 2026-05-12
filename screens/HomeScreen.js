import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import SONGS from '../data/songs';
import styles from '../style/AppStyle';

// 1. ใส่ { navigation } ในวงเล็บเพื่อรับ prop สำหรับการเปลี่ยนหน้า
export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎵 รายการเพลง</Text>

      {/* 2. เปลี่ยน xxxxx.map เป็น SONGS.map และตั้งชื่อตัวแปรข้างในว่า song */}
      {SONGS.map((song) => (
        <TouchableOpacity
          key={song.id}
          style={[styles.item, { borderLeftColor: song.color }]}
          onPress={() => navigation.navigate('Player', { id: song.id })}
        >
          {/* 3. ใส่ style ให้กับ emoji */}
          <Text style={styles.emoji}>{song.emoji}</Text>
          
          <View style={styles.info}>
            {/* 4. แสดงชื่อเพลงและศิลปินจากข้อมูลใน array */}
            <Text style={styles.songTitle}>{song.title}</Text>
            <Text style={styles.artist}>{song.artist}</Text>
          </View>

          {/* 5. แสดงเวลาความยาวเพลง และสัญลักษณ์ Play */}
          <Text style={styles.duration}>{song.duration}</Text>
          <Text style={styles.arrow}>▶</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}