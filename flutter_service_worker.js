'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"agendar.html": "239aeaae2327b13d7262161a4000a67e",
"aprovar/index.html": "cd5d7b586c4666659e4f3a4b316526b1",
"aprovar.html": "d9ff15d49be5c1cf683a4e41c5c4473b",
"ARTEFATOS-DO-DRIFT.txt": "3afb9cd07ca4bd594756f7b9377ab561",
"assets/AssetManifest.bin": "39280cd8c0d9b666c511de1e0c26425e",
"assets/AssetManifest.bin.json": "8f9ffad4edf2a94d9658a3ebf01c361a",
"assets/AssetManifest.json": "42679b372ca3d4a1391e1bca19588088",
"assets/assets/dicionario/en.bin.gz": "32d0f858e8280723dde8bb7e80c4b0fa",
"assets/assets/dicionario/LICENCA-DICIONARIO-EN.txt": "e6f51edaf112e1824e64e3804d509ed4",
"assets/assets/dicionario/LICENCA-DICIONARIO.txt": "47bcd91aa29841cb0b8d9ddd3957607a",
"assets/assets/dicionario/pt-br.bin.gz": "e2c2be051b5c637dc4748f744cffe9d4",
"assets/assets/dicionario/vero-en.bin.gz": "320fbfd0c7221543389a43748ade499c",
"assets/assets/dicionario/vero-pt.bin.gz": "67da15693a1a2dbcd7715228fa1f4f2b",
"assets/assets/fonts/AtkinsonHyperlegibleNext-Variable.ttf": "4cb8eaa42c20e9c16b242d2fd5be4d7d",
"assets/assets/fonts/JetBrainsMono-Variable.ttf": "4d05bb0e4a6903fc39fac52353f8e3d9",
"assets/assets/fonts/LICENCA-ATKINSON-HYPERLEGIBLE.txt": "781e491a6e917fbc1904a5f2b14fd024",
"assets/assets/fonts/LICENCA-INTER.txt": "e9874c19d6bd81b0d61a05bd9004d965",
"assets/assets/fonts/LICENCA-JETBRAINS-MONO.txt": "15544966a0fc8f3b14cee7bccbbd71e0",
"assets/assets/fonts/pdf/AtkinsonDoc-Bold.ttf": "406e2fec92066b7e0a7ac4d5978a0a3b",
"assets/assets/fonts/pdf/AtkinsonDoc-Regular.ttf": "f4bbb769c6e33c06bb67025ff3e1ff31",
"assets/FontManifest.json": "bb8e89403a1cef738d8a4b7bf47dd0f2",
"assets/fonts/MaterialIcons-Regular.otf": "c0ad29d56cfe3890223c02da3c6e0448",
"assets/NOTICES": "0c0fc82b94c4c9d16080a4b39b15a38a",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.css": "5a8d0222407e388155d7d1395a75d5b9",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.html": "16911fcc170c8af1c5457940bd0bf055",
"assets/packages/flutter_inappwebview_web/assets/web/web_support.js": "509ae636cfdd93e49b5a6eaf0f06d79f",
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
"capturas/a-home-na-janela.png": "5f72e94a973e57f889a81237822c3a4f",
"capturas/a-home-no-celular.png": "334f9cbce042536a7c0fcd57c9330c72",
"capturas/apps/agenda-claro.webp": "9ccbef57fbfafd284c9a34af4f8819d3",
"capturas/apps/agenda.webp": "018ad38e0d85ed9c21bb8295604414bf",
"capturas/apps/arquivos-claro.webp": "076e57b49e7c0f8150876a4ce3223ddb",
"capturas/apps/arquivos.webp": "45029b8905507119adba269fd9ae240e",
"capturas/apps/canvas-livre-claro.webp": "f39dc5312ea38164e020c2e85650f51d",
"capturas/apps/canvas-livre.webp": "28862aa05e22ba789b2efc4c70c3e5fb",
"capturas/apps/canvas-profissional-claro.webp": "4f9f4844576378964c60c4d3e9c9f557",
"capturas/apps/canvas-profissional.webp": "6460f11dbd2deaa13d98476ce5bb84f1",
"capturas/apps/canvas-projetos-claro.webp": "04119dd70ea86d30277c9f659b5bb74c",
"capturas/apps/canvas-projetos.webp": "e912087192752322432b7a7dd37f5798",
"capturas/apps/chat-claro.webp": "c30391694405b622d019a02323f92b0d",
"capturas/apps/chat.webp": "e27f89e5fb6a8d18f75df537ff7b88e3",
"capturas/apps/clientes-claro.webp": "dcd8273c4f61cf242634d68c0cd7c7cd",
"capturas/apps/clientes.webp": "0c3e4df2d6eb74f98084f35d557fbc0b",
"capturas/apps/compras-claro.webp": "64dd499480e517eed164b2e09920c91a",
"capturas/apps/compras.webp": "f2f07b36317c07e3d963682e2ce86bda",
"capturas/apps/financas-claro.webp": "0323e417aef30ed49c96a5869cba9a57",
"capturas/apps/financas.webp": "699fc5ab51aef4a304de91a3890941b3",
"capturas/apps/kanban-claro.webp": "18d8ace573d3c2bee7352de840ca9902",
"capturas/apps/kanban.webp": "8fd5735d5263619f4a0f99c65fa70ba1",
"capturas/apps/metas-claro.webp": "2acab0518bbf9979c56e04469269ef7d",
"capturas/apps/metas.webp": "2c4f862021545d293c4af232490b1d50",
"capturas/apps/notas-claro.webp": "68718510c01174c6c4260903b35e8998",
"capturas/apps/notas.webp": "cf6395738525eac48d4765ce4a13dd53",
"capturas/apps/pedidos-claro.webp": "c2023ea65bc8d444069f27750a5347a7",
"capturas/apps/pedidos.webp": "3b4082eea6ff90a9a28533e4f1b0a462",
"capturas/apps/pessoas-claro.webp": "5ee13d32843ca469ae09e9262a7c3705",
"capturas/apps/pessoas.webp": "7da53c0552c1f6cd1905719fb5193c35",
"capturas/apps/tarefas-claro.webp": "5f05080b4f1d0777b3c256e610afca89",
"capturas/apps/tarefas.webp": "6dd6e9ea9ae1e98b33ca390323648f99",
"capturas/vitrine-agenda-celular-claro.png": "426f7cdc4e0c80219e9e7ab2e714f76b",
"capturas/vitrine-agenda-celular-claro.webp": "c94c53c17c5e33e4297a84a1dff8c890",
"capturas/vitrine-agenda-celular-escuro.png": "b59ff0dcec562d962a41459b7ae4ccb4",
"capturas/vitrine-agenda-celular-escuro.webp": "956c47549b79a0852c814b813d43dd63",
"capturas/vitrine-agenda-janela-claro.png": "92772745d4b819a0b82c03c9b16013ea",
"capturas/vitrine-agenda-janela-claro.webp": "5267979e9a4b8e4694cc0aa106913517",
"capturas/vitrine-agenda-janela-escuro.png": "56df9abca345ed1a922778266a5fd50e",
"capturas/vitrine-agenda-janela-escuro.webp": "be9bef5023b67128446bb03df55d4286",
"capturas/vitrine-arquivos-celular-claro.png": "a6b4bb6f942639e2a946d33459e03cd3",
"capturas/vitrine-arquivos-celular-claro.webp": "37051f893ff289d712d8f572d737b9ec",
"capturas/vitrine-arquivos-celular-escuro.png": "38f2805daa1265f21da94b1fca84259e",
"capturas/vitrine-arquivos-celular-escuro.webp": "5f93173d2dc5d89e4ce239a76a1a672a",
"capturas/vitrine-arquivos-janela-claro.png": "d233b431773ebb02991b90510cca3f10",
"capturas/vitrine-arquivos-janela-claro.webp": "090d8ab7d5f9d6a000c73905a276dd92",
"capturas/vitrine-arquivos-janela-escuro.png": "1defed6a4b32b4447395ab8535424c58",
"capturas/vitrine-arquivos-janela-escuro.webp": "f157d2af76eca00dfcf8510c55a0f2ce",
"capturas/vitrine-chat-celular-claro.png": "9d3695f75489480a22038d316f40b405",
"capturas/vitrine-chat-celular-claro.webp": "c72f6a0d8840f65328e7952097da7df0",
"capturas/vitrine-chat-celular-escuro.png": "abe8cba1dfdf7bb716abd91bb36e9474",
"capturas/vitrine-chat-celular-escuro.webp": "74ee6da7d3e199f4ab1f00d3b7d1749b",
"capturas/vitrine-chat-janela-claro.png": "d552cce4abcc4b9e5e2a4cc8c1af05d4",
"capturas/vitrine-chat-janela-claro.webp": "cdc8ec1c092db731681bc035482d9e93",
"capturas/vitrine-chat-janela-escuro.png": "a55528af1579c26409c70f2da75ff0ea",
"capturas/vitrine-chat-janela-escuro.webp": "c0dd6bc6c7dcdf3cb6a57c82ef7c6bb9",
"capturas/vitrine-clientes-celular-claro.png": "2ff2c70e6af4905556a3ca787d997ff4",
"capturas/vitrine-clientes-celular-claro.webp": "0cbd56fc9bf09db44ca0852bd556f22b",
"capturas/vitrine-clientes-celular-escuro.png": "e42f13422cb8753135b3911614b349e7",
"capturas/vitrine-clientes-celular-escuro.webp": "8464a3b1b6359289a9cb13e033605d81",
"capturas/vitrine-clientes-janela-claro.png": "34961e98df057680962af772d40c9907",
"capturas/vitrine-clientes-janela-claro.webp": "1c30546f9304d65284c8f2396159629f",
"capturas/vitrine-clientes-janela-escuro.png": "0c684c06c05625ea6472371ea8ae0780",
"capturas/vitrine-clientes-janela-escuro.webp": "196801e18c9ea062cd7458360d05feae",
"capturas/vitrine-compras-celular-claro.png": "6cd2833ef153be05b041f1798c4eba94",
"capturas/vitrine-compras-celular-claro.webp": "9b5db22baf6bc33aa1014ec662bd9dce",
"capturas/vitrine-compras-celular-escuro.png": "e624bba7f94d913bb75821bb926fc5a1",
"capturas/vitrine-compras-celular-escuro.webp": "5ef32031a34578edb5f0e8fe84fe5b19",
"capturas/vitrine-compras-janela-claro.png": "c1801d6df5c578bbcfa088b118a1becf",
"capturas/vitrine-compras-janela-claro.webp": "41b6487273d5df8cfbadf0d6c59fc09a",
"capturas/vitrine-compras-janela-escuro.png": "dfd016c55d131605a10596b44d0b2b23",
"capturas/vitrine-compras-janela-escuro.webp": "c632f08f817933d0987130648e67f613",
"capturas/vitrine-financas-caixa-celular-claro.png": "6d9b2bac6e4fdc4488a2acd98c734f22",
"capturas/vitrine-financas-caixa-celular-claro.webp": "72996e7ce6f2f19fb3a3d9e16da8fe4e",
"capturas/vitrine-financas-caixa-celular-escuro.png": "79b0f9a05f35d0b05019bd04de23e672",
"capturas/vitrine-financas-caixa-celular-escuro.webp": "64191f0740e90b39e1a27ec2ab82e432",
"capturas/vitrine-financas-caixa-janela-claro.png": "fe6e648e47f1b3581d9950adaa71de9b",
"capturas/vitrine-financas-caixa-janela-claro.webp": "217b1c634f59e958c514890721236358",
"capturas/vitrine-financas-caixa-janela-escuro.png": "82d3cb1adef5ad69798a07b3552eb91b",
"capturas/vitrine-financas-caixa-janela-escuro.webp": "8b61d608f633fc2b9682b77900ddf131",
"capturas/vitrine-financas-celular-claro.png": "36e007b4f049daf726839fa40bdc9e4f",
"capturas/vitrine-financas-celular-claro.webp": "b3b31e94138f39ff2f7e5fe4bd690f26",
"capturas/vitrine-financas-celular-escuro.png": "51a4f6b53047ad6204d642f7645df609",
"capturas/vitrine-financas-celular-escuro.webp": "4d4fe4d3551ed24afdef95d5bf223a82",
"capturas/vitrine-financas-janela-claro.png": "98db94ff3457733b8b5f671d06d5c836",
"capturas/vitrine-financas-janela-claro.webp": "08962da335e5bc3cb0c3bf323ff5c917",
"capturas/vitrine-financas-janela-escuro.png": "17c4ceb8a8331c9b68a848eef1afae79",
"capturas/vitrine-financas-janela-escuro.webp": "4e64e3a0abac3bf86a655852c2e50145",
"capturas/vitrine-home-celular-claro.png": "32e5f85675ea1109becaaf2ffb59ec86",
"capturas/vitrine-home-celular-claro.webp": "81762a923506355e20a922ec9ac16419",
"capturas/vitrine-home-celular-escuro.png": "752715e2bc21d2f61ddb43cd1fb0932f",
"capturas/vitrine-home-celular-escuro.webp": "a97d8557d1c02bbcf471c9b03ff7f7fe",
"capturas/vitrine-home-corporativo-celular-claro.png": "50afc6241d143afd54dddeb7bdccaf79",
"capturas/vitrine-home-corporativo-celular-claro.webp": "31d0e34c28c94b8b3f61d44d3b393f9b",
"capturas/vitrine-home-corporativo-celular-escuro.png": "a9a14e0f05d34d6ca01aa74f8ba89994",
"capturas/vitrine-home-corporativo-celular-escuro.webp": "a6d18e73094713948f870d054b8526e9",
"capturas/vitrine-home-corporativo-janela-claro.png": "066180430ae127d2212cbfce5ab0c4ff",
"capturas/vitrine-home-corporativo-janela-claro.webp": "865402708609d5013322843caac514b6",
"capturas/vitrine-home-corporativo-janela-escuro.png": "d19fecc994177e84a7ac9e24864a9c70",
"capturas/vitrine-home-corporativo-janela-escuro.webp": "8bf3f3a28d03b4a7d42de39c2de1b9e8",
"capturas/vitrine-home-janela-claro.png": "df9cd95dc2ff5dd6cf8325930979b50c",
"capturas/vitrine-home-janela-claro.webp": "47fcf670a22fcf80ed6ceed9bda95231",
"capturas/vitrine-home-janela-escuro.png": "49f27af99f52e161a3e4c1ad12b84ec5",
"capturas/vitrine-home-janela-escuro.webp": "2b0dd175868a4ffd09363ec2deebe9fd",
"capturas/vitrine-kanban-celular-claro.png": "aee509b645782debcccc8ba9c7b91487",
"capturas/vitrine-kanban-celular-claro.webp": "aaffe76763ef92b90368fac419d05c0d",
"capturas/vitrine-kanban-celular-escuro.png": "3755e706e1944b28a0df666e0e2a4b46",
"capturas/vitrine-kanban-celular-escuro.webp": "59639feb62f1f5cf59db2c95e2ee8c99",
"capturas/vitrine-kanban-janela-claro.png": "bd9ad1a306e557f2fb6f5ae374661bea",
"capturas/vitrine-kanban-janela-claro.webp": "6789104e68e99cd55995b6592dbf57e5",
"capturas/vitrine-kanban-janela-escuro.png": "6197a078eaa6af3f168d5ea3f229a46d",
"capturas/vitrine-kanban-janela-escuro.webp": "a9b079cfd9e899e3a37ec1d881cab3af",
"capturas/vitrine-livre-celular-claro.png": "194ad562ae244130238294676930f0c3",
"capturas/vitrine-livre-celular-claro.webp": "3a3ac2f836a70d8157cac2c64b879485",
"capturas/vitrine-livre-celular-escuro.png": "c2eb86d1a44617e1c0ddd9189705b3a0",
"capturas/vitrine-livre-celular-escuro.webp": "689de030b88bda8935a3f0065db49d25",
"capturas/vitrine-livre-janela-claro.png": "06511862bdd9858894caec68b188e8ea",
"capturas/vitrine-livre-janela-claro.webp": "0a7bc71b3a8b69c1c4328fddb85e84ce",
"capturas/vitrine-livre-janela-escuro.png": "da5d0e1a630d39a050652eed165eea9c",
"capturas/vitrine-livre-janela-escuro.webp": "766749e63a034af5499d5495229dbed4",
"capturas/vitrine-metas-celular-claro.png": "3f1708358a04480a34223650bf0551a2",
"capturas/vitrine-metas-celular-claro.webp": "460e67f248df0a22d564d2dc3f586efa",
"capturas/vitrine-metas-celular-escuro.png": "ea16d7395013f02429dd0d89156dcc4f",
"capturas/vitrine-metas-celular-escuro.webp": "dae9bd8de555ed75b2c78591e497e63d",
"capturas/vitrine-metas-janela-claro.png": "67b55b0487b0c2453920f3b0389994ef",
"capturas/vitrine-metas-janela-claro.webp": "bcbf8b08d40e1412bb9a94749669f296",
"capturas/vitrine-metas-janela-escuro.png": "f30d6e58d2c941225eb061d4fc90919a",
"capturas/vitrine-metas-janela-escuro.webp": "ce575a9719697f04b7790615de699374",
"capturas/vitrine-notas-celular-claro.png": "a878257376ca6821a204e16fd5b1f6df",
"capturas/vitrine-notas-celular-claro.webp": "b1fe1105e886bb2668c97a466383e35b",
"capturas/vitrine-notas-celular-escuro.png": "eae44caa28b436843d4488aeaed48c70",
"capturas/vitrine-notas-celular-escuro.webp": "49a14a39e2374f41230caa69b02f180b",
"capturas/vitrine-notas-janela-claro.png": "13ef2dcccf7b13d6394e59a949d7b512",
"capturas/vitrine-notas-janela-claro.webp": "ac90a4b6ae422b0d5fcfac1bbb7a0fdf",
"capturas/vitrine-notas-janela-escuro.png": "dac0cd7377cfa85c69e77e4aeb12e37f",
"capturas/vitrine-notas-janela-escuro.webp": "4b3a09d7398020c468d97ea58b64ddb1",
"capturas/vitrine-pedidos-celular-claro.png": "8c9661f9693a0a43cbdcb0cc7497d9b3",
"capturas/vitrine-pedidos-celular-claro.webp": "99db2b5888b3c418f2a2ef3e7d63bf85",
"capturas/vitrine-pedidos-celular-escuro.png": "5b67c25ad22e532571bbcaf63e615735",
"capturas/vitrine-pedidos-celular-escuro.webp": "392c73eb918a578c3d5a843ca7bfff2a",
"capturas/vitrine-pedidos-janela-claro.png": "572ad0c1fe8cd2d61787e2d3b84a176d",
"capturas/vitrine-pedidos-janela-claro.webp": "6eb9689c320eb13e6d28b6b28871876d",
"capturas/vitrine-pedidos-janela-escuro.png": "09f1ba7f3fed4025d2dca4dcb1d4bddd",
"capturas/vitrine-pedidos-janela-escuro.webp": "4ee4c3f4269a45c26325269e9bdef9c5",
"capturas/vitrine-pessoal-agenda-celular-claro.png": "0349c8cee0f5dc07596817d2497a929e",
"capturas/vitrine-pessoal-agenda-celular-claro.webp": "e788eb6b9610fe50372c949c056c989f",
"capturas/vitrine-pessoal-agenda-celular-escuro.png": "fe3fda5995a20165b5cec64263430502",
"capturas/vitrine-pessoal-agenda-celular-escuro.webp": "e380170c2bf0599b1dd1a87c3ef8beff",
"capturas/vitrine-pessoal-agenda-janela-claro.png": "72ec27b8c5b61b8d0172b1949e435b2e",
"capturas/vitrine-pessoal-agenda-janela-claro.webp": "a731cf8435a6acf3f53fbe6aacc15111",
"capturas/vitrine-pessoal-agenda-janela-escuro.png": "ed3db707afbdeeb2a5011fd75934b6e5",
"capturas/vitrine-pessoal-agenda-janela-escuro.webp": "234c2b7a51db36a9b303ec6a88f9fb9e",
"capturas/vitrine-pessoal-financas-celular-claro.png": "3cf90e14c15d20175edffdb0396cd4fe",
"capturas/vitrine-pessoal-financas-celular-claro.webp": "1594edb3a4dea3c5c1de7c856bff232c",
"capturas/vitrine-pessoal-financas-celular-escuro.png": "5cd14c39259935e36c115b623c93c074",
"capturas/vitrine-pessoal-financas-celular-escuro.webp": "01690051d6f9d9b93f6f10fde784d2f3",
"capturas/vitrine-pessoal-financas-janela-claro.png": "34cf288787149b17dca7a27a3b8ff113",
"capturas/vitrine-pessoal-financas-janela-claro.webp": "7c3ed8443d7751412096b64096bcbe80",
"capturas/vitrine-pessoal-financas-janela-escuro.png": "c66870562b2e7e78293daeff5a2361af",
"capturas/vitrine-pessoal-financas-janela-escuro.webp": "edc93ed670442a1a7936a5290555173a",
"capturas/vitrine-pessoal-kanban-celular-claro.png": "9ff68e70e07cc3193124cea40e389f7a",
"capturas/vitrine-pessoal-kanban-celular-claro.webp": "16a904a6e6e2a0a2002240800744a66b",
"capturas/vitrine-pessoal-kanban-celular-escuro.png": "e3d400448d24f14d61deec29bba8eb1b",
"capturas/vitrine-pessoal-kanban-celular-escuro.webp": "e13e13c06c1ce4e9b7441d8d5a3bd7d5",
"capturas/vitrine-pessoal-kanban-janela-claro.png": "2d37d3c75579c6d46de54009771074c6",
"capturas/vitrine-pessoal-kanban-janela-claro.webp": "3b1560af8bd8a2493f9d9026aae2367b",
"capturas/vitrine-pessoal-kanban-janela-escuro.png": "9cdbd31b1e7067bdd0f841e36bcd133a",
"capturas/vitrine-pessoal-kanban-janela-escuro.webp": "2a135ac297cfae4d80f740b1e994cdec",
"capturas/vitrine-pessoal-livre-celular-claro.png": "3c341b65714365d1c73911c924d8da77",
"capturas/vitrine-pessoal-livre-celular-claro.webp": "44b7e468464ffccd05be6cec137dede2",
"capturas/vitrine-pessoal-livre-celular-escuro.png": "a66e8a04e6de405e914e3bc8c5fce4e8",
"capturas/vitrine-pessoal-livre-celular-escuro.webp": "4ecfbdef5214bdd4e1a129f49aba4204",
"capturas/vitrine-pessoal-livre-janela-claro.png": "6f8f8403c4ee60b1e96d03f45d1a4ff4",
"capturas/vitrine-pessoal-livre-janela-claro.webp": "9c6f6c7ee1c61fb6b1114d715ad2a9ac",
"capturas/vitrine-pessoal-livre-janela-escuro.png": "5323421af8abc44716a15898f41ef13e",
"capturas/vitrine-pessoal-livre-janela-escuro.webp": "4cb3817057145d38c7abca6be420ca03",
"capturas/vitrine-pessoal-metas-celular-claro.png": "8d5681e0576b92979c708365dd274a15",
"capturas/vitrine-pessoal-metas-celular-claro.webp": "a6d806346e9051e7ccc20f86dbf29d84",
"capturas/vitrine-pessoal-metas-celular-escuro.png": "e9b4a1b8335bcea738bf6467fb1dd331",
"capturas/vitrine-pessoal-metas-celular-escuro.webp": "dc16c7ab1bb9d6bdb6d5a60ce8e88aa8",
"capturas/vitrine-pessoal-metas-janela-claro.png": "c2a0c09a46388c15bcf35788f1e3e85a",
"capturas/vitrine-pessoal-metas-janela-claro.webp": "c0716c9c496e31f818102cf621062508",
"capturas/vitrine-pessoal-metas-janela-escuro.png": "12d4c4a2ef53ffe2e8955479e4624c88",
"capturas/vitrine-pessoal-metas-janela-escuro.webp": "71c1d4cda3866e9b3063755e7418ce8c",
"capturas/vitrine-pessoal-notas-celular-claro.png": "23caada057a8d33f0a2c83343cb38fc2",
"capturas/vitrine-pessoal-notas-celular-claro.webp": "f0c9750a6139e4fe6121d2ffc27b7304",
"capturas/vitrine-pessoal-notas-celular-escuro.png": "63b583c28dc6387414bcb70506bff3bb",
"capturas/vitrine-pessoal-notas-celular-escuro.webp": "68e6c9605825594afcba9844fb5b61c5",
"capturas/vitrine-pessoal-notas-janela-claro.png": "f5a62c0bacf6bb5e9631f7bb1aea1a90",
"capturas/vitrine-pessoal-notas-janela-claro.webp": "c0b633d8b7fb7cef8d1785d54ac18539",
"capturas/vitrine-pessoal-notas-janela-escuro.png": "bc07e1c1833d578ed2fc35d142b11c08",
"capturas/vitrine-pessoal-notas-janela-escuro.webp": "048b627fe7e049403d73769457d2caaf",
"capturas/vitrine-pessoal-profissional-celular-claro.png": "c2c13889aaf5bf22cdb704b650bff574",
"capturas/vitrine-pessoal-profissional-celular-claro.webp": "1456805ef7f2654738094c7c8ccf7f66",
"capturas/vitrine-pessoal-profissional-celular-escuro.png": "eb662b0bbd2253c5cdb0548e2d53e7fe",
"capturas/vitrine-pessoal-profissional-celular-escuro.webp": "cf8f2b5369d74a2afc0238f151920dc4",
"capturas/vitrine-pessoal-profissional-janela-claro.png": "6c0c8af67eae99380cfa79b37001c7f1",
"capturas/vitrine-pessoal-profissional-janela-claro.webp": "d49961d7818f1ee87b4a07a26f671878",
"capturas/vitrine-pessoal-profissional-janela-escuro.png": "50944ce8ea48528f8b33899049c4bcfe",
"capturas/vitrine-pessoal-profissional-janela-escuro.webp": "d4c827a41edcdd49cc9e7ed598716ab6",
"capturas/vitrine-pessoal-projetos-celular-claro.png": "3d285d34afbb7717e51d2895e2057d29",
"capturas/vitrine-pessoal-projetos-celular-claro.webp": "a94d1f51120012e79fdd04616c8270d6",
"capturas/vitrine-pessoal-projetos-celular-escuro.png": "e95860d86bb586097e71865bd59f2ba2",
"capturas/vitrine-pessoal-projetos-celular-escuro.webp": "d03b846290ec24f5aa7a82cf270a0ffb",
"capturas/vitrine-pessoal-projetos-janela-claro.png": "21fcd89eb35f4ad80ec1bd551a7e272d",
"capturas/vitrine-pessoal-projetos-janela-claro.webp": "2581761438691d507cccc2ae0bd2efd8",
"capturas/vitrine-pessoal-projetos-janela-escuro.png": "8049fb5978c7486d1f3bfba38cff863a",
"capturas/vitrine-pessoal-projetos-janela-escuro.webp": "66f7aaf41b39d01f142efe239418ad56",
"capturas/vitrine-pessoal-tarefas-celular-claro.png": "2dea40afa89fa9bb5fbfa1c5cc07a431",
"capturas/vitrine-pessoal-tarefas-celular-claro.webp": "0df49dab3599f0a22f8037dd150d9269",
"capturas/vitrine-pessoal-tarefas-celular-escuro.png": "32d344317a421feae5a3453e43886e08",
"capturas/vitrine-pessoal-tarefas-celular-escuro.webp": "cce8d5b0caab92f673f2ecb9cc8743cf",
"capturas/vitrine-pessoal-tarefas-janela-claro.png": "008185f2aeacbb1f3f4caff924d4d30e",
"capturas/vitrine-pessoal-tarefas-janela-claro.webp": "58f28532aebb0021849599cc17a22d16",
"capturas/vitrine-pessoal-tarefas-janela-escuro.png": "dac8b88f201b4e57de601541c75e3bce",
"capturas/vitrine-pessoal-tarefas-janela-escuro.webp": "6ad41c690dfe0381969d144590d744ca",
"capturas/vitrine-pessoas-celular-claro.png": "c2a5d40eb96af882d3fcdb741e9dcf72",
"capturas/vitrine-pessoas-celular-claro.webp": "15e25ed9628a89df453d66ffb78e358d",
"capturas/vitrine-pessoas-celular-escuro.png": "1c543bd262d5693e3b093837756c96d9",
"capturas/vitrine-pessoas-celular-escuro.webp": "d1a46e791e9d00b83e8579d13d16e70d",
"capturas/vitrine-pessoas-janela-claro.png": "366c520c47f9d8594764049538ccea4b",
"capturas/vitrine-pessoas-janela-claro.webp": "e582767160e83173f4ea0b19f150ca5e",
"capturas/vitrine-pessoas-janela-escuro.png": "b214971c20cc61b60a588ed6d05ce51a",
"capturas/vitrine-pessoas-janela-escuro.webp": "1c7176df1cf78154dd2d5b93fe1687bb",
"capturas/vitrine-profissional-celular-claro.png": "0a79d7277212caf2657615338709a0b3",
"capturas/vitrine-profissional-celular-claro.webp": "32c4c25d506467875141c35f1a226467",
"capturas/vitrine-profissional-celular-escuro.png": "a4a316569c1b650e95f76c43f514cd8f",
"capturas/vitrine-profissional-celular-escuro.webp": "4609f91f8c09004012029b7f138e8f81",
"capturas/vitrine-profissional-janela-claro.png": "388bb6a7595effeada5dd017ba1ce099",
"capturas/vitrine-profissional-janela-claro.webp": "69a46adf039979b8ea9150323b41cc5d",
"capturas/vitrine-profissional-janela-escuro.png": "27ee8a4938c38275caaa03ffc1df1cd2",
"capturas/vitrine-profissional-janela-escuro.webp": "33412477e339d1b501e12b12aa3f1ada",
"capturas/vitrine-projetos-celular-claro.png": "893abfa2f7f7f0630a91415089c559c0",
"capturas/vitrine-projetos-celular-claro.webp": "2ae65f52543b854fa96bf78de616a88c",
"capturas/vitrine-projetos-celular-escuro.png": "4629fa2c6ac580084af443d5c0514e20",
"capturas/vitrine-projetos-celular-escuro.webp": "831afa52253e3315e41783afaabb7c22",
"capturas/vitrine-projetos-janela-claro.png": "1416cf2997b75ee947467c65fec7b2ae",
"capturas/vitrine-projetos-janela-claro.webp": "3f645dc75b94dc15d863f4945db9de0a",
"capturas/vitrine-projetos-janela-escuro.png": "b17411d8ea94690ff43db279df1ead1f",
"capturas/vitrine-projetos-janela-escuro.webp": "582297acc1b6f0cf14fb83349fa39e14",
"capturas/vitrine-tarefas-celular-claro.png": "c52d634d2ee7a14be84346c5e25abaad",
"capturas/vitrine-tarefas-celular-claro.webp": "ed7d77ed162ead36094eeff88200eddf",
"capturas/vitrine-tarefas-celular-escuro.png": "fd5d42cc6d123d2c27f7c249b46fc777",
"capturas/vitrine-tarefas-celular-escuro.webp": "0738b66ff89889cb85a6d46eff046cf8",
"capturas/vitrine-tarefas-janela-claro.png": "005a26ae83a5dc0603d176be200d5569",
"capturas/vitrine-tarefas-janela-claro.webp": "f66c4498dbcc3b59f9ebca7719c85c1b",
"capturas/vitrine-tarefas-janela-escuro.png": "228107fe4c22ea6457ca5ba5013d2668",
"capturas/vitrine-tarefas-janela-escuro.webp": "42364264ecffc07c0a210772cac24a3f",
"documentos.css": "3fdcf8f3957a7eb96d147af42e9b521f",
"drift_worker.dart.js": "3c29e5eab0ee50b4d5f64f569a027535",
"enviar.html": "746979b33f858e4e2773457a157cfcc8",
"excluir-conta.html": "39305b3335af13dd6c616c96fc2a1f3e",
"favicon.ico": "121284774efb56e63c397d0146468eee",
"favicon.png": "757cef3f7e6ac7d658dca3845dede7a8",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "01a6085e7c49368635c447684fa91ead",
"fontes/atkinson.woff2": "735a32723ecb46d5ec45f3945d41af87",
"fontes/jetbrains-mono.woff2": "2c325bddecffefd9351563503c94a2b8",
"fontes/LICENCA-ATKINSON.txt": "781e491a6e917fbc1904a5f2b14fd024",
"icons/apple-touch-icon.png": "ac468910eb02ee717c7d2eefd0edd525",
"icons/atalho-agenda.png": "be875082995f28eeba330737b4330dcf",
"icons/atalho-despesa.png": "1ae7b22e9be916e821f098d0f1304587",
"icons/atalho-nota.png": "d64bf96aeae3cb7acf58682fe7b63865",
"icons/Icon-192.png": "b2fd8caa2b82069b12bad6f4999d9f7d",
"icons/Icon-512.png": "963abd398ed83b1f7e9b7909c482946b",
"icons/Icon-maskable-192.png": "34cb49c7399dd33794294c1d267418ad",
"icons/Icon-maskable-512.png": "60bb00cd59acba4ab10a3d824d496bca",
"index.html": "42f2ebfba2c7a599ebd0e89569d8f133",
"/": "42f2ebfba2c7a599ebd0e89569d8f133",
"ligado.html": "92ec5b16170beadbfdb2d422d31e25a7",
"main.dart.js": "d7474fcf22c38ce28b5349180db70a4d",
"manifest.json": "1bd8a2096c709610452fb785bd0492f2",
"modulos/conteudo_notas-v1.json": "5dece45a2d7a5adaefded135bc713ae8",
"modulos.json": "2f609ef15a31fb08fbf1d9d9e9f01c2e",
"novidades.json": "1723e033515b8ebb73a38903843f2ee1",
"privacidade.html": "28619ca2c7e5c5f475c5239f2fcaea21",
"robots.txt": "e45c62852f1a954b1dea117b33caa761",
"sair/index.html": "b768698c23d8fbe2d0416f5fe2b09f6c",
"sitemap.xml": "2ab49c20303b9b95b9db0a855aaee7fe",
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
"time/treinamento.html": "7d2421dae3bde595459cea18dab81ad9",
"v/index.html": "cdd9216eb5a0ceb3bb7e457afb9da730",
"version.json": "23e4a3ab7df32d02bec1dad86dad0b20",
"vitrine.html": "739643badedf8f2c20eee32264fcf17f"};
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
