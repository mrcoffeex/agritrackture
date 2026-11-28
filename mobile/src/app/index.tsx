import AsyncStorage from '@react-native-async-storage/async-storage';
import { ComponentType, useEffect, useRef, useState, type Ref } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView, { type WebViewNavigation, type WebViewProps } from 'react-native-webview';

const Browser = WebView as unknown as ComponentType<WebViewProps & { ref?: Ref<WebView> }>;

const STORAGE_KEY = 'palayup.webUrl';
const BAKED_URL = process.env.EXPO_PUBLIC_WEB_URL?.trim() ?? '';

function normalizeUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return '';
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return url.toString().replace(/\/$/, '');
  } catch {
    return '';
  }
}

export default function HomeScreen() {
  const webRef = useRef<WebView>(null);
  const canGoBack = useRef(false);
  const [booting, setBooting] = useState(true);
  const [url, setUrl] = useState('');
  const [draft, setDraft] = useState(BAKED_URL);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (cancelled) return;
        const initial = normalizeUrl(saved || BAKED_URL);
        if (initial) {
          setUrl(initial);
          setDraft(initial);
        }
      })
      .finally(() => {
        if (!cancelled) setBooting(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'android' || !url) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack.current) {
        webRef.current?.goBack();
        return true;
      }
      setUrl('');
      setLoading(false);
      return true;
    });
    return () => sub.remove();
  }, [url]);

  async function connect() {
    const next = normalizeUrl(draft);
    if (!next) {
      setError('Enter the PalayUP address, like http://192.168.1.10:5173');
      return;
    }
    setError('');
    setLoading(true);
    await AsyncStorage.setItem(STORAGE_KEY, next);
    setUrl(next);
  }

  if (booting) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator color="#E8F6EE" />
      </View>
    );
  }

  if (!url) {
    return (
      <SafeAreaView style={styles.boot}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.formWrap}>
          <Text style={styles.brand}>PalayUP</Text>
          <Text style={styles.subtitle}>Farm to buyer</Text>
          <Text style={styles.help}>
            On your computer, run npm run dev. Then enter the Network URL Vite prints, including the port.
          </Text>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            placeholder="http://192.168.1.10:5173"
            placeholderTextColor="#8FB9A8"
            style={styles.input}
            returnKeyType="go"
            onSubmitEditing={connect}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Pressable style={styles.button} onPress={connect}>
            <Text style={styles.buttonLabel}>Open PalayUP</Text>
          </Pressable>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.boot} edges={['top']}>
      <View style={styles.bar}>
        <Text style={styles.barTitle}>PalayUP</Text>
        <Pressable
          onPress={() => {
            setLoading(false);
            setUrl('');
          }}
          hitSlop={8}>
          <Text style={styles.barAction}>Server</Text>
        </Pressable>
      </View>
      <Browser
        ref={webRef}
        source={{ uri: url }}
        style={styles.web}
        originWhitelist={['http://*', 'https://*']}
        allowsBackForwardNavigationGestures
        setSupportMultipleWindows={false}
        javaScriptEnabled
        domStorageEnabled
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        mixedContentMode="always"
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        onNavigationStateChange={(state: WebViewNavigation) => {
          canGoBack.current = state.canGoBack;
        }}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError('Could not open that address. Check that npm run dev is running and the phone is on the same Wi-Fi.');
          setUrl('');
        }}
      />
      {loading ? (
        <View style={styles.loading} pointerEvents="none">
          <ActivityIndicator color="#0B3D2E" />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    backgroundColor: '#0B3D2E',
  },
  formWrap: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '700',
  },
  subtitle: {
    color: '#52B788',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  help: {
    color: '#E8F6EE',
    fontSize: 15,
    lineHeight: 22,
  },
  input: {
    marginTop: 8,
    backgroundColor: '#124D3B',
    color: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  error: {
    color: '#F2C4C4',
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    marginTop: 8,
    backgroundColor: '#52B788',
    borderRadius: 16,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLabel: {
    color: '#0B3D2E',
    fontSize: 16,
    fontWeight: '700',
  },
  bar: {
    height: 44,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  barTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  barAction: {
    color: '#52B788',
    fontSize: 15,
    fontWeight: '600',
  },
  web: {
    flex: 1,
    backgroundColor: '#E8F6EE',
  },
  loading: {
    ...StyleSheet.absoluteFill,
    top: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(232, 246, 238, 0.72)',
  },
});
