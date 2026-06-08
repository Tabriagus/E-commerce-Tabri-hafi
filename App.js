import React, { useState, useRef } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Animated,
  ScrollView
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'

/* ================= CONFIG ================= */
const COLORS = {
  bg: '#05070f',
  panel: '#0b1220',
  line: '#1e293b',
  accent: '#22c55e',
  warn: '#facc15',
  danger: '#ef4444',
  text: '#e5e7eb',
  muted: '#94a3b8'
}

const INSTRUMENTS = {
  guitar: ['E', 'A', 'D', 'G', 'B', 'e'],
  ukulele: ['G', 'C', 'E', 'A'],
  bass: ['E', 'A', 'D', 'G']
}

/* ================= APP ================= */
export default function App() {
  const [screen, setScreen] = useState('login')
  const [tab, setTab] = useState('tuner')

  /* login */
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  /* profile */
  const [nama, setNama] = useState('')
  const [alamat, setAlamat] = useState('')
  const [hp, setHp] = useState('')

  /* tuner */
  const [instrument, setInstrument] = useState('guitar')
  const [note, setNote] = useState('-')
  const needle = useRef(new Animated.Value(0)).current

  /* metronome */
  const [bpm, setBpm] = useState(120)
  const [run, setRun] = useState(false)

  const tune = (n) => {
    setNote(n)
    Animated.sequence([
      Animated.timing(needle, {
        toValue: Math.random() * 50 - 25,
        duration: 120,
        useNativeDriver: true
      }),
      Animated.spring(needle, {
        toValue: 0,
        friction: 4,
        useNativeDriver: true
      })
    ]).start()
  }

  const rotate = needle.interpolate({
    inputRange: [-30, 30],
    outputRange: ['-55deg', '55deg']
  })

  /* ================= LOGIN ================= */
  if (screen === 'login') {
    return (
      <View style={styles.login}>
        <Ionicons name="musical-notes" size={90} color={COLORS.accent} />
        <Text style={styles.logo}>GITAR TUNER</Text>

        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor={COLORS.muted}
          onChangeText={setUsername}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={COLORS.muted}
          secureTextEntry
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => username && password && setScreen('main')}
        >
          <Text style={{ fontWeight: 'bold' }}>LOGIN</Text>
        </TouchableOpacity>
      </View>
    )
  }

  /* ================= MAIN ================= */
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {tab === 'tuner' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>TUNER</Text>

            {/* Instrument Selector */}
            <View style={styles.row}>
              {['guitar', 'ukulele', 'bass'].map((i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.instBtn,
                    instrument === i && { backgroundColor: COLORS.accent }
                  ]}
                  onPress={() => {
                    setInstrument(i)
                    setNote('-')
                  }}
                >
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>
                    {i.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Analog Scale */}
            <View style={styles.scale}>
              <Text style={styles.scaleText}>-</Text>
              <View style={styles.centerMark} />
              <Text style={styles.scaleText}>+</Text>
            </View>

            {/* Needle */}
            <View style={styles.meter}>
              <Animated.View
                style={[
                  styles.needle,
                  { transform: [{ rotate }] }
                ]}
              />
              <View style={styles.glow} />
            </View>

            <Text style={styles.note}>{note}</Text>
            <Text style={styles.status}>IN TUNE</Text>

            <View style={styles.row}>
              {INSTRUMENTS[instrument].map((s) => (
                <TouchableOpacity
                  key={s}
                  style={styles.string}
                  onPress={() => tune(s)}
                >
                  <Text style={{ color: 'white', fontSize: 18 }}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {tab === 'metro' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>METRONOME</Text>

            <Text style={styles.bpm}>{bpm}</Text>
            <Text style={styles.muted}>BPM</Text>

            <View style={styles.row}>
              <Ctrl icon="remove" onPress={() => setBpm(bpm - 5)} />
              <Ctrl
                icon={run ? 'pause' : 'play'}
                accent
                onPress={() => setRun(!run)}
              />
              <Ctrl icon="add" onPress={() => setBpm(bpm + 5)} />
            </View>
          </View>
        )}

        {tab === 'profile' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>PROFIL</Text>

            <Field label="Nama" value={nama} set={setNama} />
            <Field label="Alamat" value={alamat} set={setAlamat} />
            <Field label="No HP" value={hp} set={setHp} numeric />

            <TouchableOpacity
              style={styles.logout}
              onPress={() => setScreen('login')}
            >
              <Text style={{ fontWeight: 'bold' }}>LOGOUT</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* TAB BAR */}
      <View style={styles.tabBar}>
        <Tab icon="musical-note" label="Tuner" onPress={() => setTab('tuner')} />
        <Tab icon="timer" label="Metro" onPress={() => setTab('metro')} />
        <Tab icon="person" label="Profil" onPress={() => setTab('profile')} />
      </View>
    </View>
  )
}

/* ================= COMPONENTS ================= */
const Tab = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.tab} onPress={onPress}>
    <Ionicons name={icon} size={22} color="white" />
    <Text style={{ color: 'white', fontSize: 12 }}>{label}</Text>
  </TouchableOpacity>
)

const Ctrl = ({ icon, onPress, accent }) => (
  <TouchableOpacity
    style={[styles.ctrl, accent && { backgroundColor: COLORS.accent }]}
    onPress={onPress}
  >
    <Ionicons name={icon} size={28} color="white" />
  </TouchableOpacity>
)

const Field = ({ label, value, set, numeric }) => (
  <View style={{ marginBottom: 10 }}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={label}
      placeholderTextColor={COLORS.muted}
      value={value}
      keyboardType={numeric ? 'numeric' : 'default'}
      onChangeText={set}
    />
  </View>
)

/* ================= STYLE ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  login: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.bg
  },
  logo: {
    fontSize: 28,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 30
  },
  card: {
    backgroundColor: COLORS.panel,
    margin: 16,
    padding: 20,
    borderRadius: 22
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 14
  },
  input: {
    width: '100%',
    backgroundColor: COLORS.line,
    padding: 14,
    borderRadius: 14,
    color: COLORS.text,
    marginBottom: 10
  },
  loginBtn: {
    backgroundColor: COLORS.accent,
    padding: 14,
    borderRadius: 14,
    width: '80%',
    alignItems: 'center',
    marginTop: 10
  },
  scale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 30
  },
  scaleText: { color: COLORS.muted },
  centerMark: {
    width: 6,
    height: 14,
    backgroundColor: COLORS.accent,
    borderRadius: 3
  },
  meter: {
    height: 140,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  needle: {
    width: 4,
    height: 110,
    backgroundColor: COLORS.accent,
    borderRadius: 2
  },
  glow: {
    position: 'absolute',
    bottom: 0,
    width: 20,
    height: 20,
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    opacity: 0.3
  },
  note: {
    fontSize: 64,
    color: COLORS.text,
    textAlign: 'center'
  },
  status: {
    color: COLORS.accent,
    textAlign: 'center'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16
  },
  string: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.line,
    justifyContent: 'center',
    alignItems: 'center'
  },
  instBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: COLORS.line
  },
  bpm: {
    fontSize: 72,
    color: COLORS.text,
    textAlign: 'center'
  },
  muted: { color: COLORS.muted, textAlign: 'center' },
  ctrl: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.line,
    justifyContent: 'center',
    alignItems: 'center'
  },
  label: { color: COLORS.muted, marginBottom: 4 },
  logout: {
    backgroundColor: COLORS.danger,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20
  },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#020617',
    flexDirection: 'row'
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})