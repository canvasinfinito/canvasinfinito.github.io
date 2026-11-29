'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"aprovar/index.html": "18f433b391666fa991340abce065fec3",
"ARTEFATOS-DO-DRIFT.txt": "3715ed6f6538061d6b17e14909432bf6",
"assets/AssetManifest.bin": "c134ba27334132b5188a975512e2fcb4",
"assets/AssetManifest.bin.json": "0794f0bedc10ae26e52239b2c11a3881",
"assets/AssetManifest.json": "c5a8d450aceee5b612a70bc1ad6467d1",
"assets/assets/dicionario/en.bin.gz": "32d0f858e8280723dde8bb7e80c4b0fa",
"assets/assets/dicionario/LICENCA-DICIONARIO-EN.txt": "8fa7758c8dfa8dd492519990025e4943",
"assets/assets/dicionario/LICENCA-DICIONARIO.txt": "d7a2db707fdd2f73ba68da72269a4d98",
"assets/assets/dicionario/pt-br.bin.gz": "e2c2be051b5c637dc4748f744cffe9d4",
"assets/assets/dicionario/vero-en.bin.gz": "320fbfd0c7221543389a43748ade499c",
"assets/assets/dicionario/vero-pt.bin.gz": "67da15693a1a2dbcd7715228fa1f4f2b",
"assets/assets/fonts/AtkinsonHyperlegibleNext-Variable.ttf": "4cb8eaa42c20e9c16b242d2fd5be4d7d",
"assets/assets/fonts/JetBrainsMono-Variable.ttf": "4d05bb0e4a6903fc39fac52353f8e3d9",
"assets/assets/fonts/LICENCA-ATKINSON-HYPERLEGIBLE.txt": "6783603c82821e14899357132c46e567",
"assets/assets/fonts/LICENCA-INTER.txt": "9764b71aaf18c8009383b73ba7f7dc46",
"assets/assets/fonts/LICENCA-JETBRAINS-MONO.txt": "a3c0bd543d9c4224a1af07527a88e497",
"assets/assets/fonts/pdf/AtkinsonDoc-Bold.ttf": "406e2fec92066b7e0a7ac4d5978a0a3b",
"assets/assets/fonts/pdf/AtkinsonDoc-Regular.ttf": "f4bbb769c6e33c06bb67025ff3e1ff31",
"assets/FontManifest.json": "bb8e89403a1cef738d8a4b7bf47dd0f2",
"assets/fonts/MaterialIcons-Regular.otf": "c0ad29d56cfe3890223c02da3c6e0448",
"assets/NOTICES": "f5b29350b0a76ea70c1e0d075ad3ccae",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/record_web/assets/js/record.fixwebmduration.js": "1f0108ea80c8951ba702ced40cf8cdce",
"assets/packages/record_web/assets/js/record.worklet.js": "8a5f575ecdf23f21bcae8204882d54bb",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-asr.js": "8e70b132898ba8c6f8483f58a860ea4b",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-kws.js": "e581736e025ef5304df069417d433f42",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-punctuation.js": "e0ad015fd2524d5936e81808c6d57f4b",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-speaker-diarization.js": "7f2f783e9ec10855e84cdc7c3384d952",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-speech-enhancement.js": "915642807b9798543c7ae9fbaa431a48",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-tts.js": "16baa681565e69b74a6ef27624cb4e28",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-vad.js": "11faca320f901dd7e5425c0c4ef05d81",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-wasm-web.js": "2de132b0ae08f8f81c338845923babad",
"assets/packages/sherpa_onnx_web/assets/sherpa-onnx-wasm-web.wasm": "68beb47d2ccceccede07a365a0610eda",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"avisos/sentinela.js": "33d2f3b4150bf28abd06db5514192d7e",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"capturas/a-home-na-janela.png": "6c003e09f9e81d1584312861f6378384",
"capturas/a-home-no-celular.png": "7bfe7da618577aca687a8c35d30a2a17",
"capturas/apps/agenda-claro.webp": "b39a0700b3bed0cb909708d95517ffd0",
"capturas/apps/agenda.webp": "24e32e945a1fd6a2941bd4a7885286b2",
"capturas/apps/arquivos-claro.webp": "ea5347511e3e3a078e3d9d34e79d9497",
"capturas/apps/arquivos.webp": "fc9615244c45c94ca5dc3eef098aaa80",
"capturas/apps/canvas-livre-claro.webp": "9ffef5dff24b5bb30bae47b753c2b0f8",
"capturas/apps/canvas-livre.webp": "2c01233aef5e4c4a5784d2580d883893",
"capturas/apps/canvas-projetos-claro.webp": "077929b590cf01055b19a84cc00c9a76",
"capturas/apps/canvas-projetos.webp": "738de9eed70c700bda4ec860884bfd30",
"capturas/apps/chat-claro.webp": "111cca07230cbb9d0697f8ae16fa6779",
"capturas/apps/chat.webp": "42882e4558a70573a5e0d3a0932bac0f",
"capturas/apps/clientes-claro.webp": "aa90f6408a41d1e9e02aaaa78fa1745c",
"capturas/apps/clientes.webp": "51be05b9a2a093287a4931010ab0630a",
"capturas/apps/compras-claro.webp": "736ccbd1734fb499d0d3b64ff1b57708",
"capturas/apps/compras.webp": "f2f940536ee1e91a79ff095904f735fb",
"capturas/apps/financas-claro.webp": "d2802f730cb07cd39804c61f78f58e3e",
"capturas/apps/financas.webp": "1824e1c40afe7b3454e8ad348671d441",
"capturas/apps/kanban-claro.webp": "8fcd38364b21542c914288414c2ad2af",
"capturas/apps/kanban.webp": "9951720ed4b13adb82ef3b295231a1be",
"capturas/apps/metas-claro.webp": "2acab0518bbf9979c56e04469269ef7d",
"capturas/apps/metas.webp": "2c4f862021545d293c4af232490b1d50",
"capturas/apps/notas-claro.webp": "dd45194e2dd42c3c19a0f8592fc34f24",
"capturas/apps/notas.webp": "6a2e620c0fc263faa6b157a56629abd5",
"capturas/apps/pedidos-claro.webp": "95f67055ce7ab4eb30e72e173f91abfc",
"capturas/apps/pedidos.webp": "cd5d8426a1996ddbdabe4608ad9f24dc",
"capturas/apps/pessoas-claro.webp": "524d455aa41da8565f6aa1e1ec28afd8",
"capturas/apps/pessoas.webp": "905c98ae8feef4d28a2feccffea0e3dc",
"capturas/apps/tarefas-claro.webp": "4ddf72249852af6d87e70b1cfc356a15",
"capturas/apps/tarefas.webp": "4149b35fab7820c0aed346568f4e285a",
"capturas/vitrine-agenda-celular-claro.png": "ee59b0c6a5d9e40ac0471a7567618a76",
"capturas/vitrine-agenda-celular-claro.webp": "f7a16980f0baa4667e4d5495148fb8a4",
"capturas/vitrine-agenda-celular-escuro.png": "2d0d190b1d5ccab8f0ec0bc545a37961",
"capturas/vitrine-agenda-celular-escuro.webp": "1bded57dc2801e417ad0cd4c2b3f30d2",
"capturas/vitrine-agenda-janela-claro.png": "aaac69322fdf749c1cccbc4e3ded9762",
"capturas/vitrine-agenda-janela-claro.webp": "8f58ffce3d20943c6ce44f9c3470d2fd",
"capturas/vitrine-agenda-janela-escuro.png": "c2216334528c5e858e6ea1c5c9ecbf1e",
"capturas/vitrine-agenda-janela-escuro.webp": "a1973fee2b96be9601615c47e672a65a",
"capturas/vitrine-arquivos-celular-claro.png": "ff084d14c786f9960dcac4fd1d21a375",
"capturas/vitrine-arquivos-celular-claro.webp": "9f838aa8a1969d8cc7b56250d0360ca5",
"capturas/vitrine-arquivos-celular-escuro.png": "9b3cee936bc3f35cbed27f5cdc5d6bd9",
"capturas/vitrine-arquivos-celular-escuro.webp": "daee4163ca2522d6697bdeddb68a68e6",
"capturas/vitrine-arquivos-janela-claro.png": "474d534883fcabf1e6e79564aad09ad3",
"capturas/vitrine-arquivos-janela-claro.webp": "ab7103bd0cbbb0433bfcf15d8850d033",
"capturas/vitrine-arquivos-janela-escuro.png": "04a1b86b33074294b1fdccaf8979b65b",
"capturas/vitrine-arquivos-janela-escuro.webp": "4ebede91a3c6724e73fc0af698f13711",
"capturas/vitrine-chat-celular-claro.png": "0d1c97adf6146c954966887759c202e3",
"capturas/vitrine-chat-celular-claro.webp": "ae40697dd1970695924ff4e00d29b482",
"capturas/vitrine-chat-celular-escuro.png": "6a36794f8e0ea0d38c10284e689cec90",
"capturas/vitrine-chat-celular-escuro.webp": "475c06b8049422efaf6560e82ad525e7",
"capturas/vitrine-chat-janela-claro.png": "2b3b9ac2a07573d68d9fbefd3e1fba11",
"capturas/vitrine-chat-janela-claro.webp": "b9d671fd7b2312b3a0b6194098377b3d",
"capturas/vitrine-chat-janela-escuro.png": "5b93b74657c0bbbbffe03cb863a9b518",
"capturas/vitrine-chat-janela-escuro.webp": "53708c86134551f7ca5f0ec2fe08a25a",
"capturas/vitrine-clientes-celular-claro.png": "fdd2dd7594f99abee3e09a47743f8145",
"capturas/vitrine-clientes-celular-claro.webp": "a830d351350a6a5f880acf7dbee5c6d2",
"capturas/vitrine-clientes-celular-escuro.png": "aeb6adb958ecc43cbd79262c2a7450ce",
"capturas/vitrine-clientes-celular-escuro.webp": "0257b52662392fdde430cd12a0a90f35",
"capturas/vitrine-clientes-janela-claro.png": "610f5704b02ef6906193bb5c7a1dc95b",
"capturas/vitrine-clientes-janela-claro.webp": "843452f1ae4ff8d484ba7483e19f8f88",
"capturas/vitrine-clientes-janela-escuro.png": "2a3cfefce25c7b61165c3c1896084f1f",
"capturas/vitrine-clientes-janela-escuro.webp": "d4a4add0f3812e5a25d7d10c9d2cef3f",
"capturas/vitrine-compras-celular-claro.png": "5ed26a9b67adc9ee379684c26bf61bec",
"capturas/vitrine-compras-celular-claro.webp": "292e9220398384e67e00698212280135",
"capturas/vitrine-compras-celular-escuro.png": "f997e62df082b7fc0978c7ed02adc07c",
"capturas/vitrine-compras-celular-escuro.webp": "93309f2a4d5a229b73b7737899316f36",
"capturas/vitrine-compras-janela-claro.png": "8f2b4aad67deadba0d34ead37c8b1ce0",
"capturas/vitrine-compras-janela-claro.webp": "01b9d46f9fc167f141596cd35e7c0c23",
"capturas/vitrine-compras-janela-escuro.png": "4e1a63e902993ab85b7bae142768119f",
"capturas/vitrine-compras-janela-escuro.webp": "a348e983cb92cde2782173c638640c91",
"capturas/vitrine-financas-caixa-celular-claro.png": "eee6a5e536ae915f98c6ddc0487f1d9b",
"capturas/vitrine-financas-caixa-celular-claro.webp": "7b8278f3bf8ea41c8c4b1752866c3f43",
"capturas/vitrine-financas-caixa-celular-escuro.png": "35b566d1ab365cce6c0da2fbd82457d5",
"capturas/vitrine-financas-caixa-celular-escuro.webp": "0ded9a54d9727363d45c505fa604591f",
"capturas/vitrine-financas-caixa-janela-claro.png": "acc29c1557880416b8b22a78869fdfda",
"capturas/vitrine-financas-caixa-janela-claro.webp": "4bb22d3803a0db97476d73e56a06304c",
"capturas/vitrine-financas-caixa-janela-escuro.png": "2b78ae5517d63b8343baf6c2a6f75cf4",
"capturas/vitrine-financas-caixa-janela-escuro.webp": "cd189a07725228282f16fd6645338613",
"capturas/vitrine-financas-celular-claro.png": "d4fbc5d9910a350f82fabf2dba23c8f4",
"capturas/vitrine-financas-celular-claro.webp": "bb23fa4502a302846f9d2e5843bb08be",
"capturas/vitrine-financas-celular-escuro.png": "05fcc53019f950417e330ebcaf134acb",
"capturas/vitrine-financas-celular-escuro.webp": "ea27bd1511a7adee58efc20a724cfb14",
"capturas/vitrine-financas-janela-claro.png": "8e4ef6c8e81351e5d6c5998c60811555",
"capturas/vitrine-financas-janela-claro.webp": "f26a43bed0dc0a80f9e49692c67ded0b",
"capturas/vitrine-financas-janela-escuro.png": "58f00ef91d155ee5b48d074719a75a01",
"capturas/vitrine-financas-janela-escuro.webp": "73637ffea34e9cf8f2fdc8fd2cbb9250",
"capturas/vitrine-home-celular-claro.png": "decca80b1407faeef9171f956dd167a9",
"capturas/vitrine-home-celular-claro.webp": "ae687bff336f13d1caabfff35372451f",
"capturas/vitrine-home-celular-escuro.png": "d7844f2e7f502b66364cc18bf2da179c",
"capturas/vitrine-home-celular-escuro.webp": "6e9af80e93feaa30a4c1518ef38d84bd",
"capturas/vitrine-home-corporativo-celular-claro.png": "7bf0b00863e605366ec55ee7d01c5320",
"capturas/vitrine-home-corporativo-celular-claro.webp": "f362ffe763d0a02cc2e24dec7bd929db",
"capturas/vitrine-home-corporativo-celular-escuro.png": "3b1820514ea423b628ffb071fe32c04f",
"capturas/vitrine-home-corporativo-celular-escuro.webp": "5a18d3df83fb5da10d0c409aa8fa57b7",
"capturas/vitrine-home-corporativo-janela-claro.png": "baac868afc9749656f0febb491785785",
"capturas/vitrine-home-corporativo-janela-claro.webp": "dadacd3b470b42659dce89c09a30abc3",
"capturas/vitrine-home-corporativo-janela-escuro.png": "54cee2038205f110b8c8967d09962d75",
"capturas/vitrine-home-corporativo-janela-escuro.webp": "8a29bc9043bab6f93a07216cee4e6565",
"capturas/vitrine-home-janela-claro.png": "a6414d563a697011d85b25d625f546d1",
"capturas/vitrine-home-janela-claro.webp": "f518d64da68f46cc5d1e469bf53a0cf5",
"capturas/vitrine-home-janela-escuro.png": "1dadebacab61f6f6f4ae65fb387d44c4",
"capturas/vitrine-home-janela-escuro.webp": "2d5d79072edc9a1004d9275cd6670b55",
"capturas/vitrine-kanban-celular-claro.png": "f63600ef789fc682e193731ac7a298b7",
"capturas/vitrine-kanban-celular-claro.webp": "2cbfc14eb2ceb21ab52d269f940ee292",
"capturas/vitrine-kanban-celular-escuro.png": "c55ed92284c9fb10efa2a2347aa95b04",
"capturas/vitrine-kanban-celular-escuro.webp": "44bc2ec65766f2041510ba4565577758",
"capturas/vitrine-kanban-janela-claro.png": "b94c80c9cf6b9ac6a21862557fe015b2",
"capturas/vitrine-kanban-janela-claro.webp": "1afc5637bff7c8c909ecce40a44f019e",
"capturas/vitrine-kanban-janela-escuro.png": "6a2455eeb7848f724801e0c553a0df6b",
"capturas/vitrine-kanban-janela-escuro.webp": "8e9eb7cfc9885d9079a98a72edb1f00a",
"capturas/vitrine-livre-celular-claro.png": "97c7e56536c140529842f3ec5dc82c90",
"capturas/vitrine-livre-celular-claro.webp": "f7edb3bc78728d7e04b2eaac03c2e05d",
"capturas/vitrine-livre-celular-escuro.png": "4dcb60d92f60ccd4897defa1ff393372",
"capturas/vitrine-livre-celular-escuro.webp": "bc44f1d579d52c707b464e264e48fe1d",
"capturas/vitrine-livre-janela-claro.png": "aeba72447303404a372b72ab28d35981",
"capturas/vitrine-livre-janela-claro.webp": "3cb1925c0bb3b62a6c795dbbe8665a93",
"capturas/vitrine-livre-janela-escuro.png": "7ef01e345d09cdcabe473df52129290c",
"capturas/vitrine-livre-janela-escuro.webp": "c13adacb95e05e07f770dacef28d1b7b",
"capturas/vitrine-metas-celular-claro.png": "b4e3687565e8a9cc9d3880e37ad45576",
"capturas/vitrine-metas-celular-claro.webp": "41e9668fffdee7bc7ffe29546d0797b4",
"capturas/vitrine-metas-celular-escuro.png": "3fb802b3a7ac0ae1276364e5d00fb9b7",
"capturas/vitrine-metas-celular-escuro.webp": "33914b9358e20f85acdc8a69851eb152",
"capturas/vitrine-metas-janela-claro.png": "9976d4641a82065bf9e92402eda7a4c3",
"capturas/vitrine-metas-janela-claro.webp": "11c10287fd9efbe69e5bb7d5169b4f59",
"capturas/vitrine-metas-janela-escuro.png": "ea0c7aca03b49b4835d16de531cb6707",
"capturas/vitrine-metas-janela-escuro.webp": "0b2729828c450aac7ba3a74b27d32947",
"capturas/vitrine-notas-celular-claro.png": "c67da21ea3f74b30e70618d47f5bb851",
"capturas/vitrine-notas-celular-claro.webp": "a691cbfa6fdeb50e35a02ee7f6c91838",
"capturas/vitrine-notas-celular-escuro.png": "e2483d0e1f8954aa98a62ac85878667d",
"capturas/vitrine-notas-celular-escuro.webp": "ec6ebdc8bd873785ba8a609df6ba6943",
"capturas/vitrine-notas-janela-claro.png": "d4886ea0a6f4c0235db87bf74fbe3875",
"capturas/vitrine-notas-janela-claro.webp": "a9fd8f712596dd5f2fbdeca9c941cdc8",
"capturas/vitrine-notas-janela-escuro.png": "9b197e4c0babdce62883620af52a69fc",
"capturas/vitrine-notas-janela-escuro.webp": "0829788b000b4fc1712b89b5ca9630f7",
"capturas/vitrine-pedidos-celular-claro.png": "f5ebf3ff43279a5b876b192c41fc7521",
"capturas/vitrine-pedidos-celular-claro.webp": "1fc2237689a735003f1fea89823ba8bb",
"capturas/vitrine-pedidos-celular-escuro.png": "d7900f995c15c69b078628fa37b0321d",
"capturas/vitrine-pedidos-celular-escuro.webp": "10f32cd0bea69974be0306072f0a5b16",
"capturas/vitrine-pedidos-janela-claro.png": "694f1fa768b9fde337c37997fef28031",
"capturas/vitrine-pedidos-janela-claro.webp": "e9859448b4c92808a6650357f157eeb2",
"capturas/vitrine-pedidos-janela-escuro.png": "dc6ac66cc43c810dffb097a8c081a21c",
"capturas/vitrine-pedidos-janela-escuro.webp": "82a7f7d8e157bc15ad22def140675596",
"capturas/vitrine-pessoal-agenda-celular-claro.png": "28f228488d3607df618133ce6cb2d972",
"capturas/vitrine-pessoal-agenda-celular-claro.webp": "ba02f608678d72d2f336c5c6c2e1f47b",
"capturas/vitrine-pessoal-agenda-celular-escuro.png": "409cbb4273dd0f07b5b160fec83bce27",
"capturas/vitrine-pessoal-agenda-celular-escuro.webp": "fe3ac9ef83c35e21190d5c3982b12c0e",
"capturas/vitrine-pessoal-agenda-janela-claro.png": "a6ca3a22ed0feaf168463a852be46a7c",
"capturas/vitrine-pessoal-agenda-janela-claro.webp": "4b640a933493b732971397fd0e9f87ec",
"capturas/vitrine-pessoal-agenda-janela-escuro.png": "52319cc66a468f53b5ecb99ed83699bf",
"capturas/vitrine-pessoal-agenda-janela-escuro.webp": "adbdda4bd7d9008401de5c9c78b8bb08",
"capturas/vitrine-pessoal-financas-celular-claro.png": "2a569923156af7870795a24c7b4e3029",
"capturas/vitrine-pessoal-financas-celular-claro.webp": "c9e10bc91f232fabff4b50f283b5999e",
"capturas/vitrine-pessoal-financas-celular-escuro.png": "e525f45306bf5f0e09116810018626c3",
"capturas/vitrine-pessoal-financas-celular-escuro.webp": "3598ad24b7ead1c9c484e890e7572a2b",
"capturas/vitrine-pessoal-financas-janela-claro.png": "ee1fdaac1a5c1524a291d1155883f4cd",
"capturas/vitrine-pessoal-financas-janela-claro.webp": "1571da9c2bd2715b12317735004ec07b",
"capturas/vitrine-pessoal-financas-janela-escuro.png": "1905bd6360c835a1cf9e796f4f2e134c",
"capturas/vitrine-pessoal-financas-janela-escuro.webp": "f37b81ff5177624ed914042a34e43670",
"capturas/vitrine-pessoal-kanban-celular-claro.png": "ebb29afe2d7b729a8e07784f4877011e",
"capturas/vitrine-pessoal-kanban-celular-claro.webp": "04e374c801fbcdf6cf1274a874f4bda0",
"capturas/vitrine-pessoal-kanban-celular-escuro.png": "a74ca4847501e37f113204161f8e518e",
"capturas/vitrine-pessoal-kanban-celular-escuro.webp": "99048d2e9a5bf2363b3f399855537f1c",
"capturas/vitrine-pessoal-kanban-janela-claro.png": "e5ecf8e9223915e75c3b2671e2fed5ae",
"capturas/vitrine-pessoal-kanban-janela-claro.webp": "ab2f85347617fe660cd56fd5cfe8f539",
"capturas/vitrine-pessoal-kanban-janela-escuro.png": "906dd7abfd67abdff014023db746ea30",
"capturas/vitrine-pessoal-kanban-janela-escuro.webp": "cc9e47a5ac1bb1e7b7f6a9cb9f125291",
"capturas/vitrine-pessoal-livre-celular-claro.png": "3019c56ac87bce5ced1a28d9edee8606",
"capturas/vitrine-pessoal-livre-celular-claro.webp": "b709dec1542247e857792f669056b3f7",
"capturas/vitrine-pessoal-livre-celular-escuro.png": "54c2ffe065f5c2fccb8b3d5ea816b136",
"capturas/vitrine-pessoal-livre-celular-escuro.webp": "b78ca6d031afc53d7b8ae1ea0e184374",
"capturas/vitrine-pessoal-livre-janela-claro.png": "65716eaa1d372560799a3f911a94ffc9",
"capturas/vitrine-pessoal-livre-janela-claro.webp": "fce679e08a1d850aae1a15f537aeb181",
"capturas/vitrine-pessoal-livre-janela-escuro.png": "07f8ed3d1a597e847427ecbb4bca4d34",
"capturas/vitrine-pessoal-livre-janela-escuro.webp": "ad12670fb275c2dcc848e4a0719d8f7b",
"capturas/vitrine-pessoal-metas-celular-claro.png": "bedd479bc308f496362cac4af85fb827",
"capturas/vitrine-pessoal-metas-celular-claro.webp": "c131d9e17f7d44ffefce6473aaa63ca6",
"capturas/vitrine-pessoal-metas-celular-escuro.png": "ed3411a36b17db32a06a7dfdddb5f6c1",
"capturas/vitrine-pessoal-metas-celular-escuro.webp": "f6fd2d47f1538841b6eaa89b70ac17a8",
"capturas/vitrine-pessoal-metas-janela-claro.png": "5b4edf83ba20d52bb00d7dedbe743eb6",
"capturas/vitrine-pessoal-metas-janela-claro.webp": "cbf0c860be4e7e2c2c3f1197478f211d",
"capturas/vitrine-pessoal-metas-janela-escuro.png": "08122ed447432331d69a6f272af03c01",
"capturas/vitrine-pessoal-metas-janela-escuro.webp": "f8bad2e781c5f305671b6965d05a6600",
"capturas/vitrine-pessoal-notas-celular-claro.png": "b2040dc2193171eef38653583f5cdae4",
"capturas/vitrine-pessoal-notas-celular-claro.webp": "ab9da3fcaf0fd2da23cb61b3cac68042",
"capturas/vitrine-pessoal-notas-celular-escuro.png": "2008ea52cbfd06c8c7fa5ae54cea45ef",
"capturas/vitrine-pessoal-notas-celular-escuro.webp": "df1785735a565b4ec49927c0fb96d1e4",
"capturas/vitrine-pessoal-notas-janela-claro.png": "20dedf019a044351cbbc3af4ac971b69",
"capturas/vitrine-pessoal-notas-janela-claro.webp": "942349a627d8b86862b65f24d4b1fca6",
"capturas/vitrine-pessoal-notas-janela-escuro.png": "fcf36f52ff430f7f4b903407d1e18c3e",
"capturas/vitrine-pessoal-notas-janela-escuro.webp": "37a27bbeb0e22c397dca211f78f07897",
"capturas/vitrine-pessoal-projetos-celular-claro.png": "39ba07aff7bc851b4c4146ceee5040d7",
"capturas/vitrine-pessoal-projetos-celular-claro.webp": "24d9844a91e8e5f8a8c845b68a5af224",
"capturas/vitrine-pessoal-projetos-celular-escuro.png": "553ad1e8393787383555be4708547fd8",
"capturas/vitrine-pessoal-projetos-celular-escuro.webp": "37f09a2e58fd5973c9c4161e0982c73c",
"capturas/vitrine-pessoal-projetos-janela-claro.png": "8a8e5984ac63be4cbbb6b46bdbd6c5a3",
"capturas/vitrine-pessoal-projetos-janela-claro.webp": "7612ce3abff0d1cfa0d3cdeb1e8fb0bd",
"capturas/vitrine-pessoal-projetos-janela-escuro.png": "de43ed3e213d84e9c0d2b9de52f25112",
"capturas/vitrine-pessoal-projetos-janela-escuro.webp": "5c086f5f9eaefefc4d7b81a52438f3e6",
"capturas/vitrine-pessoal-tarefas-celular-claro.png": "d7dc8c77bb965841abc27da98e86ebd6",
"capturas/vitrine-pessoal-tarefas-celular-claro.webp": "80a6195e913cdd9cd21597ae928cf537",
"capturas/vitrine-pessoal-tarefas-celular-escuro.png": "02bac56908955f9b7e78c8b4b0d8b41d",
"capturas/vitrine-pessoal-tarefas-celular-escuro.webp": "060f3c13225b7a87a4e097e9cb161131",
"capturas/vitrine-pessoal-tarefas-janela-claro.png": "b712492f71a78222e09560164ec87932",
"capturas/vitrine-pessoal-tarefas-janela-claro.webp": "1ab6c725fe88d2fe91d37a709fd2ab88",
"capturas/vitrine-pessoal-tarefas-janela-escuro.png": "36f998a4b2d65ce5d902a874460211ce",
"capturas/vitrine-pessoal-tarefas-janela-escuro.webp": "c82e3ca16b448537add6b11143670ed1",
"capturas/vitrine-pessoas-celular-claro.png": "419112f2a20171a905a6ba319fbab74d",
"capturas/vitrine-pessoas-celular-claro.webp": "8e769b0db0309cd461730da07c710189",
"capturas/vitrine-pessoas-celular-escuro.png": "bf58af0fef0bb1120ad46ecbad311357",
"capturas/vitrine-pessoas-celular-escuro.webp": "c6348efa1c378413ce38cb4a2ff5f81f",
"capturas/vitrine-pessoas-janela-claro.png": "316f0631169129df9badf98520b927b0",
"capturas/vitrine-pessoas-janela-claro.webp": "7561da406eb651c2426b8996440ead3a",
"capturas/vitrine-pessoas-janela-escuro.png": "3229fdf7e2f70850aee37b34eabb9dbc",
"capturas/vitrine-pessoas-janela-escuro.webp": "83f7393274607678d8c6aa2e8fe42ab5",
"capturas/vitrine-projetos-celular-claro.png": "4c462a2446ae7da6b45f676d56315f56",
"capturas/vitrine-projetos-celular-claro.webp": "32a74fd343c95a667db7fdaa969374fd",
"capturas/vitrine-projetos-celular-escuro.png": "ae92565655cb46eb1e47264511af10cc",
"capturas/vitrine-projetos-celular-escuro.webp": "a2f4cb8662ae4fec7afdfb1113059fac",
"capturas/vitrine-projetos-janela-claro.png": "c8fdf6b0e81916c3e0a343b24c1d4e53",
"capturas/vitrine-projetos-janela-claro.webp": "0d5df92941112dd731f6bc2983ab9328",
"capturas/vitrine-projetos-janela-escuro.png": "71df9183c2405f50091dfd73f95a6aa7",
"capturas/vitrine-projetos-janela-escuro.webp": "7be84f2691b60f3e87e34d33331342b9",
"capturas/vitrine-tarefas-celular-claro.png": "99f75150dfb42bc93bd99ae889a9a29e",
"capturas/vitrine-tarefas-celular-claro.webp": "d9a0d2b0d1305a8bc232a3510e67ffe5",
"capturas/vitrine-tarefas-celular-escuro.png": "7235b35e5e806c58aa6c8686cf3fdf83",
"capturas/vitrine-tarefas-celular-escuro.webp": "4ed6d8cfce72de64d6022c78ee9b5222",
"capturas/vitrine-tarefas-janela-claro.png": "54945a19858dbbd0699b565b57b921b2",
"capturas/vitrine-tarefas-janela-claro.webp": "6f1607ab24771888cfdb1c698bcb5788",
"capturas/vitrine-tarefas-janela-escuro.png": "ea4fb0e2980520c1fd66c4da79dc6e8e",
"capturas/vitrine-tarefas-janela-escuro.webp": "935b4f4a449d92038711dee420d64801",
"documentos.css": "3fdcf8f3957a7eb96d147af42e9b521f",
"drift_worker.dart.js": "3c29e5eab0ee50b4d5f64f569a027535",
"excluir-conta.html": "39e8910ff83d659cd8b41eabd4bb98c3",
"favicon.ico": "121284774efb56e63c397d0146468eee",
"favicon.png": "757cef3f7e6ac7d658dca3845dede7a8",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "8ad41fda1e079c8eb08ade2d585b2071",
"fontes/atkinson.woff2": "735a32723ecb46d5ec45f3945d41af87",
"fontes/jetbrains-mono.woff2": "2c325bddecffefd9351563503c94a2b8",
"fontes/LICENCA-ATKINSON.txt": "6783603c82821e14899357132c46e567",
"icons/apple-touch-icon.png": "ac468910eb02ee717c7d2eefd0edd525",
"icons/atalho-agenda.png": "be875082995f28eeba330737b4330dcf",
"icons/atalho-despesa.png": "1ae7b22e9be916e821f098d0f1304587",
"icons/atalho-nota.png": "d64bf96aeae3cb7acf58682fe7b63865",
"icons/Icon-192.png": "b2fd8caa2b82069b12bad6f4999d9f7d",
"icons/Icon-512.png": "963abd398ed83b1f7e9b7909c482946b",
"icons/Icon-maskable-192.png": "34cb49c7399dd33794294c1d267418ad",
"icons/Icon-maskable-512.png": "60bb00cd59acba4ab10a3d824d496bca",
"index.html": "293d7524615f56745d0584e43b8ff66b",
"/": "293d7524615f56745d0584e43b8ff66b",
"main.dart.js": "7a3eaed78eb0fdf55159024d6973c00e",
"manifest.json": "1bd8a2096c709610452fb785bd0492f2",
"novidades.json": "eb7365c503f9908d7c9b96a28c1cc8c3",
"privacidade.html": "fac11710f4a3e34d18510ceb155232fa",
"sqlite3.wasm": "2e9fc1ccbb9d15199fccf405b0ceee53",
"termos.html": "afab9e97e5ee7da4cf4a57c8f4f856f5",
"time/acordo.html": "830b519f1ff7b3fc7b9c61821433162e",
"time/funcoes.html": "9b0f70ebb91b411d0d551f3d33fb6538",
"time/livro.html": "cedf571f82f54ace9e9321ffbf99e988",
"time/planos/00-ALINHAMENTO-DO-TIME.html": "7e65c4364c4e8c0f1c9a6cf026cbee45",
"time/planos/01-PROJETO-KAIROS.html": "1b4ea35f198b1c493e605f0e21d41fcc",
"time/planos/02-O-TIME.html": "aaee526218973b22a01b961406369062",
"time/planos/03-MAPA-DAS-OPORTUNIDADES.html": "52ea91db3ee22f3c4e747d94533d68d7",
"time/planos/04-OPORTUNIDADE-PERFIL-DE-ACHADOS.html": "f0b882d45f0385dce221137cd2a89cbd",
"time/planos/05-OPORTUNIDADE-AGENCIA-FEITO-POR-VOCE.html": "1ff61164a6b51ba764657b30cc9d0676",
"time/planos/06-OPORTUNIDADE-IMPORTACAO-E-MERCADO-LIVRE.html": "25d7ed5e5efff1d7567cd61e5bf02503",
"time/planos/07-OPORTUNIDADE-O-APP-COMO-PRODUTO.html": "ba07ee7875401609bad6d40c25ed9234",
"time/planos/08-OPORTUNIDADE-SERVICOS-EM-DOLAR.html": "9d8a1809ab5d582a67e778f1efb48d87",
"time/planos/09-OPORTUNIDADE-PRODUTOS-DIGITAIS-EM-DOLAR.html": "931bed4ea7569df9b6182300de671aea",
"time/planos/10-OPORTUNIDADE-OUTRAS-LINGUAS.html": "657cb98e8e93879e47bf2941ddd0e276",
"time/planos/11-O-NOSSO-ACORDO.html": "e78ff6a225a9f39474ab2df40df57acc",
"time/planos.html": "b6f0cfb21a532cba1271c300cc8f4835",
"time/treinamento.html": "e31a20983ab77acddc96527d907b9cdb",
"v/index.html": "c3f6796bdc24be36af39de7a84609194",
"version.json": "dd72106b66f63517d5acc38d33160989"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
