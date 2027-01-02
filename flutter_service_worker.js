'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".well-known/assetlinks.json": "867c9a5cef1cc31df436a9ca04d3672c",
"agendar.html": "ccafc72d1581921a7969103eb4a8bf0b",
"aprovar/index.html": "f0c7dd82f9482475a25bf1d8cbcee049",
"aprovar.html": "030c2559ea49ea7ef8eab2a855db725d",
"ARTEFATOS-DO-DRIFT.txt": "b1dece35e37bab5b2b92503e15713375",
"assets/AssetManifest.bin": "39280cd8c0d9b666c511de1e0c26425e",
"assets/AssetManifest.bin.json": "8f9ffad4edf2a94d9658a3ebf01c361a",
"assets/AssetManifest.json": "42679b372ca3d4a1391e1bca19588088",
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
"assets/NOTICES": "c8393dbaf41b802a1b90c784450565f0",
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
"capturas/a-home-na-janela.png": "de2bfcbe3d2179f706307e4261085d63",
"capturas/a-home-no-celular.png": "5df360606c8fc76e437fe3d446e415f0",
"capturas/apps/agenda-claro.webp": "9ccbef57fbfafd284c9a34af4f8819d3",
"capturas/apps/agenda.webp": "018ad38e0d85ed9c21bb8295604414bf",
"capturas/apps/arquivos-claro.webp": "076e57b49e7c0f8150876a4ce3223ddb",
"capturas/apps/arquivos.webp": "45029b8905507119adba269fd9ae240e",
"capturas/apps/canvas-livre-claro.webp": "6f40cf0be0396070611995d27461a6d0",
"capturas/apps/canvas-livre.webp": "18d42f4d93533f1b2488080a0ac49b16",
"capturas/apps/canvas-profissional-claro.webp": "4f9f4844576378964c60c4d3e9c9f557",
"capturas/apps/canvas-profissional.webp": "6460f11dbd2deaa13d98476ce5bb84f1",
"capturas/apps/canvas-projetos-claro.webp": "2ed8a2cef3f6529d70874bf000ca1f3c",
"capturas/apps/canvas-projetos.webp": "423dc692f07cc51318b722e0eebbfdec",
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
"capturas/vitrine-agenda-celular-claro.png": "75b6bbd9d41a45a1d8b25a7c65318395",
"capturas/vitrine-agenda-celular-claro.webp": "1007907494affc506d4a5ef9b232ed10",
"capturas/vitrine-agenda-celular-escuro.png": "cd73a2a13a9a642cc237d9d7cb436285",
"capturas/vitrine-agenda-celular-escuro.webp": "2b34bd9a48c76074e41bd0a2c95265df",
"capturas/vitrine-agenda-janela-claro.png": "67b0f8c9adb5e017a91695ead08c37f8",
"capturas/vitrine-agenda-janela-claro.webp": "42dd9959faaacacfc512e31e9ce29c0f",
"capturas/vitrine-agenda-janela-escuro.png": "4b81463726e8b63ee01160cb83ae3acd",
"capturas/vitrine-agenda-janela-escuro.webp": "f88a35ed2ab4d6fab18af81319310cdb",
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
"capturas/vitrine-clientes-celular-claro.png": "fd979d359a49fe9a435e366684f1cc4f",
"capturas/vitrine-clientes-celular-claro.webp": "e8a0c15d866d941ce7d193047894fe76",
"capturas/vitrine-clientes-celular-escuro.png": "6db1911bdbad1ad43b13132a7f7dc85f",
"capturas/vitrine-clientes-celular-escuro.webp": "5ad7970616cbb46b3aa9cd1904fc22fc",
"capturas/vitrine-clientes-janela-claro.png": "48a555a45683ac21104e83c87ae80397",
"capturas/vitrine-clientes-janela-claro.webp": "0a4c6af62e1c65b90b3242483664ffa1",
"capturas/vitrine-clientes-janela-escuro.png": "f74defb0157cd98931f64cbcd9b867a4",
"capturas/vitrine-clientes-janela-escuro.webp": "304d88a5a83f7f456519d2734e660dc7",
"capturas/vitrine-compras-celular-claro.png": "e16ae93ac690661a38374dd69264d68b",
"capturas/vitrine-compras-celular-claro.webp": "b1e9abf0de14277dbe8e3e4aa650b43f",
"capturas/vitrine-compras-celular-escuro.png": "8f338c7e8778f3985143c8aa23658f26",
"capturas/vitrine-compras-celular-escuro.webp": "c21ef3ab0d04fc1ac51fa74e736dc785",
"capturas/vitrine-compras-janela-claro.png": "aa9c85e196d6f587962a9d6b8403c4b3",
"capturas/vitrine-compras-janela-claro.webp": "164de63d6ef7e445f0afd3fba2d8f782",
"capturas/vitrine-compras-janela-escuro.png": "4348e3c1da6a2724a9e77133194a4f11",
"capturas/vitrine-compras-janela-escuro.webp": "818d35f710b4479ed4a1485b8af759f7",
"capturas/vitrine-financas-caixa-celular-claro.png": "c17b1c702e46980f98adf632bf827395",
"capturas/vitrine-financas-caixa-celular-claro.webp": "3642f3443b9ee53a34706173f9689b11",
"capturas/vitrine-financas-caixa-celular-escuro.png": "79b0f9a05f35d0b05019bd04de23e672",
"capturas/vitrine-financas-caixa-celular-escuro.webp": "64191f0740e90b39e1a27ec2ab82e432",
"capturas/vitrine-financas-caixa-janela-claro.png": "2c89379b5a1bb8e00422dc0fad60b079",
"capturas/vitrine-financas-caixa-janela-claro.webp": "7c3d2ddef1848115601ccc13c930cd4c",
"capturas/vitrine-financas-caixa-janela-escuro.png": "88fc7063256974e83cf1e33660a7e3ab",
"capturas/vitrine-financas-caixa-janela-escuro.webp": "29b5c4a566bd5988abb4505322fbcace",
"capturas/vitrine-financas-celular-claro.png": "bb184a31384f92764d43dd5ce54e9717",
"capturas/vitrine-financas-celular-claro.webp": "aed50d527216483ee574b115f3c52a39",
"capturas/vitrine-financas-celular-escuro.png": "dafea9d01a46e1eb2ee4aa94537415b4",
"capturas/vitrine-financas-celular-escuro.webp": "b22ec7248a96b64829645d8f2aa919d4",
"capturas/vitrine-financas-janela-claro.png": "72ccb0b85878b476824f210b9a401136",
"capturas/vitrine-financas-janela-claro.webp": "152c51d37f8655442d9835f2441b8dff",
"capturas/vitrine-financas-janela-escuro.png": "5b32e2c85917d275786932836e6aa655",
"capturas/vitrine-financas-janela-escuro.webp": "335e278ccfb7522d6216ffa1fbe213af",
"capturas/vitrine-home-celular-claro.png": "9a3d0b13b6c93949dcf87c22a6eaf6b1",
"capturas/vitrine-home-celular-claro.webp": "42b33213beaaef5ed3c4bedc6e483d8e",
"capturas/vitrine-home-celular-escuro.png": "c8043dc6d1698303c3f1d6c8a10bfb99",
"capturas/vitrine-home-celular-escuro.webp": "fb79f4b31597b92ba08e787603f35722",
"capturas/vitrine-home-corporativo-celular-claro.png": "5253f5117ca41f2b3c5aa6ff59dfc047",
"capturas/vitrine-home-corporativo-celular-claro.webp": "35884a36ae80726b622daaab85c3c97b",
"capturas/vitrine-home-corporativo-celular-escuro.png": "331c75302a41344f7fdba7e72cff48fa",
"capturas/vitrine-home-corporativo-celular-escuro.webp": "28fab6a6286d513a4e5eee9c4b2028ab",
"capturas/vitrine-home-corporativo-janela-claro.png": "e0bc9093dbbcb961f34e4be382692a07",
"capturas/vitrine-home-corporativo-janela-claro.webp": "7dc3e0dea78108cf7f7f12299d42a162",
"capturas/vitrine-home-corporativo-janela-escuro.png": "af02f3f022569b3d11987a7a94cf9c14",
"capturas/vitrine-home-corporativo-janela-escuro.webp": "1a31a5b08169562bb63adb9fe4881a68",
"capturas/vitrine-home-janela-claro.png": "4f81cfcbfda8bb44c590d11ba7d7ec4b",
"capturas/vitrine-home-janela-claro.webp": "887df70b37d2a2a744461338df1d3d53",
"capturas/vitrine-home-janela-escuro.png": "21029df6db66a8e203572633ed91e8d7",
"capturas/vitrine-home-janela-escuro.webp": "0ae5e0fba4dd5f5909c3ff9b7fb11c38",
"capturas/vitrine-kanban-celular-claro.png": "8d981c6b85ea249d499041dec86d5e2a",
"capturas/vitrine-kanban-celular-claro.webp": "2c9ce282d6ea0a00245be09d5c4ef358",
"capturas/vitrine-kanban-celular-escuro.png": "1620aeee2dda18418d38fc177fd765e4",
"capturas/vitrine-kanban-celular-escuro.webp": "43bb03928336fdd8a3ff016f25b2d063",
"capturas/vitrine-kanban-janela-claro.png": "6cbe4488b514924684d5a4fa1307525e",
"capturas/vitrine-kanban-janela-claro.webp": "f0fa2513ecbf9eb59cf237dd44b83686",
"capturas/vitrine-kanban-janela-escuro.png": "14824561670bdb6964268294ab47c1cd",
"capturas/vitrine-kanban-janela-escuro.webp": "311b6cc5d7a9a4cc22938b0d66b20614",
"capturas/vitrine-livre-celular-claro.png": "372bfba7d306dd91d19803dc94a48f2f",
"capturas/vitrine-livre-celular-claro.webp": "15d30853085412bbce7ddc6ba24cdcde",
"capturas/vitrine-livre-celular-escuro.png": "d50d762a4bd807f30a1dc06fe9195373",
"capturas/vitrine-livre-celular-escuro.webp": "4cf45da96ff8caf19fd7db974e6dc249",
"capturas/vitrine-livre-janela-claro.png": "37ea281f5f78be7d3855e971956b098b",
"capturas/vitrine-livre-janela-claro.webp": "29080c1680fbe97cc7e7e81e66af572c",
"capturas/vitrine-livre-janela-escuro.png": "265103cb9b9ed215666e0fb56ff1b629",
"capturas/vitrine-livre-janela-escuro.webp": "61682d5a910bf8134a02eb3642300ac9",
"capturas/vitrine-metas-celular-claro.png": "215a59a4046818afe83e847326eaee6a",
"capturas/vitrine-metas-celular-claro.webp": "f6329858a2d061b1ab32a091f224d1a5",
"capturas/vitrine-metas-celular-escuro.png": "83269af8d513285ee893678ae138cc80",
"capturas/vitrine-metas-celular-escuro.webp": "394f1ed302079ec508b42e0dd0691892",
"capturas/vitrine-metas-janela-claro.png": "8e9ed0e0c8c11f713f9468964858b78b",
"capturas/vitrine-metas-janela-claro.webp": "61ea3d1a299dee3b113167aa32a9373b",
"capturas/vitrine-metas-janela-escuro.png": "fa8e9edb82d14e34bf9c0cde17e0fdd5",
"capturas/vitrine-metas-janela-escuro.webp": "28be36a8aa47b4869a02213e7cc61557",
"capturas/vitrine-notas-celular-claro.png": "95de31437d2234fa70bc8bdbd9b25798",
"capturas/vitrine-notas-celular-claro.webp": "f141cfe9e760d4c6dcea1d9e7eee5362",
"capturas/vitrine-notas-celular-escuro.png": "a59998b80d8c4b19e8baaf9730a364e7",
"capturas/vitrine-notas-celular-escuro.webp": "c873208542bb38792468617c95725747",
"capturas/vitrine-notas-janela-claro.png": "f453167054ae781dd79c2726f21d6afa",
"capturas/vitrine-notas-janela-claro.webp": "d84ecf0c7fe74364d93e84083c544e86",
"capturas/vitrine-notas-janela-escuro.png": "c28f039625d8905cdb67528bf546a0c9",
"capturas/vitrine-notas-janela-escuro.webp": "be66a1192e111b7f2f1fb7d5663d6e25",
"capturas/vitrine-pedidos-celular-claro.png": "db7dfe2685035600fb40a93b58328e59",
"capturas/vitrine-pedidos-celular-claro.webp": "1ce301ad1558f43afd897629692b0c31",
"capturas/vitrine-pedidos-celular-escuro.png": "780df5dddf3bca7fec7645ac04297de6",
"capturas/vitrine-pedidos-celular-escuro.webp": "90808150abdbea620818123953998b8c",
"capturas/vitrine-pedidos-janela-claro.png": "6536734f5ea8c9e31b7faaed7cddabf9",
"capturas/vitrine-pedidos-janela-claro.webp": "05fa843cfcfd1c610f1f13e3ffaae210",
"capturas/vitrine-pedidos-janela-escuro.png": "adfab62741fd4361ccfb3cdc10b79fa7",
"capturas/vitrine-pedidos-janela-escuro.webp": "1f702a57f4cbd23c54cb15843d3b501c",
"capturas/vitrine-pessoal-agenda-celular-claro.png": "db9fe6c634e47abf0972ce4dc6f4ef17",
"capturas/vitrine-pessoal-agenda-celular-claro.webp": "83d15b644cf6d08de611e6b2f7b350cd",
"capturas/vitrine-pessoal-agenda-celular-escuro.png": "54495c20716d089d23d1e1cdba4d3925",
"capturas/vitrine-pessoal-agenda-celular-escuro.webp": "848359e9aa5c9fccb74f48f9553c6a04",
"capturas/vitrine-pessoal-agenda-janela-claro.png": "e9042110bdd1c0f76ab91fac0b8fcd70",
"capturas/vitrine-pessoal-agenda-janela-claro.webp": "0ba41155b23b93f86d685fa82bb10837",
"capturas/vitrine-pessoal-agenda-janela-escuro.png": "160eddc426d06912d1d124f396d34baf",
"capturas/vitrine-pessoal-agenda-janela-escuro.webp": "724bef17dd9bf9e1c2479379301215af",
"capturas/vitrine-pessoal-financas-celular-claro.png": "ed97719769537f81936955733d941a84",
"capturas/vitrine-pessoal-financas-celular-claro.webp": "a96e63aa113ab115623d31159343b597",
"capturas/vitrine-pessoal-financas-celular-escuro.png": "a65734dee4357630bdfb530ebdd8fabc",
"capturas/vitrine-pessoal-financas-celular-escuro.webp": "b3620a3a4247cd65e851ab614744e5b4",
"capturas/vitrine-pessoal-financas-janela-claro.png": "9ae0c49738b0ad413a7c67cef8fd2ad0",
"capturas/vitrine-pessoal-financas-janela-claro.webp": "d151a1c35c1701bc6a2c67d2b04be115",
"capturas/vitrine-pessoal-financas-janela-escuro.png": "2d406fbc90bd220b32896b290c8274b3",
"capturas/vitrine-pessoal-financas-janela-escuro.webp": "0af73107a29b9af5c46d14ffe7d9482c",
"capturas/vitrine-pessoal-kanban-celular-claro.png": "d83503938aacb0d63b094dd4b1b35e6a",
"capturas/vitrine-pessoal-kanban-celular-claro.webp": "c140974aacd37f6b8e05b40da74e68b2",
"capturas/vitrine-pessoal-kanban-celular-escuro.png": "6440612a0faf5368044a12dc6a5aa925",
"capturas/vitrine-pessoal-kanban-celular-escuro.webp": "2347e65413b9bfd0c942309059cb8fe9",
"capturas/vitrine-pessoal-kanban-janela-claro.png": "a2595d1c2e0cb26b837f18b84e1aa053",
"capturas/vitrine-pessoal-kanban-janela-claro.webp": "f71aaecc1406aec51bcecd850d376d6a",
"capturas/vitrine-pessoal-kanban-janela-escuro.png": "a0d04746b805a5c8bf61a3ba0a64e3ee",
"capturas/vitrine-pessoal-kanban-janela-escuro.webp": "9e8ad78677c41464acc1dfc386cc8673",
"capturas/vitrine-pessoal-livre-celular-claro.png": "dd2e6a42ff2d985337cd7e581024bec9",
"capturas/vitrine-pessoal-livre-celular-claro.webp": "9254516be55b6aaf4fb9f4a672768d04",
"capturas/vitrine-pessoal-livre-celular-escuro.png": "93471e35a88ce5cb9782317e440f48b8",
"capturas/vitrine-pessoal-livre-celular-escuro.webp": "51d408503d7102a0d0e93ef452ddda2e",
"capturas/vitrine-pessoal-livre-janela-claro.png": "ad3184a858d35769913320cb59e08322",
"capturas/vitrine-pessoal-livre-janela-claro.webp": "02962fff194d414a6eeb2767bd61e53b",
"capturas/vitrine-pessoal-livre-janela-escuro.png": "992f5930ff6ce395409e9446ac2e860c",
"capturas/vitrine-pessoal-livre-janela-escuro.webp": "ca1028ac545e03691992f71e5e4e4123",
"capturas/vitrine-pessoal-metas-celular-claro.png": "9cb7715f7eb6c439ae26abebb9f237a3",
"capturas/vitrine-pessoal-metas-celular-claro.webp": "d18d4383a5a8024cd5cdd607b17b8bcd",
"capturas/vitrine-pessoal-metas-celular-escuro.png": "1307c5701cd0a1f40d1e4bccaf187844",
"capturas/vitrine-pessoal-metas-celular-escuro.webp": "33b1cc196f00bdb6bc8e92b41f53fdf9",
"capturas/vitrine-pessoal-metas-janela-claro.png": "afefeb2afe452e670aaac1158bf3a823",
"capturas/vitrine-pessoal-metas-janela-claro.webp": "9dd2d1655f0b8ed55c19615644f70668",
"capturas/vitrine-pessoal-metas-janela-escuro.png": "bc6f204f591bd0a658964169924bf446",
"capturas/vitrine-pessoal-metas-janela-escuro.webp": "998a7dee0e6ab0c05896f180132cccb5",
"capturas/vitrine-pessoal-notas-celular-claro.png": "a273a081ce234e2b27d34ff5fff08202",
"capturas/vitrine-pessoal-notas-celular-claro.webp": "cebf39e24bdef36d593f8dbc451938cf",
"capturas/vitrine-pessoal-notas-celular-escuro.png": "0a41d51a178f9cb9a9dc4f1fd208256f",
"capturas/vitrine-pessoal-notas-celular-escuro.webp": "5ced4de554f1d09833a4f5be8e37f69b",
"capturas/vitrine-pessoal-notas-janela-claro.png": "600bfa7a31868f5d111aecbe13a208c1",
"capturas/vitrine-pessoal-notas-janela-claro.webp": "f733b1a56ef4f7f4b5e6ceea427fcdba",
"capturas/vitrine-pessoal-notas-janela-escuro.png": "5b32b69e82db12d62fa19eff82d3d5ce",
"capturas/vitrine-pessoal-notas-janela-escuro.webp": "7aaae3632e8e177fe42f67bac0c6fc63",
"capturas/vitrine-pessoal-profissional-celular-claro.png": "0727ed2fc60dedc259656cf85e2f45e6",
"capturas/vitrine-pessoal-profissional-celular-claro.webp": "e35aaf54aadef1aceea98f3f2f96d68d",
"capturas/vitrine-pessoal-profissional-celular-escuro.png": "9a138d3dc06456eb3d3dbf69f234cb11",
"capturas/vitrine-pessoal-profissional-celular-escuro.webp": "a6d38b6d16546dbbca6c69d7ee81305a",
"capturas/vitrine-pessoal-profissional-janela-claro.png": "c3009414df76be9d210ce0b759ddb3ee",
"capturas/vitrine-pessoal-profissional-janela-claro.webp": "07b9fa0139d8e96c3c032a0ffc78e599",
"capturas/vitrine-pessoal-profissional-janela-escuro.png": "f129aa18387d0cf4df86863c9cec7260",
"capturas/vitrine-pessoal-profissional-janela-escuro.webp": "5c1f5278cc1f0649687e5dbe42b1cbe4",
"capturas/vitrine-pessoal-projetos-celular-claro.png": "29a1a1b1ed06077c0c63d05a54d9c928",
"capturas/vitrine-pessoal-projetos-celular-claro.webp": "d27a8e1bd4456abce540bbd460131bb4",
"capturas/vitrine-pessoal-projetos-celular-escuro.png": "f54dbc2c051a5573d1945ae6f351d564",
"capturas/vitrine-pessoal-projetos-celular-escuro.webp": "b2cb59056183f0d9624d615d45e4f6fb",
"capturas/vitrine-pessoal-projetos-janela-claro.png": "dc1bc124e5636cff075a28050200a069",
"capturas/vitrine-pessoal-projetos-janela-claro.webp": "74873127fb797aef537cba1b348c8f64",
"capturas/vitrine-pessoal-projetos-janela-escuro.png": "c77fdd2cdfad540df24854d5b95402cc",
"capturas/vitrine-pessoal-projetos-janela-escuro.webp": "690992dee202cea9199278e10f9bf5b4",
"capturas/vitrine-pessoal-tarefas-celular-claro.png": "cdd96c5eb709932fee335af64c2a0ed3",
"capturas/vitrine-pessoal-tarefas-celular-claro.webp": "5a37dbe9bb16dc29d4fdcd248f64bbb2",
"capturas/vitrine-pessoal-tarefas-celular-escuro.png": "703d3a3f1b524c238e93a2bd5bfdd113",
"capturas/vitrine-pessoal-tarefas-celular-escuro.webp": "2f722782965a425227078b7bc2581341",
"capturas/vitrine-pessoal-tarefas-janela-claro.png": "ad84068926852b4b8f975eddaed4ad53",
"capturas/vitrine-pessoal-tarefas-janela-claro.webp": "3aa47cdaac62003b1970303f597e45d1",
"capturas/vitrine-pessoal-tarefas-janela-escuro.png": "d3e33e7724e5a60bce3c36c2099f26b4",
"capturas/vitrine-pessoal-tarefas-janela-escuro.webp": "5e42bcc77c71ffe4191b2b48f2d1ad30",
"capturas/vitrine-pessoas-celular-claro.png": "e0c0b77ad0a2c10dc2cb06710a2da51f",
"capturas/vitrine-pessoas-celular-claro.webp": "ca443bf4d192251f927bd0d1662f254c",
"capturas/vitrine-pessoas-celular-escuro.png": "eea388fd5614a81e8104437dd4d97575",
"capturas/vitrine-pessoas-celular-escuro.webp": "18da7b026a6e847904c92afe8e26eaa1",
"capturas/vitrine-pessoas-janela-claro.png": "ce3b562bc30ff0803d3fdcc53777f63b",
"capturas/vitrine-pessoas-janela-claro.webp": "485be60e0e2b8619fced0d71eb1fa316",
"capturas/vitrine-pessoas-janela-escuro.png": "4b8652385e584b90b02d6267a97a980c",
"capturas/vitrine-pessoas-janela-escuro.webp": "5e75aebb2eddd28bd6fa34bca6d203ec",
"capturas/vitrine-profissional-celular-claro.png": "68977b87fce0edbbd8a4de0e46ac616a",
"capturas/vitrine-profissional-celular-claro.webp": "723cbfafb7c4630e6ac7f669e220b8a6",
"capturas/vitrine-profissional-celular-escuro.png": "5c4bdf41d4f9e7b8175cc31124d21ffd",
"capturas/vitrine-profissional-celular-escuro.webp": "86a31db014f9fe5f6d08af124520f81a",
"capturas/vitrine-profissional-janela-claro.png": "5eebf667ec036c1cdcb4913553eb123f",
"capturas/vitrine-profissional-janela-claro.webp": "e0823de44e77ceb974b1cde9567a0112",
"capturas/vitrine-profissional-janela-escuro.png": "9ca576fae4bb3c631125ea6f989c8dca",
"capturas/vitrine-profissional-janela-escuro.webp": "b739d394f96afd1ab55aa531fcafda3f",
"capturas/vitrine-projetos-celular-claro.png": "73422520fa9ea038280e59ef0f7ae921",
"capturas/vitrine-projetos-celular-claro.webp": "572ebdb37150501080d1e9c411e8d877",
"capturas/vitrine-projetos-celular-escuro.png": "5b39e7dae7e7245b0e146e23bfdff4c4",
"capturas/vitrine-projetos-celular-escuro.webp": "8655e73bc96745093facc86d4e1af806",
"capturas/vitrine-projetos-janela-claro.png": "60cfa5909ce8f30153ceb4b9516cc617",
"capturas/vitrine-projetos-janela-claro.webp": "d92df1fb21cf19fe5558da8b88b64782",
"capturas/vitrine-projetos-janela-escuro.png": "a594e31bcb86f63263802f87502160ec",
"capturas/vitrine-projetos-janela-escuro.webp": "e8792c171da9d7667f0060dbd92e3d6c",
"capturas/vitrine-tarefas-celular-claro.png": "005a75d80258f00f3a2667cb3aa1b12a",
"capturas/vitrine-tarefas-celular-claro.webp": "a940013a389a45030004804c60444b23",
"capturas/vitrine-tarefas-celular-escuro.png": "e86be3c3e579ece3b8b127ad55167c9d",
"capturas/vitrine-tarefas-celular-escuro.webp": "fa366ce88caa6b35a1ce090692ca1ebb",
"capturas/vitrine-tarefas-janela-claro.png": "938b6928c90a3824da4c90dc6d36f8a0",
"capturas/vitrine-tarefas-janela-claro.webp": "bad5f2ce3f5edb2b12018c59b20c1779",
"capturas/vitrine-tarefas-janela-escuro.png": "72fcdb14cd4c733356a44446c4c20578",
"capturas/vitrine-tarefas-janela-escuro.webp": "5803c1824830d97ea2e99e56132ba53c",
"coi-isolamento.js": "bc939bc9a3850b436dddab1f7420a7ca",
"documentos.css": "3fdcf8f3957a7eb96d147af42e9b521f",
"drift_worker.dart.js": "76c494b0bc2f011bc6e24de450cec8a6",
"enviar.html": "b1ff772f7e8409a1b1826a81df3f3e2c",
"excluir-conta.html": "39305b3335af13dd6c616c96fc2a1f3e",
"favicon.ico": "121284774efb56e63c397d0146468eee",
"favicon.png": "757cef3f7e6ac7d658dca3845dede7a8",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "5bbf6e2792f95a57c4a359191e21b529",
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
"index.html": "e85bc4bfdaca11f3dda418e578d1fe32",
"/": "e85bc4bfdaca11f3dda418e578d1fe32",
"ligado.html": "92ec5b16170beadbfdb2d422d31e25a7",
"main.dart.js": "d2dc17a35ed2d2cc0424664901eac64d",
"manifest.json": "1bd8a2096c709610452fb785bd0492f2",
"modulos/conteudo_notas-v1.json": "5dece45a2d7a5adaefded135bc713ae8",
"modulos.json": "2f609ef15a31fb08fbf1d9d9e9f01c2e",
"motor_c8_worker.js": "222bc22853ca1ddbcab87cca3512e792",
"novidades.json": "4e829cc36094685acab62b5b72515fe3",
"privacidade.html": "4d374c0fb8adf79d1024b6d4565b6f2a",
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
"time/treinamento-busca.js": "61783ce618c8a5099c5efeb89b2c2c95",
"time/treinamento.html": "15c01dd1e9ecb5776f4997dd66bc49f3",
"v/index.html": "cdd9216eb5a0ceb3bb7e457afb9da730",
"version.json": "5d3e9d0a92d3569df491ebff388806dc",
"vitrine.html": "103b5223508e42c8a0b4b51f7c82366e"};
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
