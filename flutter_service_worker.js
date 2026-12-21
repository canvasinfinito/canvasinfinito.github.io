'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"agendar.html": "fb10858b8c409b34468718ff67dad303",
"aprovar/index.html": "18f433b391666fa991340abce065fec3",
"aprovar.html": "958fec3a1ab01553377566f58e9f8589",
"ARTEFATOS-DO-DRIFT.txt": "3715ed6f6538061d6b17e14909432bf6",
"assets/AssetManifest.bin": "5d78b409dac28492ca7900858fee6cb3",
"assets/AssetManifest.bin.json": "f480366b223aac00c4901bee338a2756",
"assets/AssetManifest.json": "1f2af7fa352d69eb68a88a51510edc62",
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
"capturas/a-home-na-janela.png": "6b6ddbf43e12e155bdc1b8dfda24227a",
"capturas/a-home-no-celular.png": "27c69d2e60f04bd77cf0775869030e3d",
"capturas/apps/agenda-claro.webp": "b39a0700b3bed0cb909708d95517ffd0",
"capturas/apps/agenda.webp": "24e32e945a1fd6a2941bd4a7885286b2",
"capturas/apps/arquivos-claro.webp": "ea5347511e3e3a078e3d9d34e79d9497",
"capturas/apps/arquivos.webp": "fc9615244c45c94ca5dc3eef098aaa80",
"capturas/apps/canvas-livre-claro.webp": "9ffef5dff24b5bb30bae47b753c2b0f8",
"capturas/apps/canvas-livre.webp": "2c01233aef5e4c4a5784d2580d883893",
"capturas/apps/canvas-profissional-claro.webp": "27a88e8268d180c0777f06836d8906e3",
"capturas/apps/canvas-profissional.webp": "97f393bbedddb31ee4c4d34b4c5273bb",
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
"capturas/vitrine-agenda-celular-claro.png": "84605b338528772e23098ddefb1f050e",
"capturas/vitrine-agenda-celular-claro.webp": "0ae416a0780e60985e4fb71b2356779a",
"capturas/vitrine-agenda-celular-escuro.png": "c8497c0aae005cd88b8ff9d1a12c6a14",
"capturas/vitrine-agenda-celular-escuro.webp": "1ccb34b98a423b669aaa9b73a7972f7f",
"capturas/vitrine-agenda-janela-claro.png": "b602c3c4306f095511c1cabd1ee8eb9a",
"capturas/vitrine-agenda-janela-claro.webp": "5377a12e7fc61d0d2134c63695a949ce",
"capturas/vitrine-agenda-janela-escuro.png": "a3a811003dd34cbca100aae71ec884ef",
"capturas/vitrine-agenda-janela-escuro.webp": "271d69d7695c0bbe0676d1be420e50c5",
"capturas/vitrine-arquivos-celular-claro.png": "5dce89b18fc3753eabec7f04c86ba42c",
"capturas/vitrine-arquivos-celular-claro.webp": "05b56377f79296c4c1f2b1a172c47d9c",
"capturas/vitrine-arquivos-celular-escuro.png": "9133377aadf742198afb54bac5d75b1e",
"capturas/vitrine-arquivos-celular-escuro.webp": "159b75572933908e96dfd4160eea728b",
"capturas/vitrine-arquivos-janela-claro.png": "aa5947a545bf25f4e76fe416ea8891a5",
"capturas/vitrine-arquivos-janela-claro.webp": "7c10e17799fc94b4b5ef606c4db64795",
"capturas/vitrine-arquivos-janela-escuro.png": "59b0151f82b6ad001e4edf6d6aa232d1",
"capturas/vitrine-arquivos-janela-escuro.webp": "f997ef27573e3ac16cd60627cb9a8a4b",
"capturas/vitrine-chat-celular-claro.png": "c98b1a89c911ce0f6681d88b765610ea",
"capturas/vitrine-chat-celular-claro.webp": "741eae39831eee1e20bbaf724f10e0a6",
"capturas/vitrine-chat-celular-escuro.png": "95396ffac64f18d2fff5fb9909730fae",
"capturas/vitrine-chat-celular-escuro.webp": "d62658d5713e1dad89fc4ce6b92db5de",
"capturas/vitrine-chat-janela-claro.png": "94fb346a5e2a5b0cccd814bfbe7219a6",
"capturas/vitrine-chat-janela-claro.webp": "2877a6623d8d97804b351e4525e32342",
"capturas/vitrine-chat-janela-escuro.png": "0476e6be3c8117e7ca02a26b15a48c1f",
"capturas/vitrine-chat-janela-escuro.webp": "4accad3ab56ada5796ab68b08e98d158",
"capturas/vitrine-clientes-celular-claro.png": "947c9e2c6d0b893b439e0b46a63fe7b9",
"capturas/vitrine-clientes-celular-claro.webp": "a830d351350a6a5f880acf7dbee5c6d2",
"capturas/vitrine-clientes-celular-escuro.png": "a426368090b38e1d6718d1f55c35e26a",
"capturas/vitrine-clientes-celular-escuro.webp": "0257b52662392fdde430cd12a0a90f35",
"capturas/vitrine-clientes-janela-claro.png": "fe14184e780cf9155d36921363afafba",
"capturas/vitrine-clientes-janela-claro.webp": "fc068a0a8dd43b0b0300bbb6d7564511",
"capturas/vitrine-clientes-janela-escuro.png": "4de01a4a8d213cd8196877d12615e627",
"capturas/vitrine-clientes-janela-escuro.webp": "4196ca229960dd67ae855ff7a2dd41fb",
"capturas/vitrine-compras-celular-claro.png": "db839ad49bbb1967e939dcd7a28de210",
"capturas/vitrine-compras-celular-claro.webp": "292e9220398384e67e00698212280135",
"capturas/vitrine-compras-celular-escuro.png": "e4039aed99d55bdb10a8086475723657",
"capturas/vitrine-compras-celular-escuro.webp": "93309f2a4d5a229b73b7737899316f36",
"capturas/vitrine-compras-janela-claro.png": "82d770975d820650442fb1d98bcae000",
"capturas/vitrine-compras-janela-claro.webp": "2a14bd39f3788f10ebc6c4d6573661fc",
"capturas/vitrine-compras-janela-escuro.png": "561021a25312a3c28e41f4bb23cde3e3",
"capturas/vitrine-compras-janela-escuro.webp": "4abd16efb9d82663eb852ccb529dc69b",
"capturas/vitrine-financas-caixa-celular-claro.png": "9c88162e8bd5ee1cdb22ee6b3982e664",
"capturas/vitrine-financas-caixa-celular-claro.webp": "d71aebd6e4097ca9cc55a1a467510263",
"capturas/vitrine-financas-caixa-celular-escuro.png": "f85681c999cdd8f2f567caa2d23b1eec",
"capturas/vitrine-financas-caixa-celular-escuro.webp": "ad66f87d352d13bfc0b1607258f10ab2",
"capturas/vitrine-financas-caixa-janela-claro.png": "acc29c1557880416b8b22a78869fdfda",
"capturas/vitrine-financas-caixa-janela-claro.webp": "4bb22d3803a0db97476d73e56a06304c",
"capturas/vitrine-financas-caixa-janela-escuro.png": "2b78ae5517d63b8343baf6c2a6f75cf4",
"capturas/vitrine-financas-caixa-janela-escuro.webp": "cd189a07725228282f16fd6645338613",
"capturas/vitrine-financas-celular-claro.png": "50830a018232687d4bd19583f09a37e7",
"capturas/vitrine-financas-celular-claro.webp": "d71aebd6e4097ca9cc55a1a467510263",
"capturas/vitrine-financas-celular-escuro.png": "c04a5d35ac726789e709e619d7eeb540",
"capturas/vitrine-financas-celular-escuro.webp": "ad66f87d352d13bfc0b1607258f10ab2",
"capturas/vitrine-financas-janela-claro.png": "437c17d1bae6446980872cac6eae5304",
"capturas/vitrine-financas-janela-claro.webp": "355c2c6c7fcb8f0ec716f61b144aa50e",
"capturas/vitrine-financas-janela-escuro.png": "082eb40c2047d62039a9efa8c8d1e857",
"capturas/vitrine-financas-janela-escuro.webp": "5d2804a20efafae4673af0af2ad05ffd",
"capturas/vitrine-home-celular-claro.png": "4e24438911e8cf8776a7e0a623250120",
"capturas/vitrine-home-celular-claro.webp": "65b7dbbd84cac63b6adce8ecfe352490",
"capturas/vitrine-home-celular-escuro.png": "6da588e08b72f49fb8662cc48e092ad5",
"capturas/vitrine-home-celular-escuro.webp": "4c7a0f4cd95c965c67f969693d136af3",
"capturas/vitrine-home-corporativo-celular-claro.png": "96d4422c82d59a4c4acd8874e6fbc4f8",
"capturas/vitrine-home-corporativo-celular-claro.webp": "be8ec35681a1062d0007dde6bfc49b95",
"capturas/vitrine-home-corporativo-celular-escuro.png": "04e174374a2135f7d1b29f6858699553",
"capturas/vitrine-home-corporativo-celular-escuro.webp": "03af0ba3b54f60842b88ea5efa845e2a",
"capturas/vitrine-home-corporativo-janela-claro.png": "eef4556c494a7b22c78b011aca0f1c67",
"capturas/vitrine-home-corporativo-janela-claro.webp": "8b4afd83d0b87e2dacb7a9ba03fbc37f",
"capturas/vitrine-home-corporativo-janela-escuro.png": "1430a4d8583a7ca646190057e0d9e38e",
"capturas/vitrine-home-corporativo-janela-escuro.webp": "79213a564d03578413d5a364c3163b38",
"capturas/vitrine-home-janela-claro.png": "2cb5811038b471f4fd113e6af103b78c",
"capturas/vitrine-home-janela-claro.webp": "4ca1907ce6efeeca3a3c3e87eb5d5105",
"capturas/vitrine-home-janela-escuro.png": "88e6c5917db820ee2734f513ac345ef0",
"capturas/vitrine-home-janela-escuro.webp": "2ab61a78b3fe5637f771ca09c411ef75",
"capturas/vitrine-kanban-celular-claro.png": "acba9772bd366bd6c9687fc8cfe6f95b",
"capturas/vitrine-kanban-celular-claro.webp": "58a9172e7dff53ad67d004bab81f195c",
"capturas/vitrine-kanban-celular-escuro.png": "997046d776b8f26c48683609f789c13c",
"capturas/vitrine-kanban-celular-escuro.webp": "b52339d5dcc8f1ac7f08387c8e3d169d",
"capturas/vitrine-kanban-janela-claro.png": "d2ee52f80170f25c02442ba785b16f90",
"capturas/vitrine-kanban-janela-claro.webp": "5c9714a525fff4448532877a097a4a80",
"capturas/vitrine-kanban-janela-escuro.png": "7b4a23626d40c1dd521214931ca1c018",
"capturas/vitrine-kanban-janela-escuro.webp": "9e637c4de2b11dfc2b157ea0128886b4",
"capturas/vitrine-livre-celular-claro.png": "d8568b5bdd7d0083ce20911c73aa31d3",
"capturas/vitrine-livre-celular-claro.webp": "f83a208e65d1a3ca526bbb3dd61fb6c1",
"capturas/vitrine-livre-celular-escuro.png": "e64100e3b131ed1ebf69f5663fb9b7e7",
"capturas/vitrine-livre-celular-escuro.webp": "1b904d6875d239d3a748c5025b0fea6f",
"capturas/vitrine-livre-janela-claro.png": "cf1072a0d11dcab0f2c88eaa22c4a5fa",
"capturas/vitrine-livre-janela-claro.webp": "49584a92e44bbdee627fcf2b1fec323c",
"capturas/vitrine-livre-janela-escuro.png": "9745b37350347a26986afa7381707f88",
"capturas/vitrine-livre-janela-escuro.webp": "62c86c53fa3d27ba8ccb0b6a098e5499",
"capturas/vitrine-metas-celular-claro.png": "ea769f2489ccb97a721b5832668c1b63",
"capturas/vitrine-metas-celular-claro.webp": "a28640170cfba21bb102162f89c7c874",
"capturas/vitrine-metas-celular-escuro.png": "255a3c0310c70f12775047ecb6a39ddb",
"capturas/vitrine-metas-celular-escuro.webp": "6779bbdfa975f5bcce1ab7119185da02",
"capturas/vitrine-metas-janela-claro.png": "0edda2869ee4c4b6982e7f2ede57023d",
"capturas/vitrine-metas-janela-claro.webp": "e829f317ea2a4360ea91a0e1cb434056",
"capturas/vitrine-metas-janela-escuro.png": "7a2d79dff3da256b29eef2bf78bcc9f8",
"capturas/vitrine-metas-janela-escuro.webp": "cffa16dadce27d37fff4a5e4bbbd7337",
"capturas/vitrine-notas-celular-claro.png": "b676836bc3b0fd9b7b296c530e3f19c0",
"capturas/vitrine-notas-celular-claro.webp": "a691cbfa6fdeb50e35a02ee7f6c91838",
"capturas/vitrine-notas-celular-escuro.png": "401ca1d7196df89b30a5ac398df31851",
"capturas/vitrine-notas-celular-escuro.webp": "ec6ebdc8bd873785ba8a609df6ba6943",
"capturas/vitrine-notas-janela-claro.png": "8474f664b66472e45d1c548c70696833",
"capturas/vitrine-notas-janela-claro.webp": "96c81c148713d17f42224e4386011f5e",
"capturas/vitrine-notas-janela-escuro.png": "ade9e0cbc0b450e1a08f6f9a5a594ea3",
"capturas/vitrine-notas-janela-escuro.webp": "63ae6c24ef0c4f5c5236e62720ea0d01",
"capturas/vitrine-pedidos-celular-claro.png": "9f204d22f6680af9ddf6d920cd9fe567",
"capturas/vitrine-pedidos-celular-claro.webp": "1fc2237689a735003f1fea89823ba8bb",
"capturas/vitrine-pedidos-celular-escuro.png": "efe6e930ef7c3f57ac2dfcca9b80a92f",
"capturas/vitrine-pedidos-celular-escuro.webp": "10f32cd0bea69974be0306072f0a5b16",
"capturas/vitrine-pedidos-janela-claro.png": "0e80b84541b9e6378eb0f59d82a5276a",
"capturas/vitrine-pedidos-janela-claro.webp": "fb7d6c6bd9d7c6cca4bfefd8ba3f8d35",
"capturas/vitrine-pedidos-janela-escuro.png": "379cc0f3b262b80901d25014c3b3e60a",
"capturas/vitrine-pedidos-janela-escuro.webp": "2fb6ab43cac6b2ac93ff4f3ec9dd11ab",
"capturas/vitrine-pessoal-agenda-celular-claro.png": "1102632dcf4317643de65c0862cb96ae",
"capturas/vitrine-pessoal-agenda-celular-claro.webp": "17e7bead891b35b096441d2bcd23752c",
"capturas/vitrine-pessoal-agenda-celular-escuro.png": "b87524515fa937f1f72a4d7d9109834b",
"capturas/vitrine-pessoal-agenda-celular-escuro.webp": "f385eb8c23058ac90f646131a1a2ddce",
"capturas/vitrine-pessoal-agenda-janela-claro.png": "bfba3fd2a6f67d09ce032d39215457ec",
"capturas/vitrine-pessoal-agenda-janela-claro.webp": "e16f6dfd915e8d1d8168ced6ea1218ac",
"capturas/vitrine-pessoal-agenda-janela-escuro.png": "1e8516bc0bc9776afd10d641c60c5147",
"capturas/vitrine-pessoal-agenda-janela-escuro.webp": "9745193bc2c4c27fe72c8d50477135ba",
"capturas/vitrine-pessoal-financas-celular-claro.png": "acfe6715865a1fe43348f51930351c1a",
"capturas/vitrine-pessoal-financas-celular-claro.webp": "b2e1352e5341285fdb09f204b11736fe",
"capturas/vitrine-pessoal-financas-celular-escuro.png": "a42229948ebc73b28376e420048044ec",
"capturas/vitrine-pessoal-financas-celular-escuro.webp": "213f4948919f0a6fb51383fdf8c5fb51",
"capturas/vitrine-pessoal-financas-janela-claro.png": "a8838bd6317d9caf711b27df14cb3d71",
"capturas/vitrine-pessoal-financas-janela-claro.webp": "08ca63be11958cfb66ed02a066f0f09c",
"capturas/vitrine-pessoal-financas-janela-escuro.png": "01a3212215c2f5c9845c3209df73631e",
"capturas/vitrine-pessoal-financas-janela-escuro.webp": "9daf0bcb31e6ae10e9302e8150fbe0f4",
"capturas/vitrine-pessoal-kanban-celular-claro.png": "b795ee4de503cf7658e38dbf62e6fe6b",
"capturas/vitrine-pessoal-kanban-celular-claro.webp": "25f3f3416b8bf7c6a833bd2573b76fd1",
"capturas/vitrine-pessoal-kanban-celular-escuro.png": "5c4cf6a2a9067608643d83a1d0f18fb8",
"capturas/vitrine-pessoal-kanban-celular-escuro.webp": "c9280c7df88443dd7bbbdbd6b08874e4",
"capturas/vitrine-pessoal-kanban-janela-claro.png": "b1646c2c9467ae0f7a0c2503011eaf33",
"capturas/vitrine-pessoal-kanban-janela-claro.webp": "7fcf3feebfd915996dddbf8f61ab3df7",
"capturas/vitrine-pessoal-kanban-janela-escuro.png": "3e8b3d5c077a7c15ece0e1e319458e9f",
"capturas/vitrine-pessoal-kanban-janela-escuro.webp": "b3ac0205adee7a04a36c662da9cd34fc",
"capturas/vitrine-pessoal-livre-celular-claro.png": "95d3bf8611471ddfa895a68e500549d5",
"capturas/vitrine-pessoal-livre-celular-claro.webp": "1c00360a79fb8e9b3b933115008778f3",
"capturas/vitrine-pessoal-livre-celular-escuro.png": "a2da90106aec0e2a49cf9b722cd223b6",
"capturas/vitrine-pessoal-livre-celular-escuro.webp": "ebb164b820800f3376c9ab5b46644994",
"capturas/vitrine-pessoal-livre-janela-claro.png": "b21b8d112f4570c86d9f952375a070de",
"capturas/vitrine-pessoal-livre-janela-claro.webp": "054b523eceece30c7fcd17c6f745a464",
"capturas/vitrine-pessoal-livre-janela-escuro.png": "ac3e31005da5bc4f538f1886d9e7503d",
"capturas/vitrine-pessoal-livre-janela-escuro.webp": "332d7baabf3396341319f5223ba827e4",
"capturas/vitrine-pessoal-metas-celular-claro.png": "ef0e3ded1e725f8178c4f055185454eb",
"capturas/vitrine-pessoal-metas-celular-claro.webp": "5ca1df82c947f9298e3f1376634998b4",
"capturas/vitrine-pessoal-metas-celular-escuro.png": "4f127887d33dfb37fbb1cfe91944e4c1",
"capturas/vitrine-pessoal-metas-celular-escuro.webp": "2e44d13664e56a53eb178d71cd5bd5e7",
"capturas/vitrine-pessoal-metas-janela-claro.png": "c5573c96442051da92bfefd053ed2426",
"capturas/vitrine-pessoal-metas-janela-claro.webp": "97c74a31c24cba26389320a791d0b0f1",
"capturas/vitrine-pessoal-metas-janela-escuro.png": "c811c695d2c24b36ac7d137b1ad5901b",
"capturas/vitrine-pessoal-metas-janela-escuro.webp": "d081f81f6fb6b7d536ea50f1d0ccac18",
"capturas/vitrine-pessoal-notas-celular-claro.png": "007d65103e7bc78632f6c0fdc3815973",
"capturas/vitrine-pessoal-notas-celular-claro.webp": "ab9da3fcaf0fd2da23cb61b3cac68042",
"capturas/vitrine-pessoal-notas-celular-escuro.png": "674c36335ffa21e243c748b1c8122ea4",
"capturas/vitrine-pessoal-notas-celular-escuro.webp": "df1785735a565b4ec49927c0fb96d1e4",
"capturas/vitrine-pessoal-notas-janela-claro.png": "6aad73534df22aa7ce85524448212a3e",
"capturas/vitrine-pessoal-notas-janela-claro.webp": "dd25127e91030d0ebed2ae8f9389a887",
"capturas/vitrine-pessoal-notas-janela-escuro.png": "6145d5e9feccaff6412cd8b4c3eccfeb",
"capturas/vitrine-pessoal-notas-janela-escuro.webp": "0ac8359aa98eb3ac2e1eb61d824bdf6b",
"capturas/vitrine-pessoal-profissional-celular-claro.png": "7ad746d90c3eaddd5b6196df535d23d9",
"capturas/vitrine-pessoal-profissional-celular-claro.webp": "aa42c81e9cf7ab9ecad93f912ed0af8e",
"capturas/vitrine-pessoal-profissional-celular-escuro.png": "8693e5064f3b328e7361c446897c1616",
"capturas/vitrine-pessoal-profissional-celular-escuro.webp": "32f57373ae2649e8775d7e548ab96def",
"capturas/vitrine-pessoal-profissional-janela-claro.png": "3987eeb3ff9095e48fe68acffde834cf",
"capturas/vitrine-pessoal-profissional-janela-claro.webp": "128a07ce8ee3848d10d2a078e5eb59c9",
"capturas/vitrine-pessoal-profissional-janela-escuro.png": "578dd0b15be084a3249dfa54d7fb0c8e",
"capturas/vitrine-pessoal-profissional-janela-escuro.webp": "e8de241f76c9f86da6c3a52dff1f0f31",
"capturas/vitrine-pessoal-projetos-celular-claro.png": "3438b40110a199628de63e340f4b746e",
"capturas/vitrine-pessoal-projetos-celular-claro.webp": "72f4a5d45f826ac3b1fcb7cf7eeb9806",
"capturas/vitrine-pessoal-projetos-celular-escuro.png": "81fce03ed0639170240c53b0483cfb7a",
"capturas/vitrine-pessoal-projetos-celular-escuro.webp": "3a82acc6617296d6c06ba22963b6f3df",
"capturas/vitrine-pessoal-projetos-janela-claro.png": "6948fa89c450bb4892af9c21fadc534d",
"capturas/vitrine-pessoal-projetos-janela-claro.webp": "391f550ad0ad81890cbcb38feb6e9a97",
"capturas/vitrine-pessoal-projetos-janela-escuro.png": "3ee18d1272047a9c7c9b651d6a73eeec",
"capturas/vitrine-pessoal-projetos-janela-escuro.webp": "571e345a2940b4297200b17aa02792ec",
"capturas/vitrine-pessoal-tarefas-celular-claro.png": "f15da7ecfd13f3440d739702b49065bb",
"capturas/vitrine-pessoal-tarefas-celular-claro.webp": "14f69cc80b2a3b4432504e7b6128bbfd",
"capturas/vitrine-pessoal-tarefas-celular-escuro.png": "5f367a06ac6c431ffff519b74c7e7e0a",
"capturas/vitrine-pessoal-tarefas-celular-escuro.webp": "3eaf874d32958ad8a2908033df1331c8",
"capturas/vitrine-pessoal-tarefas-janela-claro.png": "e749b256984dfbcc8bf1d80fc4283532",
"capturas/vitrine-pessoal-tarefas-janela-claro.webp": "09679fc7c3407862d8114a2f675e0cd9",
"capturas/vitrine-pessoal-tarefas-janela-escuro.png": "38961223f4efccedeab92835adb91e4b",
"capturas/vitrine-pessoal-tarefas-janela-escuro.webp": "a649c078231f76ab9900fb325930cd3b",
"capturas/vitrine-pessoas-celular-claro.png": "c6683c89ffb300f2caa214322041b7fc",
"capturas/vitrine-pessoas-celular-claro.webp": "8e769b0db0309cd461730da07c710189",
"capturas/vitrine-pessoas-celular-escuro.png": "99ff373228e1167945387a8a8348c649",
"capturas/vitrine-pessoas-celular-escuro.webp": "c6348efa1c378413ce38cb4a2ff5f81f",
"capturas/vitrine-pessoas-janela-claro.png": "b4050b4fad58504c3e0ae8a1c6a33487",
"capturas/vitrine-pessoas-janela-claro.webp": "6f2d1c36755479651c7d4e43a8e11a76",
"capturas/vitrine-pessoas-janela-escuro.png": "1343f8fe6264413e366b78354e32952f",
"capturas/vitrine-pessoas-janela-escuro.webp": "2da2566a8b6a31c933e7c24aed649247",
"capturas/vitrine-profissional-celular-claro.png": "8f6d27fd0191bccb41d4218bf0ca3254",
"capturas/vitrine-profissional-celular-claro.webp": "cb43916401bde0e0e5b2867d8ab44d3b",
"capturas/vitrine-profissional-celular-escuro.png": "f6832d094d13e19b9e3049349f117edc",
"capturas/vitrine-profissional-celular-escuro.webp": "727e3244d9c09d3f92f278ef74aff253",
"capturas/vitrine-profissional-janela-claro.png": "7a56c823516fae387a3fe18efeb19b46",
"capturas/vitrine-profissional-janela-claro.webp": "17f44b4f70e08d1792015c8c48c62e24",
"capturas/vitrine-profissional-janela-escuro.png": "50f3cf1295de25dbe528d252d2eb2e32",
"capturas/vitrine-profissional-janela-escuro.webp": "6822258c97c692b517dd5aea1da99135",
"capturas/vitrine-projetos-celular-claro.png": "e84e42c7eb8eb211e55434ae4097c5ec",
"capturas/vitrine-projetos-celular-claro.webp": "562bbe922ce42f12e8ae7fbbfdea3818",
"capturas/vitrine-projetos-celular-escuro.png": "188934cc4cc6650ea79cd9ed0578cc0c",
"capturas/vitrine-projetos-celular-escuro.webp": "4a76c2ff087fbbdd989a938b08bbe2a1",
"capturas/vitrine-projetos-janela-claro.png": "3940da1c10307b7e8bcc8c64c26b8b1e",
"capturas/vitrine-projetos-janela-claro.webp": "6c05d7ff5b293f59e6cf067de21b73cb",
"capturas/vitrine-projetos-janela-escuro.png": "9b42e606e282c0039ec5e6615b7ea929",
"capturas/vitrine-projetos-janela-escuro.webp": "37e6442517722466f60a8e0890a52022",
"capturas/vitrine-tarefas-celular-claro.png": "b13b8c503581fe1737353b02489a3fe4",
"capturas/vitrine-tarefas-celular-claro.webp": "519a67c167e869b067db903eaa770287",
"capturas/vitrine-tarefas-celular-escuro.png": "8dc36c22cfb5ecd64ffc42b95d9b9aa5",
"capturas/vitrine-tarefas-celular-escuro.webp": "500bd197dd8ede6e3f01ea830ab30bf5",
"capturas/vitrine-tarefas-janela-claro.png": "ba7ebd034b87a4d8856d177e9e8c3718",
"capturas/vitrine-tarefas-janela-claro.webp": "e5657e18f8718ed931291912d10f5997",
"capturas/vitrine-tarefas-janela-escuro.png": "351936f9339aa786af65205029acd87f",
"capturas/vitrine-tarefas-janela-escuro.webp": "882f5bdd576a5478cc84814f3db9e5c6",
"documentos.css": "3fdcf8f3957a7eb96d147af42e9b521f",
"drift_worker.dart.js": "3c29e5eab0ee50b4d5f64f569a027535",
"enviar.html": "357372bc5bbb37238a3afb3aa561eed4",
"excluir-conta.html": "39e8910ff83d659cd8b41eabd4bb98c3",
"favicon.ico": "121284774efb56e63c397d0146468eee",
"favicon.png": "757cef3f7e6ac7d658dca3845dede7a8",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "fd2c3b67f79390bffd39411b91323844",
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
"index.html": "66780c6502c5d1fd0c79aee8739785d6",
"/": "66780c6502c5d1fd0c79aee8739785d6",
"main.dart.js": "a438b69f910e3ad873c55ef65e62d040",
"manifest.json": "1bd8a2096c709610452fb785bd0492f2",
"novidades.json": "0b049c561728651f5a56a920c25410db",
"privacidade.html": "fac11710f4a3e34d18510ceb155232fa",
"robots.txt": "a0f2e725237e10950321c198de70c66c",
"sitemap.xml": "03e2ff9246b9346ebcb70d9fb1af3a13",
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
"version.json": "4a6f956dd1e04b850ba850ad09ce9c3f",
"vitrine.html": "90b20f2b4d5f55b58cfe5b4905c49667"};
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
