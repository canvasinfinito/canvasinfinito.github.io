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
"assets/NOTICES": "b13541f50acfe77b04464eedb0661710",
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
"capturas/a-home-na-janela.png": "2489a933562be76f3e10e83c00ea11fb",
"capturas/a-home-no-celular.png": "334f9cbce042536a7c0fcd57c9330c72",
"capturas/apps/agenda-claro.webp": "5cca439a421ea81a0f7c66f98ff0f025",
"capturas/apps/agenda.webp": "2eb09fe550cd18c02f632951494d990d",
"capturas/apps/arquivos-claro.webp": "0b79789d13814a8b430cac7f56c10143",
"capturas/apps/arquivos.webp": "276034bdd5a653f160ee4e4dac0c6480",
"capturas/apps/canvas-livre-claro.webp": "664e41df3cf84be5ec4b46706c95290c",
"capturas/apps/canvas-livre.webp": "9b049f06acb8be8ea59075e39e04a3cd",
"capturas/apps/canvas-profissional-claro.webp": "c7d124f5cc85c973e87b7b79c2a39c07",
"capturas/apps/canvas-profissional.webp": "9f7541faf530ec169e08cd2804b9aec9",
"capturas/apps/canvas-projetos-claro.webp": "842627ecb02e16ff5f2262974001d66b",
"capturas/apps/canvas-projetos.webp": "1ec67431ede3796b0025bd5c44dda3b2",
"capturas/apps/chat-claro.webp": "11aeb3a416eef1d0cfc8263c362057d4",
"capturas/apps/chat.webp": "af505d85313a2067b459e2128170fcf8",
"capturas/apps/clientes-claro.webp": "dfe92857b1695ece76b93e2fffb4ea92",
"capturas/apps/clientes.webp": "a2d8ab8a42d60df08fb15e9054e7fdb1",
"capturas/apps/compras-claro.webp": "00f6d90f52b5012e140ec0cfec087058",
"capturas/apps/compras.webp": "293a66a51db47c58a65ae2f7aa4afb50",
"capturas/apps/financas-claro.webp": "1bd14034d779492a822db28f4585b296",
"capturas/apps/financas.webp": "e90c09264eaa6c431aa385f90005bfc5",
"capturas/apps/kanban-claro.webp": "bd4d7953131b95260e6b8af742667722",
"capturas/apps/kanban.webp": "0913ac97f7452b28509e85e09aab24f2",
"capturas/apps/metas-claro.webp": "2acab0518bbf9979c56e04469269ef7d",
"capturas/apps/metas.webp": "2c4f862021545d293c4af232490b1d50",
"capturas/apps/notas-claro.webp": "f2ed7d863b6d81fb17ae48665cc14448",
"capturas/apps/notas.webp": "26d25b3cc5c44b1f0b45a82adcfe0db1",
"capturas/apps/pedidos-claro.webp": "05f178c737c9dc599c99fcd7d5f7af97",
"capturas/apps/pedidos.webp": "44efedced66ae339f43e988efd5abee6",
"capturas/apps/pessoas-claro.webp": "7829b54f7375a462c5a966e6a3445fdf",
"capturas/apps/pessoas.webp": "0fa9b969e0ef51ed1da9263be02e39e9",
"capturas/apps/tarefas-claro.webp": "7b1f94dbf2727e4968d1c82a29474342",
"capturas/apps/tarefas.webp": "8d1ccdc1185e9909f7956a583664d507",
"capturas/vitrine-agenda-celular-claro.png": "3c37d55dc3299c6177cbc8646bb1ed80",
"capturas/vitrine-agenda-celular-claro.webp": "73a6fbc3386168b413502f7c6a6871ef",
"capturas/vitrine-agenda-celular-escuro.png": "638235c629f079a97058fbc14826011a",
"capturas/vitrine-agenda-celular-escuro.webp": "20082ee96b6218b66cccdee740986097",
"capturas/vitrine-agenda-janela-claro.png": "d4d7206c040e37da54834ec3a56bd25d",
"capturas/vitrine-agenda-janela-claro.webp": "38eb2e01fc078b3383b7c808fc4cf48f",
"capturas/vitrine-agenda-janela-escuro.png": "f8b60615c48d98d74118682bb4e2dd8c",
"capturas/vitrine-agenda-janela-escuro.webp": "241bc4e718ca79f760bebd6b8b3e1e98",
"capturas/vitrine-arquivos-celular-claro.png": "94560fb2335916a7f37dc944a0db51e7",
"capturas/vitrine-arquivos-celular-claro.webp": "3515e271e1e8fc1323a0050b0f2f47ec",
"capturas/vitrine-arquivos-celular-escuro.png": "c4fa1944c7454a55732bc8a7ecc3b383",
"capturas/vitrine-arquivos-celular-escuro.webp": "4f171be4c431175031ce67f509e0f1ce",
"capturas/vitrine-arquivos-janela-claro.png": "0c376f79af1d4f6f2d40ad2be574b769",
"capturas/vitrine-arquivos-janela-claro.webp": "0fde5d01ae7585db9c970e3b5ada5083",
"capturas/vitrine-arquivos-janela-escuro.png": "7bab4ec54d1dee7defe9b24b57083e43",
"capturas/vitrine-arquivos-janela-escuro.webp": "0fc2b96c269b79b81b33615b4b22fd3f",
"capturas/vitrine-chat-celular-claro.png": "c067bc77ad3658113b2ac1b3e58495d3",
"capturas/vitrine-chat-celular-claro.webp": "9a751d5f3f483f7450879a9f2396d0ba",
"capturas/vitrine-chat-celular-escuro.png": "7136229f38619629681d87c181c913c2",
"capturas/vitrine-chat-celular-escuro.webp": "0ab76fb06ee237109b69d143e90832ce",
"capturas/vitrine-chat-janela-claro.png": "e88990a2294388c3f54c90703e601fa4",
"capturas/vitrine-chat-janela-claro.webp": "4cfb03a133f85a250a6760561302d161",
"capturas/vitrine-chat-janela-escuro.png": "663540480298c0f1c58ac7bab9180f0b",
"capturas/vitrine-chat-janela-escuro.webp": "19a47fc5fa339bca2284963901a6e1e0",
"capturas/vitrine-clientes-celular-claro.png": "199a683c7febbceef0bf663fa87029a6",
"capturas/vitrine-clientes-celular-claro.webp": "09754e73f640e0f20012b59653d59172",
"capturas/vitrine-clientes-celular-escuro.png": "54eab1039664d41cdf3816417ac37f4b",
"capturas/vitrine-clientes-celular-escuro.webp": "140ccb76c3d39f9e5a4e1439db6decca",
"capturas/vitrine-clientes-janela-claro.png": "2d36b8fe04fa59b771d0ebc993af7f1a",
"capturas/vitrine-clientes-janela-claro.webp": "b33224164dc3ee6427a927818a622562",
"capturas/vitrine-clientes-janela-escuro.png": "1193f8433a01c79725e17473bb184008",
"capturas/vitrine-clientes-janela-escuro.webp": "a1261ddb4307b24a4746be1d60dfdeac",
"capturas/vitrine-compras-celular-claro.png": "479efdfd9279dfb8820dd490444f23d4",
"capturas/vitrine-compras-celular-claro.webp": "23d74e95e74fcb0981c2ff5f87c51ae8",
"capturas/vitrine-compras-celular-escuro.png": "657ad35678e778a78be40d7e66f60d7f",
"capturas/vitrine-compras-celular-escuro.webp": "a26c51f2c8f3e56b8b6833db92b23877",
"capturas/vitrine-compras-janela-claro.png": "08cb953b31d2e3adcfa5c424fa884573",
"capturas/vitrine-compras-janela-claro.webp": "b23372bd3b00c57b75404ffb2b44fda7",
"capturas/vitrine-compras-janela-escuro.png": "87d08453214e2a01d83181a4857242bf",
"capturas/vitrine-compras-janela-escuro.webp": "4d0f57b7ab41ddff8b4c6cdd511550cd",
"capturas/vitrine-financas-caixa-celular-claro.png": "548763aecacc4677c708ecd0137ecb9e",
"capturas/vitrine-financas-caixa-celular-claro.webp": "b0dd8c31b8a0f69dbbf28c7954b775a4",
"capturas/vitrine-financas-caixa-celular-escuro.png": "3a0c6488d17bb1c2a0af9b64c459fac2",
"capturas/vitrine-financas-caixa-celular-escuro.webp": "20eb7178fcb99d3267a659c8922f857d",
"capturas/vitrine-financas-caixa-janela-claro.png": "60c6122f9875f06f956be9c261d6fb2a",
"capturas/vitrine-financas-caixa-janela-claro.webp": "0823f49099d963b989895b9acb2099d5",
"capturas/vitrine-financas-caixa-janela-escuro.png": "ebc2ea77434203aa710b01b28e3e2079",
"capturas/vitrine-financas-caixa-janela-escuro.webp": "920ba78f2f48bbaeec5e68df9f665f49",
"capturas/vitrine-financas-celular-claro.png": "11ffdee92932e7bd69919a23567fd47d",
"capturas/vitrine-financas-celular-claro.webp": "66996cf15df33623073885c43aa81794",
"capturas/vitrine-financas-celular-escuro.png": "744fb1938968777e2ca4d3e1fc3bc529",
"capturas/vitrine-financas-celular-escuro.webp": "f2d281f2c69507a4b40be218dea3f7b3",
"capturas/vitrine-financas-janela-claro.png": "37bf49ef8cb3323560f82f806d2220db",
"capturas/vitrine-financas-janela-claro.webp": "6bd54b282e555c666528f03f4b93a74e",
"capturas/vitrine-financas-janela-escuro.png": "6942a0ae2ec04cc6159cb871db895f50",
"capturas/vitrine-financas-janela-escuro.webp": "0a328717ab40f458c27dfd69adc30e5b",
"capturas/vitrine-home-celular-claro.png": "3e64f948719ff2a9fc5dbcbe5f5b4894",
"capturas/vitrine-home-celular-claro.webp": "d8c2de5533814ef82acdf913fad06d2b",
"capturas/vitrine-home-celular-escuro.png": "0a81a65a649e0afa4debe2ea206cf2fd",
"capturas/vitrine-home-celular-escuro.webp": "9f6146a8d58d299d972be231baaacb07",
"capturas/vitrine-home-corporativo-celular-claro.png": "82ae2a410f045e3f0df38a6df20a4b75",
"capturas/vitrine-home-corporativo-celular-claro.webp": "c969bc0fca84f8861a6ca86b1ca5238b",
"capturas/vitrine-home-corporativo-celular-escuro.png": "e0bcba233562ef09f8ee87a3443f0dde",
"capturas/vitrine-home-corporativo-celular-escuro.webp": "63182fd6714e444e593dc05fd1d8b77f",
"capturas/vitrine-home-corporativo-janela-claro.png": "b9d6b7794946611ff0e8ed669e97f42d",
"capturas/vitrine-home-corporativo-janela-claro.webp": "37d1ab6d2d75ba3bf5cfb7b10e1b50d7",
"capturas/vitrine-home-corporativo-janela-escuro.png": "1547c0eae0526dab1abb024ef2ad192e",
"capturas/vitrine-home-corporativo-janela-escuro.webp": "e098066671fd33f4f4191f46aa6ff37c",
"capturas/vitrine-home-janela-claro.png": "42a9eefd57c23c1bbbdf94da57cff00b",
"capturas/vitrine-home-janela-claro.webp": "db4623897c2eab067d5de7990065e7a0",
"capturas/vitrine-home-janela-escuro.png": "35a609cc920a97a116cf0ba6175e1a8e",
"capturas/vitrine-home-janela-escuro.webp": "7f342da651341c74d3e48e07f71ebc28",
"capturas/vitrine-kanban-celular-claro.png": "e8b6f69d888cdf2f58dc37a281f31e01",
"capturas/vitrine-kanban-celular-claro.webp": "bc2c04c77602836d727a56357e4b1b5c",
"capturas/vitrine-kanban-celular-escuro.png": "9d2c86617a8d6d4b64e9839d3f531cbc",
"capturas/vitrine-kanban-celular-escuro.webp": "38380cd76b3c9144482d03619033cd98",
"capturas/vitrine-kanban-janela-claro.png": "92f04db1243af79b094ee04ca80ef204",
"capturas/vitrine-kanban-janela-claro.webp": "642580d5d36c713f848c656386c734ce",
"capturas/vitrine-kanban-janela-escuro.png": "15fe484fba95a9ca8691b7e4651efa9e",
"capturas/vitrine-kanban-janela-escuro.webp": "0068177b512267525df0021132b0d613",
"capturas/vitrine-livre-celular-claro.png": "b31b49171d966f147036adcb366c2cd7",
"capturas/vitrine-livre-celular-claro.webp": "e6ee1b21543bb88fcb426ba4daa371f5",
"capturas/vitrine-livre-celular-escuro.png": "bf31a00f7257e0994e77926d8a89bd81",
"capturas/vitrine-livre-celular-escuro.webp": "f2a75b2ce1e5dfc27ee7c1ba21202465",
"capturas/vitrine-livre-janela-claro.png": "37364d18d825d250092a70f008d123c6",
"capturas/vitrine-livre-janela-claro.webp": "1bb3c39855c243c3b0b043161b51333e",
"capturas/vitrine-livre-janela-escuro.png": "06944deb12f8bc12c016501a3603c95a",
"capturas/vitrine-livre-janela-escuro.webp": "0df944f23f25778215196d61e4cc3a71",
"capturas/vitrine-metas-celular-claro.png": "394dc47d36c422c865675f64ff6bdbcf",
"capturas/vitrine-metas-celular-claro.webp": "86f12c1191dfbc27a7a25e23bbbd0a96",
"capturas/vitrine-metas-celular-escuro.png": "efe3ee29653807c00ed2dec398e941fe",
"capturas/vitrine-metas-celular-escuro.webp": "6f3183018738cac8f800232851f9050a",
"capturas/vitrine-metas-janela-claro.png": "7f24f8b34527de4b6c54b60be934681a",
"capturas/vitrine-metas-janela-claro.webp": "0b193bfe61a5d3c549b74f965f19fd19",
"capturas/vitrine-metas-janela-escuro.png": "6335b96aa98a7d7e9943e78491b97534",
"capturas/vitrine-metas-janela-escuro.webp": "3713aaa1bea3a0e0892d2d849b7bd742",
"capturas/vitrine-notas-celular-claro.png": "91387bdae9af47de2e1e051bf5fcf2bf",
"capturas/vitrine-notas-celular-claro.webp": "e032b816499e406dbc546c9b74e1a925",
"capturas/vitrine-notas-celular-escuro.png": "abe067eb2658b936898a03859be9f61a",
"capturas/vitrine-notas-celular-escuro.webp": "d553c92458f80559ab8329990b8e7aa8",
"capturas/vitrine-notas-janela-claro.png": "4b06ecc24da9fb2f17d6ac2a35571bad",
"capturas/vitrine-notas-janela-claro.webp": "0af5cfaba980178df5618babab512832",
"capturas/vitrine-notas-janela-escuro.png": "6aefcb3cdd1b15e24896c203ccfff02e",
"capturas/vitrine-notas-janela-escuro.webp": "bc8adb9bb6612b26cf7cd7148590dd5d",
"capturas/vitrine-pedidos-celular-claro.png": "4d2d8431bcdf88e9fdd9cb8cf280c6f1",
"capturas/vitrine-pedidos-celular-claro.webp": "42aa07ac52b71da977d638778da8eae1",
"capturas/vitrine-pedidos-celular-escuro.png": "0fa7b4e0bebb26bdc0dbd3a219efe560",
"capturas/vitrine-pedidos-celular-escuro.webp": "f741345fd7e517af2d5a74fb76cdf4cd",
"capturas/vitrine-pedidos-janela-claro.png": "a07dd16661e29385c0997354ef4a9e64",
"capturas/vitrine-pedidos-janela-claro.webp": "a6b3aa69b17c3ba97148e1971fe0ca82",
"capturas/vitrine-pedidos-janela-escuro.png": "94bb12f55311b2da3c13825bdb63e246",
"capturas/vitrine-pedidos-janela-escuro.webp": "be5dc7d1b09ae64f9c72d1ae0fdee061",
"capturas/vitrine-pessoal-agenda-celular-claro.png": "a4947d6422a874b65a93cc77d9782577",
"capturas/vitrine-pessoal-agenda-celular-claro.webp": "a75f1d28209597f5f2d9921101f5d30f",
"capturas/vitrine-pessoal-agenda-celular-escuro.png": "87bbdff6b5d65437d515cf1a29f691f4",
"capturas/vitrine-pessoal-agenda-celular-escuro.webp": "45444da58162bb103f45fef36b7459fd",
"capturas/vitrine-pessoal-agenda-janela-claro.png": "4a393cfa9a1007fbe934d051bbef2ede",
"capturas/vitrine-pessoal-agenda-janela-claro.webp": "2c38dba2eac27430a13180ae436b4f51",
"capturas/vitrine-pessoal-agenda-janela-escuro.png": "460d624c8d82af9b68294322cd7b4f82",
"capturas/vitrine-pessoal-agenda-janela-escuro.webp": "5541d5b038e7ab223c3bebd91b376c37",
"capturas/vitrine-pessoal-financas-celular-claro.png": "75568e2acf329ffda61f5c312ca2bbc5",
"capturas/vitrine-pessoal-financas-celular-claro.webp": "7d3d4389ec16cd50026cfcd51df19510",
"capturas/vitrine-pessoal-financas-celular-escuro.png": "d802889fc7a988fa319ca34af086b7c1",
"capturas/vitrine-pessoal-financas-celular-escuro.webp": "ecade794bc389966db1e6caa57c97428",
"capturas/vitrine-pessoal-financas-janela-claro.png": "d224b07cb2e82d155abfbebaf02f6396",
"capturas/vitrine-pessoal-financas-janela-claro.webp": "824a4c1e5fc4c8480a4b89047b87473b",
"capturas/vitrine-pessoal-financas-janela-escuro.png": "108eeb59ba8234a4dee2cb968a91e801",
"capturas/vitrine-pessoal-financas-janela-escuro.webp": "e2df731b6ca61746d1b82222ab2259b6",
"capturas/vitrine-pessoal-kanban-celular-claro.png": "5d2b0d51887cfbae9cf430c094e6b86a",
"capturas/vitrine-pessoal-kanban-celular-claro.webp": "6fd93fce4f7c52f1492c1ec7b62c79fe",
"capturas/vitrine-pessoal-kanban-celular-escuro.png": "8d301f2dccd586c2e822cc429e750e69",
"capturas/vitrine-pessoal-kanban-celular-escuro.webp": "e50b9f09d5237eeb11f897a6d4f0e7f6",
"capturas/vitrine-pessoal-kanban-janela-claro.png": "2c0f45c5d6e58861386a802923b308d5",
"capturas/vitrine-pessoal-kanban-janela-claro.webp": "d412fdb033218f48826d7cce590e384e",
"capturas/vitrine-pessoal-kanban-janela-escuro.png": "d0f92e566a571a20728023569b60d747",
"capturas/vitrine-pessoal-kanban-janela-escuro.webp": "0f386986adab6b55a70b392cef940494",
"capturas/vitrine-pessoal-livre-celular-claro.png": "a6caf9631dfbb0f4b5a9c960dcdf7791",
"capturas/vitrine-pessoal-livre-celular-claro.webp": "7d1985af86d8f14dcf42f2aca447225c",
"capturas/vitrine-pessoal-livre-celular-escuro.png": "bf68e3687402957d94b175a35b0047b0",
"capturas/vitrine-pessoal-livre-celular-escuro.webp": "8e5012c87f875c2895cdd5942d53b1c0",
"capturas/vitrine-pessoal-livre-janela-claro.png": "27d2ca764be94f8cf85471b65c8d218c",
"capturas/vitrine-pessoal-livre-janela-claro.webp": "49765de60524cd4260a0d22ac26a5325",
"capturas/vitrine-pessoal-livre-janela-escuro.png": "04e01b0f00a4edaa0de1afcff5acf15f",
"capturas/vitrine-pessoal-livre-janela-escuro.webp": "703d50feba01ca049b7ef1f8f144872d",
"capturas/vitrine-pessoal-metas-celular-claro.png": "54834dd137dbc9e0c31411355bf7914f",
"capturas/vitrine-pessoal-metas-celular-claro.webp": "21233cf9c62ad41503f01363639337fa",
"capturas/vitrine-pessoal-metas-celular-escuro.png": "03b094ffcc722ba87190ae36d0da18fb",
"capturas/vitrine-pessoal-metas-celular-escuro.webp": "5081683170688250e5c9fe43023e1266",
"capturas/vitrine-pessoal-metas-janela-claro.png": "a4d992db3d73f6596cccc863615e6c09",
"capturas/vitrine-pessoal-metas-janela-claro.webp": "7fc4498797ffc0a52674269ccd20a613",
"capturas/vitrine-pessoal-metas-janela-escuro.png": "dedd4cb85760f5b19292dbb1f1db8b6e",
"capturas/vitrine-pessoal-metas-janela-escuro.webp": "8aedb91bb31f9cf74a640a3b485cab8b",
"capturas/vitrine-pessoal-notas-celular-claro.png": "1b091ff15a96afb2b2164c2f16a9f4b9",
"capturas/vitrine-pessoal-notas-celular-claro.webp": "c2219096e9054ebf2e3198e8797349bd",
"capturas/vitrine-pessoal-notas-celular-escuro.png": "f973ee7c994ab601b83dc793be5a9c54",
"capturas/vitrine-pessoal-notas-celular-escuro.webp": "cffd6b496b74bf39e6aeb60cc3c03dff",
"capturas/vitrine-pessoal-notas-janela-claro.png": "11e12f18ef16b45d72e618653d54df57",
"capturas/vitrine-pessoal-notas-janela-claro.webp": "bc34415bd9259b36acf6e6ef729a81d1",
"capturas/vitrine-pessoal-notas-janela-escuro.png": "de23b9284b86b5b50fd8b4d4cb6ffbd1",
"capturas/vitrine-pessoal-notas-janela-escuro.webp": "f073ab923e7357b13ba8241df1aaf8ff",
"capturas/vitrine-pessoal-profissional-celular-claro.png": "c3bfecec240aa68d46e54d5846dc6635",
"capturas/vitrine-pessoal-profissional-celular-claro.webp": "e76f1ae65847fb31ee76c7607dd133b9",
"capturas/vitrine-pessoal-profissional-celular-escuro.png": "0204bf9fc5feb6861acae555977c5883",
"capturas/vitrine-pessoal-profissional-celular-escuro.webp": "b47ab22fc9ad86fac53aa4cb1664dca8",
"capturas/vitrine-pessoal-profissional-janela-claro.png": "a4d03b158b329d93b07e8affdd5bfd03",
"capturas/vitrine-pessoal-profissional-janela-claro.webp": "2b66bfd04c345a1c498af7268e4705f6",
"capturas/vitrine-pessoal-profissional-janela-escuro.png": "051da611cb9e1f4407413f2c1c411610",
"capturas/vitrine-pessoal-profissional-janela-escuro.webp": "e3cf5c35f3dc4d6c4034808c1167c53c",
"capturas/vitrine-pessoal-projetos-celular-claro.png": "e8a5d2dc0aa0a1db6899163a24817106",
"capturas/vitrine-pessoal-projetos-celular-claro.webp": "d3d783024a4653463b655e8070b75551",
"capturas/vitrine-pessoal-projetos-celular-escuro.png": "62be6ce43e35179eb4dc4b3ec1b708f1",
"capturas/vitrine-pessoal-projetos-celular-escuro.webp": "17dd63e0fa0d2d3cd027e8fc3fef9023",
"capturas/vitrine-pessoal-projetos-janela-claro.png": "1e63131dec78409bbc784a0b479bd526",
"capturas/vitrine-pessoal-projetos-janela-claro.webp": "4559077823a284dcb24a4c4a9ef4ed4c",
"capturas/vitrine-pessoal-projetos-janela-escuro.png": "75545e4a58e5f2db669c062c7c4c16c2",
"capturas/vitrine-pessoal-projetos-janela-escuro.webp": "e6b5cf19576a22ba468ee82140eb8ac0",
"capturas/vitrine-pessoal-tarefas-celular-claro.png": "c11ca8818028e1f6e871123333908642",
"capturas/vitrine-pessoal-tarefas-celular-claro.webp": "f2b0791773113041376c7797f2e80595",
"capturas/vitrine-pessoal-tarefas-celular-escuro.png": "0f0d6806f0c7a62bfa269f0c40f922d4",
"capturas/vitrine-pessoal-tarefas-celular-escuro.webp": "8484d866490f4ef4ea3df7f36271419f",
"capturas/vitrine-pessoal-tarefas-janela-claro.png": "e7e6f9bbb432f385733a08c0b74b9bb8",
"capturas/vitrine-pessoal-tarefas-janela-claro.webp": "224419a52c144d23f4d958589b10ccf9",
"capturas/vitrine-pessoal-tarefas-janela-escuro.png": "fa37a655e4aafdbdc6d866b1b2225c40",
"capturas/vitrine-pessoal-tarefas-janela-escuro.webp": "abbf9c2db050c00290dcb0055d2bcb6b",
"capturas/vitrine-pessoas-celular-claro.png": "2b1eba2883e45d7c90e8effc0063f380",
"capturas/vitrine-pessoas-celular-claro.webp": "e6f0915866f29d7092fae03dc125d81a",
"capturas/vitrine-pessoas-celular-escuro.png": "94ca9b5abad75ed36202bd672a2b9f25",
"capturas/vitrine-pessoas-celular-escuro.webp": "97e0dadc9a3373c5d6b713e526c489a7",
"capturas/vitrine-pessoas-janela-claro.png": "6e1aec839d2ee7aa36e2443648291b3a",
"capturas/vitrine-pessoas-janela-claro.webp": "f6fc7bcfe79fe657e8f9e74df1af6578",
"capturas/vitrine-pessoas-janela-escuro.png": "e4c921c35c4fe2bbfd4c38d53a3fd470",
"capturas/vitrine-pessoas-janela-escuro.webp": "40e4a14868bc6f30f929828e2921ef6d",
"capturas/vitrine-profissional-celular-claro.png": "598a2fa67cab00a987ce902f206c00c4",
"capturas/vitrine-profissional-celular-claro.webp": "d9c0c972d4927ecfeab59ea84b1e48f5",
"capturas/vitrine-profissional-celular-escuro.png": "cbacbcd8dcadea4eaa11960827c057ec",
"capturas/vitrine-profissional-celular-escuro.webp": "f0ca7246394e2e38aec141c3b09b359f",
"capturas/vitrine-profissional-janela-claro.png": "ddfabe34c4697adada47607e65da956c",
"capturas/vitrine-profissional-janela-claro.webp": "70f64b72e8929f76821b93304e7ff677",
"capturas/vitrine-profissional-janela-escuro.png": "13861949d81afd3078ac9b1f3bf1e004",
"capturas/vitrine-profissional-janela-escuro.webp": "560519850c18141463304dcf0e786eec",
"capturas/vitrine-projetos-celular-claro.png": "eff7eefb6b3434cf7b3a7ec33d05b3f2",
"capturas/vitrine-projetos-celular-claro.webp": "1b21f7e24b53a27bec471144bd4927ed",
"capturas/vitrine-projetos-celular-escuro.png": "3a03cb66fdf99ea2c6f97df8399a1ece",
"capturas/vitrine-projetos-celular-escuro.webp": "5f1ce981f32ffc6f00f9113010a182af",
"capturas/vitrine-projetos-janela-claro.png": "4b7542c2ab73716f490d182f18d6a75d",
"capturas/vitrine-projetos-janela-claro.webp": "17f2a3c335429ba207a48dc9b83e8f2e",
"capturas/vitrine-projetos-janela-escuro.png": "0cd8354486f9f94e6d349cff8faba8c2",
"capturas/vitrine-projetos-janela-escuro.webp": "951f5653ea9aa6c4f6d892d1ef9d7e84",
"capturas/vitrine-tarefas-celular-claro.png": "88d43ed1edfbba95af6e387e98741337",
"capturas/vitrine-tarefas-celular-claro.webp": "863c13a3b75d7c01e7b42153510f9b2f",
"capturas/vitrine-tarefas-celular-escuro.png": "a762022dc2ed00b2cbfeb02d67533ba2",
"capturas/vitrine-tarefas-celular-escuro.webp": "6e45bb87e405bae2cbbbba5e3165d16e",
"capturas/vitrine-tarefas-janela-claro.png": "b4b88a48dc52f2e751092eb62edccdf7",
"capturas/vitrine-tarefas-janela-claro.webp": "453982b923cfcac6bbb6271badc1374d",
"capturas/vitrine-tarefas-janela-escuro.png": "6654172975903f669641bfad31e569b9",
"capturas/vitrine-tarefas-janela-escuro.webp": "fb9fa1bc42694c3370cf093b40caa79c",
"documentos.css": "3fdcf8f3957a7eb96d147af42e9b521f",
"drift_worker.dart.js": "3c29e5eab0ee50b4d5f64f569a027535",
"enviar.html": "746979b33f858e4e2773457a157cfcc8",
"excluir-conta.html": "39305b3335af13dd6c616c96fc2a1f3e",
"favicon.ico": "121284774efb56e63c397d0146468eee",
"favicon.png": "757cef3f7e6ac7d658dca3845dede7a8",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "3868c9225250fdecfdaf182fb03269cb",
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
"index.html": "99863f63c9317999aa2e167f276ae766",
"/": "99863f63c9317999aa2e167f276ae766",
"ligado.html": "92ec5b16170beadbfdb2d422d31e25a7",
"main.dart.js": "eb5dbe235fcca1ed2afca1a7ae29ec7d",
"manifest.json": "1bd8a2096c709610452fb785bd0492f2",
"modulos/conteudo_notas-v1.json": "5dece45a2d7a5adaefded135bc713ae8",
"modulos.json": "2f609ef15a31fb08fbf1d9d9e9f01c2e",
"novidades.json": "a2608122dda495338cc59419a0cf3180",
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
"version.json": "4f35cb0bae4a675a9f7667ef46703fab",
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
