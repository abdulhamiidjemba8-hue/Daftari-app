const config = {
  appId: 'com.abdulhamiid.daftari',
  appName: 'Daftari',
  webDir: 'www',
  server: {
    androidScheme: 'https',
    cleartext: true,
    allowNavigation: ['*']
  },
  android: {
    allowMixedContent: true
  },
  plugins: {
    TextToSpeech: {},
    SpeechRecognition: {
      language: 'ar-SA'
    }
  }
};

module.exports = config;
