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
"capturas/a-home-na-janela.png": "0cc04d4c70c2c6dd7e2aa9def4c4e9a1",
"capturas/a-home-no-celular.png": "afbf077a865b0d2554e284fb77dc7c34",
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
"capturas/vitrine-agenda-janela-claro.png": "db3e834261d3bf7e7dd8a37cac55008f",
"capturas/vitrine-agenda-janela-claro.webp": "08aa60deef8a4f24ffafe9649d50bf0a",
"capturas/vitrine-agenda-janela-escuro.png": "439929583d31fa81b853b6b8edcf9e59",
"capturas/vitrine-agenda-janela-escuro.webp": "88ef9275a6b03b35fd3a69f574bd2c5b",
"capturas/vitrine-arquivos-celular-claro.png": "5dce89b18fc3753eabec7f04c86ba42c",
"capturas/vitrine-arquivos-celular-claro.webp": "05b56377f79296c4c1f2b1a172c47d9c",
"capturas/vitrine-arquivos-celular-escuro.png": "9133377aadf742198afb54bac5d75b1e",
"capturas/vitrine-arquivos-celular-escuro.webp": "159b75572933908e96dfd4160eea728b",
"capturas/vitrine-arquivos-janela-claro.png": "cae6459fe62092438a1bc2d7b8eae80a",
"capturas/vitrine-arquivos-janela-claro.webp": "1d244a167d689d16a3d4cf34cd9b9919",
"capturas/vitrine-arquivos-janela-escuro.png": "758f1828db90cac378026bf3e623f178",
"capturas/vitrine-arquivos-janela-escuro.webp": "3ce803019073f68e20c2500de4c123a9",
"capturas/vitrine-chat-celular-claro.png": "c15a75c143e3022c84fbabd4caa225ed",
"capturas/vitrine-chat-celular-claro.webp": "c8c75a0ba2aedaf72773882be96431ae",
"capturas/vitrine-chat-celular-escuro.png": "a93f7e5a3fc384a095e569a7a4cdca60",
"capturas/vitrine-chat-celular-escuro.webp": "d03dce387492a80e4ffbb294b47f0ee4",
"capturas/vitrine-chat-janela-claro.png": "f9cd907b472adbe35c146fc9a9c866f4",
"capturas/vitrine-chat-janela-claro.webp": "69206b756d43aeef9baca4ef891771e4",
"capturas/vitrine-chat-janela-escuro.png": "ab72d55a417ad8eab5202399d8cca0ae",
"capturas/vitrine-chat-janela-escuro.webp": "acbd7f807a0ce9c190b3318096421bae",
"capturas/vitrine-clientes-celular-claro.png": "fdd2dd7594f99abee3e09a47743f8145",
"capturas/vitrine-clientes-celular-claro.webp": "a830d351350a6a5f880acf7dbee5c6d2",
"capturas/vitrine-clientes-celular-escuro.png": "aeb6adb958ecc43cbd79262c2a7450ce",
"capturas/vitrine-clientes-celular-escuro.webp": "0257b52662392fdde430cd12a0a90f35",
"capturas/vitrine-clientes-janela-claro.png": "7f7ab651f9ae19d0eeb1ec1fb209fe09",
"capturas/vitrine-clientes-janela-claro.webp": "5226eca39f83d69b345ee1e87f822ffa",
"capturas/vitrine-clientes-janela-escuro.png": "89f6c691ae6a748b8b779810a26e7313",
"capturas/vitrine-clientes-janela-escuro.webp": "b163119cc686ff4d1a595599b31afbc8",
"capturas/vitrine-compras-celular-claro.png": "5ed26a9b67adc9ee379684c26bf61bec",
"capturas/vitrine-compras-celular-claro.webp": "292e9220398384e67e00698212280135",
"capturas/vitrine-compras-celular-escuro.png": "f997e62df082b7fc0978c7ed02adc07c",
"capturas/vitrine-compras-celular-escuro.webp": "93309f2a4d5a229b73b7737899316f36",
"capturas/vitrine-compras-janela-claro.png": "1dc3adbae57a519cad4a87dde37ad423",
"capturas/vitrine-compras-janela-claro.webp": "2d9d608f6302563e96276af71b6f482c",
"capturas/vitrine-compras-janela-escuro.png": "6e7735e911fd3fb381a75409e2182fc6",
"capturas/vitrine-compras-janela-escuro.webp": "89c3c7394a45fb596092126da3487e6f",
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
"capturas/vitrine-financas-janela-claro.png": "743bdd7340a0eea0fe422f74002a175c",
"capturas/vitrine-financas-janela-claro.webp": "350cb049e7a5ff72bf2739a3e4d3ac9e",
"capturas/vitrine-financas-janela-escuro.png": "a2aa8e6fa4bc0a113dfefd7911979d06",
"capturas/vitrine-financas-janela-escuro.webp": "763e56fe1eb13ad5b4bc2b82479cd99b",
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
"capturas/vitrine-home-janela-claro.png": "1458a8f079e9784bbde30f77f71ac338",
"capturas/vitrine-home-janela-claro.webp": "8a9257dc2b0705fb3d2088a75e402b98",
"capturas/vitrine-home-janela-escuro.png": "87d6fb39016d649a68cb904ca3c879eb",
"capturas/vitrine-home-janela-escuro.webp": "0429cd264c87c598eac68f4c589d7e58",
"capturas/vitrine-kanban-celular-claro.png": "26d2f0cdbe21eb843c53aabb89413dcb",
"capturas/vitrine-kanban-celular-claro.webp": "58a9172e7dff53ad67d004bab81f195c",
"capturas/vitrine-kanban-celular-escuro.png": "d363fd5cfcd719fcb19517fd8509ff99",
"capturas/vitrine-kanban-celular-escuro.webp": "b52339d5dcc8f1ac7f08387c8e3d169d",
"capturas/vitrine-kanban-janela-claro.png": "27a0a2507ec878e59046144c1756b7bb",
"capturas/vitrine-kanban-janela-claro.webp": "332f70e194bc45f25070c4b7c8e7bfaf",
"capturas/vitrine-kanban-janela-escuro.png": "68018e48b1641cd275917ac076869130",
"capturas/vitrine-kanban-janela-escuro.webp": "a9ad0ab60c27e5a723f78225ac2eb583",
"capturas/vitrine-livre-celular-claro.png": "97c7e56536c140529842f3ec5dc82c90",
"capturas/vitrine-livre-celular-claro.webp": "f7edb3bc78728d7e04b2eaac03c2e05d",
"capturas/vitrine-livre-celular-escuro.png": "4dcb60d92f60ccd4897defa1ff393372",
"capturas/vitrine-livre-celular-escuro.webp": "bc44f1d579d52c707b464e264e48fe1d",
"capturas/vitrine-livre-janela-claro.png": "d967ed82ded8129029fb42bc50ef7475",
"capturas/vitrine-livre-janela-claro.webp": "8cccdba0e68e8ff9536ab4372106c0f2",
"capturas/vitrine-livre-janela-escuro.png": "cad9e32da3aa1a1aae5e59c89af03462",
"capturas/vitrine-livre-janela-escuro.webp": "99b6f2c699adde7150baa5a0a45ade90",
"capturas/vitrine-metas-celular-claro.png": "ad8e1a8a9d5b2c051fddc485063842ef",
"capturas/vitrine-metas-celular-claro.webp": "a28640170cfba21bb102162f89c7c874",
"capturas/vitrine-metas-celular-escuro.png": "83b2ff8ba7d95fa7503f7660565f1d17",
"capturas/vitrine-metas-celular-escuro.webp": "6779bbdfa975f5bcce1ab7119185da02",
"capturas/vitrine-metas-janela-claro.png": "8ba6b5c43eb6834e710868b476441123",
"capturas/vitrine-metas-janela-claro.webp": "e5d7356bad547a2b5a71fb6b69464b10",
"capturas/vitrine-metas-janela-escuro.png": "aa3fca50f58dfa56bf034d1f46924055",
"capturas/vitrine-metas-janela-escuro.webp": "10c58db91695c83cf97a857b065572ac",
"capturas/vitrine-notas-celular-claro.png": "c67da21ea3f74b30e70618d47f5bb851",
"capturas/vitrine-notas-celular-claro.webp": "a691cbfa6fdeb50e35a02ee7f6c91838",
"capturas/vitrine-notas-celular-escuro.png": "e2483d0e1f8954aa98a62ac85878667d",
"capturas/vitrine-notas-celular-escuro.webp": "ec6ebdc8bd873785ba8a609df6ba6943",
"capturas/vitrine-notas-janela-claro.png": "50b6b6c6ae23936f6174d0321c090788",
"capturas/vitrine-notas-janela-claro.webp": "4c23c9139f47549a8a4cd3ca2e0c663b",
"capturas/vitrine-notas-janela-escuro.png": "df272900c31a38f179d696abc869cf5b",
"capturas/vitrine-notas-janela-escuro.webp": "beda70f54480bc568e6ca4b40986331a",
"capturas/vitrine-pedidos-celular-claro.png": "f5ebf3ff43279a5b876b192c41fc7521",
"capturas/vitrine-pedidos-celular-claro.webp": "1fc2237689a735003f1fea89823ba8bb",
"capturas/vitrine-pedidos-celular-escuro.png": "d7900f995c15c69b078628fa37b0321d",
"capturas/vitrine-pedidos-celular-escuro.webp": "10f32cd0bea69974be0306072f0a5b16",
"capturas/vitrine-pedidos-janela-claro.png": "a291418cce498e33283d345147df4e07",
"capturas/vitrine-pedidos-janela-claro.webp": "13264fa460ae5f0c8b80adcda9c69d46",
"capturas/vitrine-pedidos-janela-escuro.png": "d65be07a83777ad687d582ca06aeb5de",
"capturas/vitrine-pedidos-janela-escuro.webp": "1c887c1ca9f9c0c23f21cdedfbb0945b",
"capturas/vitrine-pessoal-agenda-celular-claro.png": "3c703b9c2d4f4fb903f3624ab7885572",
"capturas/vitrine-pessoal-agenda-celular-claro.webp": "b1b196f3604ea767d6010db0aa5e467c",
"capturas/vitrine-pessoal-agenda-celular-escuro.png": "d7bc55ababc402a542f9757b0d44b9b5",
"capturas/vitrine-pessoal-agenda-celular-escuro.webp": "ee788f77e7bef3bb19830b1203f9e707",
"capturas/vitrine-pessoal-agenda-janela-claro.png": "df60e2249c7de83a4bad17861ba8d287",
"capturas/vitrine-pessoal-agenda-janela-claro.webp": "8f2e4c414046d4beff53aac9bfdff6ee",
"capturas/vitrine-pessoal-agenda-janela-escuro.png": "43123dcd4bfad79ee3330fff4d6f73ea",
"capturas/vitrine-pessoal-agenda-janela-escuro.webp": "c30e8dbbc9a7935159bd4fd13734e013",
"capturas/vitrine-pessoal-financas-celular-claro.png": "a99867cd3c996433e0f1efcdf6099b2c",
"capturas/vitrine-pessoal-financas-celular-claro.webp": "b2e1352e5341285fdb09f204b11736fe",
"capturas/vitrine-pessoal-financas-celular-escuro.png": "057cb2d23be6ebceb38fd097bdf15090",
"capturas/vitrine-pessoal-financas-celular-escuro.webp": "213f4948919f0a6fb51383fdf8c5fb51",
"capturas/vitrine-pessoal-financas-janela-claro.png": "70046d1c96f1e23d9724837005a4ced6",
"capturas/vitrine-pessoal-financas-janela-claro.webp": "c28335b102a8126afb5d2a7838a8917b",
"capturas/vitrine-pessoal-financas-janela-escuro.png": "396fa0d140d2f8828c753055e4f858e6",
"capturas/vitrine-pessoal-financas-janela-escuro.webp": "9a72c60b55d6d2b4fb0102a6486f5ef4",
"capturas/vitrine-pessoal-kanban-celular-claro.png": "e980892c57549fad1b251270e00a833d",
"capturas/vitrine-pessoal-kanban-celular-claro.webp": "25f3f3416b8bf7c6a833bd2573b76fd1",
"capturas/vitrine-pessoal-kanban-celular-escuro.png": "44ec377414f9764a4a052fe5a39e7151",
"capturas/vitrine-pessoal-kanban-celular-escuro.webp": "c9280c7df88443dd7bbbdbd6b08874e4",
"capturas/vitrine-pessoal-kanban-janela-claro.png": "583f6595f469a996ccce2907273dd464",
"capturas/vitrine-pessoal-kanban-janela-claro.webp": "50ba85d4e44a744bc5c1a0db8f66cde4",
"capturas/vitrine-pessoal-kanban-janela-escuro.png": "0e093bc48a7bdf3a8aacaa08ed896975",
"capturas/vitrine-pessoal-kanban-janela-escuro.webp": "9ba99cbf1bb05dc9a11215ddaf4263d2",
"capturas/vitrine-pessoal-livre-celular-claro.png": "3019c56ac87bce5ced1a28d9edee8606",
"capturas/vitrine-pessoal-livre-celular-claro.webp": "b709dec1542247e857792f669056b3f7",
"capturas/vitrine-pessoal-livre-celular-escuro.png": "54c2ffe065f5c2fccb8b3d5ea816b136",
"capturas/vitrine-pessoal-livre-celular-escuro.webp": "b78ca6d031afc53d7b8ae1ea0e184374",
"capturas/vitrine-pessoal-livre-janela-claro.png": "435bb475e79da49014815f89fe8930e4",
"capturas/vitrine-pessoal-livre-janela-claro.webp": "7c3416186fe82f2bfbbebff907575e9e",
"capturas/vitrine-pessoal-livre-janela-escuro.png": "41209d0ba96df4ae5c87c3f91730bdcd",
"capturas/vitrine-pessoal-livre-janela-escuro.webp": "067293c01dc2b8594c5859c77e26865d",
"capturas/vitrine-pessoal-metas-celular-claro.png": "4ec900c1b90989a2c78139e982db971d",
"capturas/vitrine-pessoal-metas-celular-claro.webp": "d4e23403f4900f73bd64703e2d4bb9e3",
"capturas/vitrine-pessoal-metas-celular-escuro.png": "a97c8aa26ca6ca27b03c1d794abb3a01",
"capturas/vitrine-pessoal-metas-celular-escuro.webp": "695a0c2479c9e54bdfd9de80e4e8af65",
"capturas/vitrine-pessoal-metas-janela-claro.png": "4191eac6166e40d1f8d2a5aff470b1d3",
"capturas/vitrine-pessoal-metas-janela-claro.webp": "39dd5d4d215d3380448e73fd5e0976f7",
"capturas/vitrine-pessoal-metas-janela-escuro.png": "5e7fbcb4f95509995f0189aa993f7684",
"capturas/vitrine-pessoal-metas-janela-escuro.webp": "fec1c94b4438780f93753725513fdd1e",
"capturas/vitrine-pessoal-notas-celular-claro.png": "b2040dc2193171eef38653583f5cdae4",
"capturas/vitrine-pessoal-notas-celular-claro.webp": "ab9da3fcaf0fd2da23cb61b3cac68042",
"capturas/vitrine-pessoal-notas-celular-escuro.png": "2008ea52cbfd06c8c7fa5ae54cea45ef",
"capturas/vitrine-pessoal-notas-celular-escuro.webp": "df1785735a565b4ec49927c0fb96d1e4",
"capturas/vitrine-pessoal-notas-janela-claro.png": "dc24e1ad76721fe304b4ee35cf17d2e8",
"capturas/vitrine-pessoal-notas-janela-claro.webp": "42b3d07d7fc69a9f55d9050677f526b3",
"capturas/vitrine-pessoal-notas-janela-escuro.png": "445331409ffb57f3a29240e7d83635b0",
"capturas/vitrine-pessoal-notas-janela-escuro.webp": "e3b75a96d54c3f9da0d5553cf4330306",
"capturas/vitrine-pessoal-profissional-celular-claro.png": "a5e54a97bcdc72c890c546f877bbd2ae",
"capturas/vitrine-pessoal-profissional-celular-claro.webp": "35beb8aacfdbdcc30cbeb87bd1bdd196",
"capturas/vitrine-pessoal-profissional-celular-escuro.png": "addbfb4e2ef1ac15a0e53c472ba29be3",
"capturas/vitrine-pessoal-profissional-celular-escuro.webp": "47fd532cfee52b49210eae3df4c5e0ac",
"capturas/vitrine-pessoal-profissional-janela-claro.png": "318d39e84a5168d2a4295793fd8a5cbc",
"capturas/vitrine-pessoal-profissional-janela-claro.webp": "5e004f876a060be300fade745f2a0788",
"capturas/vitrine-pessoal-profissional-janela-escuro.png": "1b5e49faa27631e43664bdd97bb5d981",
"capturas/vitrine-pessoal-profissional-janela-escuro.webp": "6895bf21f76b377bd517ec5498c3a04a",
"capturas/vitrine-pessoal-projetos-celular-claro.png": "fe3a52795eb1657dc956f02e35a39ae3",
"capturas/vitrine-pessoal-projetos-celular-claro.webp": "a2fe5c9f111ab43ce7efc5295ef72c63",
"capturas/vitrine-pessoal-projetos-celular-escuro.png": "3cb8951e351c1da30d9191e08975a26b",
"capturas/vitrine-pessoal-projetos-celular-escuro.webp": "cab3e10fdc5cbdd76eeb7060adace21a",
"capturas/vitrine-pessoal-projetos-janela-claro.png": "0b3837512545e8de4113d7abd3b76fd9",
"capturas/vitrine-pessoal-projetos-janela-claro.webp": "4744a1c6b5299baf70362a599df1bb57",
"capturas/vitrine-pessoal-projetos-janela-escuro.png": "05a768d5aa801e06c50072a8a580182a",
"capturas/vitrine-pessoal-projetos-janela-escuro.webp": "a1c28609773dfeab742a9a467a7af6ea",
"capturas/vitrine-pessoal-tarefas-celular-claro.png": "018d9d79ebc9b07c4072feebab3aaee8",
"capturas/vitrine-pessoal-tarefas-celular-claro.webp": "14f69cc80b2a3b4432504e7b6128bbfd",
"capturas/vitrine-pessoal-tarefas-celular-escuro.png": "0e1ec5d77e453839fae95f1e0bb58f36",
"capturas/vitrine-pessoal-tarefas-celular-escuro.webp": "3eaf874d32958ad8a2908033df1331c8",
"capturas/vitrine-pessoal-tarefas-janela-claro.png": "6eee3cd27c6e54c925bb8cf6f04dcbbe",
"capturas/vitrine-pessoal-tarefas-janela-claro.webp": "dbe52d61cb7752d692d4589b131ba34a",
"capturas/vitrine-pessoal-tarefas-janela-escuro.png": "fac8e5bf0ae3c1e4a3885ccd06115f73",
"capturas/vitrine-pessoal-tarefas-janela-escuro.webp": "fcba72a101c19e1b8d31cc6759f5d675",
"capturas/vitrine-pessoas-celular-claro.png": "419112f2a20171a905a6ba319fbab74d",
"capturas/vitrine-pessoas-celular-claro.webp": "8e769b0db0309cd461730da07c710189",
"capturas/vitrine-pessoas-celular-escuro.png": "bf58af0fef0bb1120ad46ecbad311357",
"capturas/vitrine-pessoas-celular-escuro.webp": "c6348efa1c378413ce38cb4a2ff5f81f",
"capturas/vitrine-pessoas-janela-claro.png": "58032f4e227b660592a05fe117c2d98b",
"capturas/vitrine-pessoas-janela-claro.webp": "dfa8506f138093d10039dbdd143184b5",
"capturas/vitrine-pessoas-janela-escuro.png": "2097900caa18df3377c23b18e9db1f56",
"capturas/vitrine-pessoas-janela-escuro.webp": "32031cd189e50321d143fa0ab5fb71d0",
"capturas/vitrine-profissional-celular-claro.png": "9df6bf823fe2a33bb242965b4ac6c18e",
"capturas/vitrine-profissional-celular-claro.webp": "2da81d7aa90b7f9d8dcfe93f6a5562c6",
"capturas/vitrine-profissional-celular-escuro.png": "f62ed334062ee576bd11f0bd93eaaf4a",
"capturas/vitrine-profissional-celular-escuro.webp": "37361c9249f64d1f097d74375323190f",
"capturas/vitrine-profissional-janela-claro.png": "3dc5ceee2f052fef9ce07fdc85492aa3",
"capturas/vitrine-profissional-janela-claro.webp": "280562b4f2e4e2711ca12f0fd0f1ac0e",
"capturas/vitrine-profissional-janela-escuro.png": "beaf7a0c10a7df07f369f14d3617abf6",
"capturas/vitrine-profissional-janela-escuro.webp": "2af12efae14b587e22f2cde4125f2568",
"capturas/vitrine-projetos-celular-claro.png": "fa7c0266513a7b7853d50ed95a16d509",
"capturas/vitrine-projetos-celular-claro.webp": "2d69b41ea9f152dec8d869e978c37e85",
"capturas/vitrine-projetos-celular-escuro.png": "b1620b6fa4a40181ad7c0ee71b95f89a",
"capturas/vitrine-projetos-celular-escuro.webp": "689de4951b73b137eb1a9054696255e4",
"capturas/vitrine-projetos-janela-claro.png": "42355ad54d4512efbc09d6decfa499f7",
"capturas/vitrine-projetos-janela-claro.webp": "6328cff08fb36873bc6ea561f4035007",
"capturas/vitrine-projetos-janela-escuro.png": "0c2ba0adb9c28b629abba77360bff276",
"capturas/vitrine-projetos-janela-escuro.webp": "7f4ac0c91a26888bf50cec4b5a229c35",
"capturas/vitrine-tarefas-celular-claro.png": "b5845de13fafeba6023b039f3bcb5210",
"capturas/vitrine-tarefas-celular-claro.webp": "519a67c167e869b067db903eaa770287",
"capturas/vitrine-tarefas-celular-escuro.png": "1cc93137000ba0e5942c4fe21795c838",
"capturas/vitrine-tarefas-celular-escuro.webp": "500bd197dd8ede6e3f01ea830ab30bf5",
"capturas/vitrine-tarefas-janela-claro.png": "18b1163a97216ec5ce8c33b08f315817",
"capturas/vitrine-tarefas-janela-claro.webp": "e88307603038a2d21098f811428e3440",
"capturas/vitrine-tarefas-janela-escuro.png": "981a9eaa6bbd958cf22bff77e10d01a7",
"capturas/vitrine-tarefas-janela-escuro.webp": "5456045943363e6f3fc5bd364ed7fb77",
"documentos.css": "3fdcf8f3957a7eb96d147af42e9b521f",
"drift_worker.dart.js": "3c29e5eab0ee50b4d5f64f569a027535",
"excluir-conta.html": "39e8910ff83d659cd8b41eabd4bb98c3",
"favicon.ico": "121284774efb56e63c397d0146468eee",
"favicon.png": "757cef3f7e6ac7d658dca3845dede7a8",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "bf10a455fd62e69fce4d29dba3278245",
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
"main.dart.js": "48228952f2cb3f6e758df7bcc1134fda",
"manifest.json": "1bd8a2096c709610452fb785bd0492f2",
"novidades.json": "bd92e5f8bc70ccf79616613f72730eff",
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
"version.json": "7b23808dba4161643e2e610efe870bb8"};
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
