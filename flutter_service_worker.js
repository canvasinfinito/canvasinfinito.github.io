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
"capturas/a-home-na-janela.png": "326a9dc692a37f28bad1291800058c33",
"capturas/a-home-no-celular.png": "4196100952ac32fdf0dfc1db1368d66c",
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
"capturas/vitrine-agenda-celular-claro.png": "c3e6936b80c99743df874f671d935d08",
"capturas/vitrine-agenda-celular-claro.webp": "0ae416a0780e60985e4fb71b2356779a",
"capturas/vitrine-agenda-celular-escuro.png": "b61ec02cc644066c329df88138af8820",
"capturas/vitrine-agenda-celular-escuro.webp": "1ccb34b98a423b669aaa9b73a7972f7f",
"capturas/vitrine-agenda-janela-claro.png": "a6d5ae52b382a4229312fd8990bc9bc4",
"capturas/vitrine-agenda-janela-claro.webp": "5377a12e7fc61d0d2134c63695a949ce",
"capturas/vitrine-agenda-janela-escuro.png": "fd5f87ba4e72f6a0265d535f7871f0fc",
"capturas/vitrine-agenda-janela-escuro.webp": "271d69d7695c0bbe0676d1be420e50c5",
"capturas/vitrine-arquivos-celular-claro.png": "5dce89b18fc3753eabec7f04c86ba42c",
"capturas/vitrine-arquivos-celular-claro.webp": "05b56377f79296c4c1f2b1a172c47d9c",
"capturas/vitrine-arquivos-celular-escuro.png": "9133377aadf742198afb54bac5d75b1e",
"capturas/vitrine-arquivos-celular-escuro.webp": "159b75572933908e96dfd4160eea728b",
"capturas/vitrine-arquivos-janela-claro.png": "26ffa11b66327e529799dfe89e138421",
"capturas/vitrine-arquivos-janela-claro.webp": "7c10e17799fc94b4b5ef606c4db64795",
"capturas/vitrine-arquivos-janela-escuro.png": "f1879882675b5e899a26a382088925d3",
"capturas/vitrine-arquivos-janela-escuro.webp": "f997ef27573e3ac16cd60627cb9a8a4b",
"capturas/vitrine-chat-celular-claro.png": "a58acb3bfd4ee191cb3d91523148b691",
"capturas/vitrine-chat-celular-claro.webp": "741eae39831eee1e20bbaf724f10e0a6",
"capturas/vitrine-chat-celular-escuro.png": "7048a3b37455dd63c1d1f7f767c4180b",
"capturas/vitrine-chat-celular-escuro.webp": "d62658d5713e1dad89fc4ce6b92db5de",
"capturas/vitrine-chat-janela-claro.png": "c599cb2f55c59f6e81fc0773739a33a9",
"capturas/vitrine-chat-janela-claro.webp": "2877a6623d8d97804b351e4525e32342",
"capturas/vitrine-chat-janela-escuro.png": "7c6634d247925bead25bdc600300862a",
"capturas/vitrine-chat-janela-escuro.webp": "4accad3ab56ada5796ab68b08e98d158",
"capturas/vitrine-clientes-celular-claro.png": "fdd2dd7594f99abee3e09a47743f8145",
"capturas/vitrine-clientes-celular-claro.webp": "a830d351350a6a5f880acf7dbee5c6d2",
"capturas/vitrine-clientes-celular-escuro.png": "aeb6adb958ecc43cbd79262c2a7450ce",
"capturas/vitrine-clientes-celular-escuro.webp": "0257b52662392fdde430cd12a0a90f35",
"capturas/vitrine-clientes-janela-claro.png": "fe14184e780cf9155d36921363afafba",
"capturas/vitrine-clientes-janela-claro.webp": "fc068a0a8dd43b0b0300bbb6d7564511",
"capturas/vitrine-clientes-janela-escuro.png": "4de01a4a8d213cd8196877d12615e627",
"capturas/vitrine-clientes-janela-escuro.webp": "4196ca229960dd67ae855ff7a2dd41fb",
"capturas/vitrine-compras-celular-claro.png": "5ed26a9b67adc9ee379684c26bf61bec",
"capturas/vitrine-compras-celular-claro.webp": "292e9220398384e67e00698212280135",
"capturas/vitrine-compras-celular-escuro.png": "f997e62df082b7fc0978c7ed02adc07c",
"capturas/vitrine-compras-celular-escuro.webp": "93309f2a4d5a229b73b7737899316f36",
"capturas/vitrine-compras-janela-claro.png": "31c6eea1be9c5173f4dd5adf29f9c5ff",
"capturas/vitrine-compras-janela-claro.webp": "2a14bd39f3788f10ebc6c4d6573661fc",
"capturas/vitrine-compras-janela-escuro.png": "95a99538990a02e5237ceb545942fd6a",
"capturas/vitrine-compras-janela-escuro.webp": "4abd16efb9d82663eb852ccb529dc69b",
"capturas/vitrine-financas-caixa-celular-claro.png": "3b426781da5c2fff7564cf6123661d23",
"capturas/vitrine-financas-caixa-celular-claro.webp": "d71aebd6e4097ca9cc55a1a467510263",
"capturas/vitrine-financas-caixa-celular-escuro.png": "a0e02f9f305293d20dd1a873e804ca56",
"capturas/vitrine-financas-caixa-celular-escuro.webp": "ad66f87d352d13bfc0b1607258f10ab2",
"capturas/vitrine-financas-caixa-janela-claro.png": "acc29c1557880416b8b22a78869fdfda",
"capturas/vitrine-financas-caixa-janela-claro.webp": "4bb22d3803a0db97476d73e56a06304c",
"capturas/vitrine-financas-caixa-janela-escuro.png": "2b78ae5517d63b8343baf6c2a6f75cf4",
"capturas/vitrine-financas-caixa-janela-escuro.webp": "cd189a07725228282f16fd6645338613",
"capturas/vitrine-financas-celular-claro.png": "3b426781da5c2fff7564cf6123661d23",
"capturas/vitrine-financas-celular-claro.webp": "d71aebd6e4097ca9cc55a1a467510263",
"capturas/vitrine-financas-celular-escuro.png": "a0e02f9f305293d20dd1a873e804ca56",
"capturas/vitrine-financas-celular-escuro.webp": "ad66f87d352d13bfc0b1607258f10ab2",
"capturas/vitrine-financas-janela-claro.png": "c720cbc07c667948ae96d012c9bc0f5d",
"capturas/vitrine-financas-janela-claro.webp": "355c2c6c7fcb8f0ec716f61b144aa50e",
"capturas/vitrine-financas-janela-escuro.png": "48dabd4a766e590334ea24a1cd0f17c2",
"capturas/vitrine-financas-janela-escuro.webp": "5d2804a20efafae4673af0af2ad05ffd",
"capturas/vitrine-home-celular-claro.png": "05b04a7424986c6075edbf2bfec61cfb",
"capturas/vitrine-home-celular-claro.webp": "65b7dbbd84cac63b6adce8ecfe352490",
"capturas/vitrine-home-celular-escuro.png": "e47382380722f5651a9c4ae53b72d02c",
"capturas/vitrine-home-celular-escuro.webp": "4c7a0f4cd95c965c67f969693d136af3",
"capturas/vitrine-home-corporativo-celular-claro.png": "c30076a901c8dfa7c406d69b33c6b686",
"capturas/vitrine-home-corporativo-celular-claro.webp": "be8ec35681a1062d0007dde6bfc49b95",
"capturas/vitrine-home-corporativo-celular-escuro.png": "25a8a758ea988381162bc8cd989cc037",
"capturas/vitrine-home-corporativo-celular-escuro.webp": "03af0ba3b54f60842b88ea5efa845e2a",
"capturas/vitrine-home-corporativo-janela-claro.png": "eef4556c494a7b22c78b011aca0f1c67",
"capturas/vitrine-home-corporativo-janela-claro.webp": "8b4afd83d0b87e2dacb7a9ba03fbc37f",
"capturas/vitrine-home-corporativo-janela-escuro.png": "1430a4d8583a7ca646190057e0d9e38e",
"capturas/vitrine-home-corporativo-janela-escuro.webp": "79213a564d03578413d5a364c3163b38",
"capturas/vitrine-home-janela-claro.png": "3251f395c7cd2d5097e086159f1846db",
"capturas/vitrine-home-janela-claro.webp": "4ca1907ce6efeeca3a3c3e87eb5d5105",
"capturas/vitrine-home-janela-escuro.png": "7663c081df91cf6409d957154097b18a",
"capturas/vitrine-home-janela-escuro.webp": "2ab61a78b3fe5637f771ca09c411ef75",
"capturas/vitrine-kanban-celular-claro.png": "26d2f0cdbe21eb843c53aabb89413dcb",
"capturas/vitrine-kanban-celular-claro.webp": "58a9172e7dff53ad67d004bab81f195c",
"capturas/vitrine-kanban-celular-escuro.png": "d363fd5cfcd719fcb19517fd8509ff99",
"capturas/vitrine-kanban-celular-escuro.webp": "b52339d5dcc8f1ac7f08387c8e3d169d",
"capturas/vitrine-kanban-janela-claro.png": "0264770d4ff966068806a5bfc5740965",
"capturas/vitrine-kanban-janela-claro.webp": "5c9714a525fff4448532877a097a4a80",
"capturas/vitrine-kanban-janela-escuro.png": "889a865bd1fab80bad28c8b9d5777ec8",
"capturas/vitrine-kanban-janela-escuro.webp": "9e637c4de2b11dfc2b157ea0128886b4",
"capturas/vitrine-livre-celular-claro.png": "d9368bb9f7bbf7945cfc8985e1ab4c16",
"capturas/vitrine-livre-celular-claro.webp": "f83a208e65d1a3ca526bbb3dd61fb6c1",
"capturas/vitrine-livre-celular-escuro.png": "b1771f3142c9240edc094c26a3e8cc1f",
"capturas/vitrine-livre-celular-escuro.webp": "1b904d6875d239d3a748c5025b0fea6f",
"capturas/vitrine-livre-janela-claro.png": "ccc1b7bebb76b317c45bd43e52096275",
"capturas/vitrine-livre-janela-claro.webp": "49584a92e44bbdee627fcf2b1fec323c",
"capturas/vitrine-livre-janela-escuro.png": "660611f5b093ab9ed461f4d2ae1cbe59",
"capturas/vitrine-livre-janela-escuro.webp": "62c86c53fa3d27ba8ccb0b6a098e5499",
"capturas/vitrine-metas-celular-claro.png": "ad8e1a8a9d5b2c051fddc485063842ef",
"capturas/vitrine-metas-celular-claro.webp": "a28640170cfba21bb102162f89c7c874",
"capturas/vitrine-metas-celular-escuro.png": "83b2ff8ba7d95fa7503f7660565f1d17",
"capturas/vitrine-metas-celular-escuro.webp": "6779bbdfa975f5bcce1ab7119185da02",
"capturas/vitrine-metas-janela-claro.png": "0edda2869ee4c4b6982e7f2ede57023d",
"capturas/vitrine-metas-janela-claro.webp": "e829f317ea2a4360ea91a0e1cb434056",
"capturas/vitrine-metas-janela-escuro.png": "7a2d79dff3da256b29eef2bf78bcc9f8",
"capturas/vitrine-metas-janela-escuro.webp": "cffa16dadce27d37fff4a5e4bbbd7337",
"capturas/vitrine-notas-celular-claro.png": "c67da21ea3f74b30e70618d47f5bb851",
"capturas/vitrine-notas-celular-claro.webp": "a691cbfa6fdeb50e35a02ee7f6c91838",
"capturas/vitrine-notas-celular-escuro.png": "e2483d0e1f8954aa98a62ac85878667d",
"capturas/vitrine-notas-celular-escuro.webp": "ec6ebdc8bd873785ba8a609df6ba6943",
"capturas/vitrine-notas-janela-claro.png": "4ff9fbeb33fa9caeb04bc07f74366d49",
"capturas/vitrine-notas-janela-claro.webp": "96c81c148713d17f42224e4386011f5e",
"capturas/vitrine-notas-janela-escuro.png": "87dbf977545d967fadb6e850688416ed",
"capturas/vitrine-notas-janela-escuro.webp": "63ae6c24ef0c4f5c5236e62720ea0d01",
"capturas/vitrine-pedidos-celular-claro.png": "f5ebf3ff43279a5b876b192c41fc7521",
"capturas/vitrine-pedidos-celular-claro.webp": "1fc2237689a735003f1fea89823ba8bb",
"capturas/vitrine-pedidos-celular-escuro.png": "d7900f995c15c69b078628fa37b0321d",
"capturas/vitrine-pedidos-celular-escuro.webp": "10f32cd0bea69974be0306072f0a5b16",
"capturas/vitrine-pedidos-janela-claro.png": "0e80b84541b9e6378eb0f59d82a5276a",
"capturas/vitrine-pedidos-janela-claro.webp": "fb7d6c6bd9d7c6cca4bfefd8ba3f8d35",
"capturas/vitrine-pedidos-janela-escuro.png": "379cc0f3b262b80901d25014c3b3e60a",
"capturas/vitrine-pedidos-janela-escuro.webp": "2fb6ab43cac6b2ac93ff4f3ec9dd11ab",
"capturas/vitrine-pessoal-agenda-celular-claro.png": "be4507b97c27141086397d16f59ba723",
"capturas/vitrine-pessoal-agenda-celular-claro.webp": "17e7bead891b35b096441d2bcd23752c",
"capturas/vitrine-pessoal-agenda-celular-escuro.png": "81184f95b5843fcf755f049226e55b3a",
"capturas/vitrine-pessoal-agenda-celular-escuro.webp": "f385eb8c23058ac90f646131a1a2ddce",
"capturas/vitrine-pessoal-agenda-janela-claro.png": "f8c813704a90b4f0acf28af8bef84e5a",
"capturas/vitrine-pessoal-agenda-janela-claro.webp": "e16f6dfd915e8d1d8168ced6ea1218ac",
"capturas/vitrine-pessoal-agenda-janela-escuro.png": "fa17fa3adb5e0cb9fd0d6640f9af11d1",
"capturas/vitrine-pessoal-agenda-janela-escuro.webp": "9745193bc2c4c27fe72c8d50477135ba",
"capturas/vitrine-pessoal-financas-celular-claro.png": "a99867cd3c996433e0f1efcdf6099b2c",
"capturas/vitrine-pessoal-financas-celular-claro.webp": "b2e1352e5341285fdb09f204b11736fe",
"capturas/vitrine-pessoal-financas-celular-escuro.png": "057cb2d23be6ebceb38fd097bdf15090",
"capturas/vitrine-pessoal-financas-celular-escuro.webp": "213f4948919f0a6fb51383fdf8c5fb51",
"capturas/vitrine-pessoal-financas-janela-claro.png": "8a507bae924f533133fa5815ef89cb33",
"capturas/vitrine-pessoal-financas-janela-claro.webp": "08ca63be11958cfb66ed02a066f0f09c",
"capturas/vitrine-pessoal-financas-janela-escuro.png": "b4a7ff6630622735872ad6ed4c763171",
"capturas/vitrine-pessoal-financas-janela-escuro.webp": "9daf0bcb31e6ae10e9302e8150fbe0f4",
"capturas/vitrine-pessoal-kanban-celular-claro.png": "e980892c57549fad1b251270e00a833d",
"capturas/vitrine-pessoal-kanban-celular-claro.webp": "25f3f3416b8bf7c6a833bd2573b76fd1",
"capturas/vitrine-pessoal-kanban-celular-escuro.png": "44ec377414f9764a4a052fe5a39e7151",
"capturas/vitrine-pessoal-kanban-celular-escuro.webp": "c9280c7df88443dd7bbbdbd6b08874e4",
"capturas/vitrine-pessoal-kanban-janela-claro.png": "313f5956f851889e39ee802184f77f50",
"capturas/vitrine-pessoal-kanban-janela-claro.webp": "7fcf3feebfd915996dddbf8f61ab3df7",
"capturas/vitrine-pessoal-kanban-janela-escuro.png": "968ddf6a97c39aaa9e9815ffe0bfd5a7",
"capturas/vitrine-pessoal-kanban-janela-escuro.webp": "b3ac0205adee7a04a36c662da9cd34fc",
"capturas/vitrine-pessoal-livre-celular-claro.png": "561afea42ff4235ca4f633e4f4243ade",
"capturas/vitrine-pessoal-livre-celular-claro.webp": "1c00360a79fb8e9b3b933115008778f3",
"capturas/vitrine-pessoal-livre-celular-escuro.png": "15e6cbf84698f70cc866f4da2fb0db56",
"capturas/vitrine-pessoal-livre-celular-escuro.webp": "ebb164b820800f3376c9ab5b46644994",
"capturas/vitrine-pessoal-livre-janela-claro.png": "3e9842e95aff1df78bacc1e4734c68d3",
"capturas/vitrine-pessoal-livre-janela-claro.webp": "054b523eceece30c7fcd17c6f745a464",
"capturas/vitrine-pessoal-livre-janela-escuro.png": "27c86dfab8fc3b3e5b80af816ff9bd97",
"capturas/vitrine-pessoal-livre-janela-escuro.webp": "332d7baabf3396341319f5223ba827e4",
"capturas/vitrine-pessoal-metas-celular-claro.png": "f4dadef23fcecf0a8ee58aaa1a65060a",
"capturas/vitrine-pessoal-metas-celular-claro.webp": "5ca1df82c947f9298e3f1376634998b4",
"capturas/vitrine-pessoal-metas-celular-escuro.png": "7d44ff6c01f7eba0e3e20f84547011b2",
"capturas/vitrine-pessoal-metas-celular-escuro.webp": "2e44d13664e56a53eb178d71cd5bd5e7",
"capturas/vitrine-pessoal-metas-janela-claro.png": "7ff59a30155df9f1d7a33d2990d6a997",
"capturas/vitrine-pessoal-metas-janela-claro.webp": "97c74a31c24cba26389320a791d0b0f1",
"capturas/vitrine-pessoal-metas-janela-escuro.png": "50a1299165d3eeeec7a0faa0e41fb6ef",
"capturas/vitrine-pessoal-metas-janela-escuro.webp": "d081f81f6fb6b7d536ea50f1d0ccac18",
"capturas/vitrine-pessoal-notas-celular-claro.png": "b2040dc2193171eef38653583f5cdae4",
"capturas/vitrine-pessoal-notas-celular-claro.webp": "ab9da3fcaf0fd2da23cb61b3cac68042",
"capturas/vitrine-pessoal-notas-celular-escuro.png": "2008ea52cbfd06c8c7fa5ae54cea45ef",
"capturas/vitrine-pessoal-notas-celular-escuro.webp": "df1785735a565b4ec49927c0fb96d1e4",
"capturas/vitrine-pessoal-notas-janela-claro.png": "b462b650a3d115d70eb9791c428bb191",
"capturas/vitrine-pessoal-notas-janela-claro.webp": "dd25127e91030d0ebed2ae8f9389a887",
"capturas/vitrine-pessoal-notas-janela-escuro.png": "b45d69c483c4a974f8973669b14e25f6",
"capturas/vitrine-pessoal-notas-janela-escuro.webp": "0ac8359aa98eb3ac2e1eb61d824bdf6b",
"capturas/vitrine-pessoal-profissional-celular-claro.png": "e6fe9e4b989442b42780a47d60d9a1ef",
"capturas/vitrine-pessoal-profissional-celular-claro.webp": "aa42c81e9cf7ab9ecad93f912ed0af8e",
"capturas/vitrine-pessoal-profissional-celular-escuro.png": "430d849ea9ff99ace5f68534c6c89754",
"capturas/vitrine-pessoal-profissional-celular-escuro.webp": "32f57373ae2649e8775d7e548ab96def",
"capturas/vitrine-pessoal-profissional-janela-claro.png": "9d6d17a82a42eff0173cd357167c0c1e",
"capturas/vitrine-pessoal-profissional-janela-claro.webp": "128a07ce8ee3848d10d2a078e5eb59c9",
"capturas/vitrine-pessoal-profissional-janela-escuro.png": "9892f6d88a62126d06322e94914a0d8b",
"capturas/vitrine-pessoal-profissional-janela-escuro.webp": "e8de241f76c9f86da6c3a52dff1f0f31",
"capturas/vitrine-pessoal-projetos-celular-claro.png": "547a8cda1782b17ffba2ad7d7b7abc01",
"capturas/vitrine-pessoal-projetos-celular-claro.webp": "72f4a5d45f826ac3b1fcb7cf7eeb9806",
"capturas/vitrine-pessoal-projetos-celular-escuro.png": "8ba3185591f4377157b4aa9af34b49ac",
"capturas/vitrine-pessoal-projetos-celular-escuro.webp": "3a82acc6617296d6c06ba22963b6f3df",
"capturas/vitrine-pessoal-projetos-janela-claro.png": "8c10a390220c68039b461c22127560b8",
"capturas/vitrine-pessoal-projetos-janela-claro.webp": "391f550ad0ad81890cbcb38feb6e9a97",
"capturas/vitrine-pessoal-projetos-janela-escuro.png": "b792e8d175a70ea1fafb98ce9c3ec93e",
"capturas/vitrine-pessoal-projetos-janela-escuro.webp": "571e345a2940b4297200b17aa02792ec",
"capturas/vitrine-pessoal-tarefas-celular-claro.png": "018d9d79ebc9b07c4072feebab3aaee8",
"capturas/vitrine-pessoal-tarefas-celular-claro.webp": "14f69cc80b2a3b4432504e7b6128bbfd",
"capturas/vitrine-pessoal-tarefas-celular-escuro.png": "0e1ec5d77e453839fae95f1e0bb58f36",
"capturas/vitrine-pessoal-tarefas-celular-escuro.webp": "3eaf874d32958ad8a2908033df1331c8",
"capturas/vitrine-pessoal-tarefas-janela-claro.png": "11dc7520b701bf1ba619b4ebfcfa0bc4",
"capturas/vitrine-pessoal-tarefas-janela-claro.webp": "09679fc7c3407862d8114a2f675e0cd9",
"capturas/vitrine-pessoal-tarefas-janela-escuro.png": "05308a72ee6cc64fca3e5f115bd69192",
"capturas/vitrine-pessoal-tarefas-janela-escuro.webp": "a649c078231f76ab9900fb325930cd3b",
"capturas/vitrine-pessoas-celular-claro.png": "419112f2a20171a905a6ba319fbab74d",
"capturas/vitrine-pessoas-celular-claro.webp": "8e769b0db0309cd461730da07c710189",
"capturas/vitrine-pessoas-celular-escuro.png": "bf58af0fef0bb1120ad46ecbad311357",
"capturas/vitrine-pessoas-celular-escuro.webp": "c6348efa1c378413ce38cb4a2ff5f81f",
"capturas/vitrine-pessoas-janela-claro.png": "b0afe90d46502b7d7484bd0cc8b20bac",
"capturas/vitrine-pessoas-janela-claro.webp": "6f2d1c36755479651c7d4e43a8e11a76",
"capturas/vitrine-pessoas-janela-escuro.png": "ae42da645da35b478bc636d7f0ffa2f3",
"capturas/vitrine-pessoas-janela-escuro.webp": "2da2566a8b6a31c933e7c24aed649247",
"capturas/vitrine-profissional-celular-claro.png": "8f9df0ecfde61888974019508b70f8b7",
"capturas/vitrine-profissional-celular-claro.webp": "cb43916401bde0e0e5b2867d8ab44d3b",
"capturas/vitrine-profissional-celular-escuro.png": "eddf35a9fd8e776a0f0175bd1deb6a24",
"capturas/vitrine-profissional-celular-escuro.webp": "727e3244d9c09d3f92f278ef74aff253",
"capturas/vitrine-profissional-janela-claro.png": "ff8a8ccbae9dbbad0337f1408aa4309e",
"capturas/vitrine-profissional-janela-claro.webp": "17f44b4f70e08d1792015c8c48c62e24",
"capturas/vitrine-profissional-janela-escuro.png": "f3c30ff4f0ed588734521a96b15b740d",
"capturas/vitrine-profissional-janela-escuro.webp": "6822258c97c692b517dd5aea1da99135",
"capturas/vitrine-projetos-celular-claro.png": "119d8a3c97e578259d5817da4b0609db",
"capturas/vitrine-projetos-celular-claro.webp": "562bbe922ce42f12e8ae7fbbfdea3818",
"capturas/vitrine-projetos-celular-escuro.png": "68a80ac49d012efe42ad8f6235bcb12c",
"capturas/vitrine-projetos-celular-escuro.webp": "4a76c2ff087fbbdd989a938b08bbe2a1",
"capturas/vitrine-projetos-janela-claro.png": "ecbfc6a512dc4facdd099bc2bc15dc5b",
"capturas/vitrine-projetos-janela-claro.webp": "6c05d7ff5b293f59e6cf067de21b73cb",
"capturas/vitrine-projetos-janela-escuro.png": "7c49af68840c27c5de5529327b1ee738",
"capturas/vitrine-projetos-janela-escuro.webp": "37e6442517722466f60a8e0890a52022",
"capturas/vitrine-tarefas-celular-claro.png": "b5845de13fafeba6023b039f3bcb5210",
"capturas/vitrine-tarefas-celular-claro.webp": "519a67c167e869b067db903eaa770287",
"capturas/vitrine-tarefas-celular-escuro.png": "1cc93137000ba0e5942c4fe21795c838",
"capturas/vitrine-tarefas-celular-escuro.webp": "500bd197dd8ede6e3f01ea830ab30bf5",
"capturas/vitrine-tarefas-janela-claro.png": "75a93a733cf366e8cb744a2bdfcd4ec0",
"capturas/vitrine-tarefas-janela-claro.webp": "e5657e18f8718ed931291912d10f5997",
"capturas/vitrine-tarefas-janela-escuro.png": "81ec30d01ddfa51a740bc29f10ac346f",
"capturas/vitrine-tarefas-janela-escuro.webp": "882f5bdd576a5478cc84814f3db9e5c6",
"documentos.css": "3fdcf8f3957a7eb96d147af42e9b521f",
"drift_worker.dart.js": "3c29e5eab0ee50b4d5f64f569a027535",
"excluir-conta.html": "39e8910ff83d659cd8b41eabd4bb98c3",
"favicon.ico": "121284774efb56e63c397d0146468eee",
"favicon.png": "757cef3f7e6ac7d658dca3845dede7a8",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "3ed31cad3e257dd08affeed38600f89a",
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
"index.html": "9d56cc92437e7615bf255e8e9ac4903a",
"/": "9d56cc92437e7615bf255e8e9ac4903a",
"main.dart.js": "49effe66069baa329249c2794eecddd1",
"manifest.json": "1bd8a2096c709610452fb785bd0492f2",
"novidades.json": "c9c9f45ce946aef98789753b1337ca6c",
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
"version.json": "226bb475f9599e311d576909c8324f4c"};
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
