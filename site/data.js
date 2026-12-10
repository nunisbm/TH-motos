/* Catálogo TH Motos Elétricas — dados tirados do PDF oficial (preços e fichas técnicas). */
window.TH = {
  whatsapp: "554720337872",
  whatsappLabel: "(47) 2033-7872",
  instagram: "thmotoseletricas.itj",
  email: "thmotoseletricas.itj@gmail.com",
  stores: [
    { name: "Loja São Vicente", street: "Rua Cargelino Francelino, 681", area: "São Vicente, Itajaí - SC",
      maps: "https://www.google.com/maps/search/?api=1&query=Rua%20Cargelino%20Francelino%2C%20681%2C%20S%C3%A3o%20Vicente%2C%20Itaja%C3%AD%20-%20SC" },
    { name: "Loja São João", street: "Rua Heitor Liberato, 1810 - Sala 1", area: "São João, Itajaí - SC",
      maps: "https://www.google.com/maps/search/?api=1&query=Rua%20Heitor%20Liberato%2C%201810%2C%20S%C3%A3o%20Jo%C3%A3o%2C%20Itaja%C3%AD%20-%20SC" }
  ],
  categories: [
    { id: "scooters", label: "Scooters", title: "Scooters e motos", blurb: "Conforto, autonomia e estilo para o dia a dia." },
    { id: "triciclos", label: "Triciclos", title: "Triciclos", blurb: "A estabilidade de 3 rodas, para passear ou trabalhar." },
    { id: "bikes", label: "Bikes", title: "Bikes e urbanas", blurb: "Leves e práticas para se mover pela cidade." },
    { id: "mini", label: "Mini motos", title: "Mini motos", blurb: "Diversão elétrica sobre duas rodas." },
    { id: "patinetes", label: "Patinetes", title: "Patinetes", blurb: "Leves, rápidos de carregar e fáceis de levar." }
  ],
  products: [
    {
      id: "sport-x", cat: "scooters", name: "SPORT X", sub: "Tanke", price: 12900, badge: "Top de linha",
      tagline: "Design esportivo, roda aro 12 de liga leve e carga de até 200 kg.",
      stats: [["auto", "até 60 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "200 kg", "carga"]],
      chips: ["Bateria removível", "Marcha ré", "Piloto automático", "Som Bluetooth"],
      specs: [
        ["Desempenho", [["Motor", "Elétrico 1.000 W"], ["Velocidade", "até 32 km/h"], ["Autonomia", "até 60 km"]]],
        ["Bateria", [["Tipo", "Lítio, removível"], ["Tempo de carga", "6 a 8 h"]]],
        ["Freios e rodas", [["Freios", "A disco"], ["Rodas", "Liga leve, aro 12"]]],
        ["Estrutura", [["Carga máxima", "até 200 kg"], ["Iluminação", "LED"]]]
      ],
      items: ["Entrada USB", "Som Bluetooth", "Marcha ré", "Piloto automático", "Compartimento sob o banco", "Grade frontal", "Painel digital", "Design esportivo diferenciado"]
    },
    {
      id: "stake", cat: "scooters", name: "STAKE", price: 10500, badge: "Top custo-benefício",
      tagline: "Aro 12, freio combinado e até 70 km com uma carga.",
      stats: [["auto", "60–70 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "170 kg", "carga"]],
      chips: ["Bateria removível", "Freio combinado", "Marcha ré", "Piloto automático"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (limitada)"], ["Autonomia", "60 a 70 km"], ["Módulo", "15 MOSFET / 45 A"]]],
        ["Bateria", [["Tipo", "Lítio (LMFP), removível"], ["Tensão e capacidade", "60 V 24 Ah (1.440 Wh)"], ["Peso da bateria", "11,5 kg"], ["Carregador", "60 V 4 A bivolt"], ["Tempo de carga", "6 a 8 h"]]],
        ["Freios e suspensão", [["Freio dianteiro", "Disco hidráulico 265 mm, freio combinado"], ["Freio traseiro", "Disco hidráulico 220 mm"], ["Suspensão dianteira", "Hidráulica, bengala 30 mm, 355 mm"], ["Amortecedor traseiro", "Hidráulico, curso 50 mm, 290 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 12\" de alumínio"], ["Pneu", "120/70-12 tubeless"], ["Calibragem", "38 psi"]]],
        ["Estrutura", [["Quadro", "Aço"], ["Carga máxima", "170 kg"]]]
      ],
      items: ["Som Bluetooth", "Piloto automático", "Suporte de celular", "Carregamento USB", "Alarme antifurto", "Painel digital", "Capa de proteção", "Baú traseiro", "Marcha ré", "Buzina"]
    },
    {
      id: "rufus", cat: "scooters", name: "RUFUS", price: 10500,
      tagline: "Estilo custom com pneus largos e até 70 km de autonomia.",
      stats: [["auto", "60–70 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "150 kg", "carga"]],
      chips: ["Pneu largo 225/40", "Bateria removível", "Botão Sport", "Cartão NFC"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (limitada)"], ["Autonomia", "60 a 70 km"], ["Módulo", "12 MOSFET / 45 A"]]],
        ["Bateria", [["Tipo", "Lítio (LFP), removível"], ["Tensão e capacidade", "60 V 23,5 Ah (1.410 Wh)"], ["Peso da bateria", "9,5 kg"], ["Carregador", "60 V 4 A bivolt"], ["Tempo de carga", "6 a 8 h"]]],
        ["Freios e suspensão", [["Freio dianteiro", "Disco hidráulico 170 mm"], ["Freio traseiro", "Disco hidráulico 170 mm"], ["Suspensão dianteira", "Hidráulica, bengala 30 mm, 385 mm"], ["Amortecedor traseiro", "Hidráulico, curso 65 mm, 320 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 10\" de alumínio"], ["Pneu", "225/40-10 tubeless"], ["Calibragem", "36 psi"]]],
        ["Estrutura", [["Quadro", "Aço"], ["Carga máxima", "150 kg"]]]
      ],
      items: ["Som Bluetooth", "Botão Sport", "Suporte de celular", "Carregamento USB", "Alarme antifurto", "Painel digital", "Cartão NFC", "Baú traseiro", "Buzina"]
    },
    {
      id: "skylo", cat: "scooters", name: "SKYLO", price: 10500,
      tagline: "Bateria de 1.680 Wh e carga de até 250 kg.",
      stats: [["auto", "50–60 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "250 kg", "carga"]],
      chips: ["Aro 12 pneu largo", "Freio combinado", "Marcha ré", "Cartão NFC"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (3 níveis)"], ["Autonomia", "50 a 60 km"], ["Módulo", "12 MOSFET / 45 A"]]],
        ["Bateria", [["Tipo", "Lítio (LFP), removível"], ["Tensão e capacidade", "60 V 28 Ah (1.680 Wh)"], ["Peso da bateria", "16 kg"], ["Carregador", "60 V 4 A bivolt"], ["Tempo de carga", "7 a 9 h"]]],
        ["Freios e suspensão", [["Freio dianteiro", "Disco hidráulico 220 mm, freio combinado"], ["Freio traseiro", "Disco hidráulico 200 mm"], ["Suspensão dianteira", "Hidráulica, bengala 27 mm, 390 mm"], ["Amortecedor traseiro", "Hidráulico, curso 50 mm, 270 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 12\" de alumínio"], ["Pneu", "215/40-12 tubeless"], ["Calibragem", "36 psi"]]],
        ["Estrutura", [["Quadro", "Ferro"], ["Carga máxima", "250 kg"]]]
      ],
      items: ["Som Bluetooth", "Suporte de celular", "Carregamento USB", "Painel digital", "Cartão NFC", "Capa protetora", "Marcha ré", "Buzina"]
    },
    {
      id: "haven", cat: "scooters", name: "HAVEN", price: 9500,
      tagline: "Completa: piloto automático, alarme, NFC e baú de série.",
      stats: [["auto", "55–65 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "160 kg", "carga"]],
      chips: ["Freio combinado", "Piloto automático", "Marcha ré", "Cartão NFC"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (3 níveis)"], ["Autonomia", "55 a 65 km"], ["Módulo", "12 MOSFET / 45 A"]]],
        ["Bateria", [["Tipo", "Lítio (LFP), removível"], ["Tensão e capacidade", "60 V 21 Ah (1.260 Wh)"], ["Peso da bateria", "9,5 kg"], ["Carregador", "60 V 4 A bivolt"], ["Tempo de carga", "6 a 8 h"]]],
        ["Freios e suspensão", [["Freio dianteiro", "Disco hidráulico 220 mm, freio combinado"], ["Freio traseiro", "Disco hidráulico 190 mm"], ["Suspensão dianteira", "Hidráulica, bengala 30 mm, 355 mm"], ["Amortecedor traseiro", "Hidráulico, curso 50 mm, 290 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 10\" de alumínio"], ["Pneu", "3.50-10 tubeless"], ["Calibragem", "36 psi"]]],
        ["Estrutura", [["Quadro", "Aço"], ["Carga máxima", "160 kg"]]]
      ],
      items: ["Som Bluetooth", "Piloto automático", "Suporte de celular", "Carregamento USB", "Alarme antifurto", "Painel digital", "Cartão NFC", "Capa protetora", "Baú traseiro", "Marcha ré", "Buzina"]
    },
    {
      id: "pixxel", cat: "scooters", name: "PIXXEL", price: 9500,
      tagline: "Estilo custom, bateria de 1.680 Wh e carga de até 230 kg.",
      stats: [["auto", "50–60 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "230 kg", "carga"]],
      chips: ["Pneu largo 225/40", "Freio combinado", "Marcha ré", "Cartão NFC"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (3 níveis)"], ["Autonomia", "50 a 60 km"], ["Módulo", "12 MOSFET / 40 A"]]],
        ["Bateria", [["Tipo", "Lítio (LFP), removível"], ["Tensão e capacidade", "60 V 28 Ah (1.680 Wh)"], ["Peso da bateria", "15,9 kg"], ["Carregador", "60 V 4 A bivolt"], ["Tempo de carga", "7 a 9 h"]]],
        ["Freios e suspensão", [["Freio dianteiro", "Disco hidráulico 200 mm, freio combinado"], ["Freio traseiro", "Disco hidráulico 200 mm"], ["Suspensão dianteira", "Hidráulica, bengala 27 mm, 380 mm"], ["Amortecedor traseiro", "Hidráulico, curso 50 mm, 270 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 10\" de alumínio"], ["Pneu", "225/40-10 tubeless"], ["Calibragem", "40 psi"]]],
        ["Estrutura", [["Quadro", "Ferro"], ["Carga máxima", "230 kg"]]]
      ],
      items: ["Som Bluetooth", "Carregamento USB", "Piloto automático", "Suporte de celular", "Alarme antifurto", "Painel digital", "Cartão NFC", "Capa de proteção", "Marcha ré", "Buzina"]
    },
    {
      id: "apollo-rs", cat: "scooters", name: "APOLLO RS", price: 9000,
      tagline: "Leva até 200 kg, com freio dianteiro de 265 mm.",
      stats: [["auto", "55–65 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "200 kg", "carga"]],
      chips: ["Freio combinado", "Piloto automático", "Marcha ré", "Baú traseiro"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (3 níveis)"], ["Autonomia", "55 a 65 km"], ["Módulo", "12 MOSFET / 35 A"]]],
        ["Bateria", [["Tipo", "Lítio (LFP), removível"], ["Tensão e capacidade", "60 V 21 Ah (1.260 Wh)"], ["Peso da bateria", "9,8 kg"], ["Carregador", "60 V 4 A bivolt"], ["Tempo de carga", "6 a 8 h"]]],
        ["Freios e suspensão", [["Freio dianteiro", "Disco hidráulico 265 mm, freio combinado"], ["Freio traseiro", "Disco hidráulico 180 mm"], ["Suspensão dianteira", "Hidráulica, bengala 27 mm, 280 mm"], ["Amortecedor traseiro", "Hidráulico, curso 50 mm, 280 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 10\" de alumínio"], ["Pneu", "90/90-10 tubeless"], ["Calibragem", "36 psi"]]],
        ["Estrutura", [["Quadro", "Aço"], ["Carga máxima", "200 kg"]]]
      ],
      items: ["Som Bluetooth", "Piloto automático", "Suporte de celular", "Carregamento USB", "Alarme antifurto", "Painel digital", "Cartão NFC", "Capa de proteção", "Baú traseiro", "Marcha ré", "Buzina"]
    },
    {
      id: "gs", cat: "scooters", name: "GS", price: 8500, badge: "Até 100 km",
      tagline: "Até 100 km com uma carga, com freio ABS e controle de tração.",
      stats: [["auto", "até 100 km", "autonomia"], ["bat", "60 V 30 Ah", "bateria"], ["carga", "200 kg", "carga"], ["freio", "ABS", "freio"]],
      chips: ["Freio ABS", "Controle de tração", "Marcha ré", "Baú traseiro"],
      specs: [
        ["Desempenho", [["Autonomia", "até 100 km"], ["Controle de tração", "TCS"]]],
        ["Bateria", [["Tensão e capacidade", "60 V / 30 Ah"]]],
        ["Freios", [["Freio", "ABS"]]],
        ["Estrutura", [["Carga máxima", "até 200 kg"], ["Carcaça", "Reforçada"], ["Estrutura", "Reforçada"], ["Iluminação", "LED lateral"]]]
      ],
      items: ["Baú traseiro", "Marcha ré", "Controle de tração (TCS)", "Freio ABS", "Iluminação de LED lateral"]
    },
    {
      id: "frogg", cat: "scooters", name: "FROGG", price: 8000,
      tagline: "Bateria de grafeno e até 65 km de autonomia.",
      stats: [["auto", "55–65 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "150 kg", "carga"]],
      chips: ["Bateria de grafeno", "Piloto automático", "Cartão NFC", "Baú traseiro"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (3 níveis)"], ["Autonomia", "55 a 65 km"], ["Módulo", "12 MOSFET / 35 A"]]],
        ["Bateria", [["Tipo", "Grafeno"], ["Tensão e capacidade", "60 V 23 Ah (1.380 Wh)"], ["Peso da bateria", "34,5 kg"], ["Carregador", "60 V 3 A bivolt"], ["Tempo de carga", "7 a 9 h"]]],
        ["Freios e suspensão", [["Freio dianteiro", "Disco hidráulico 220 mm"], ["Freio traseiro", "Tambor"], ["Suspensão dianteira", "Hidráulica, bengala 31 mm, 280 mm"], ["Amortecedor traseiro", "Hidráulico, curso 40 mm, 270 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 10\" de alumínio"], ["Pneu", "3.00-10 tubeless"], ["Calibragem", "36 psi"]]],
        ["Estrutura", [["Quadro", "Ferro"], ["Carga máxima", "150 kg"]]]
      ],
      items: ["Som Bluetooth", "Carregamento USB", "Piloto automático", "Suporte de celular", "Alarme com sistema antifurto", "Painel digital", "Cartão NFC", "Baú traseiro", "Buzina"]
    },
    {
      id: "xe30", cat: "triciclos", name: "XE30", sub: "Robusta e produtiva", price: 23500, badge: "Para trabalho",
      tagline: "Leva até 600 kg, com 2 marchas e marcha ré.",
      stats: [["auto", "75 km", "autonomia"], ["vel", "45 km/h", "velocidade"], ["motor", "1.500 W", "potência"], ["carga", "600 kg", "carga"]],
      chips: ["Carga de 600 kg", "2 marchas", "Marcha ré", "Amortecedores hidráulicos"],
      specs: [
        ["Desempenho", [["Potência", "1.500 W"], ["Velocidade", "45 km/h"], ["Autonomia", "75 km"], ["Marchas", "2 (alta e baixa) + ré"]]],
        ["Bateria", [["Tipo", "Chumbo, 60 V / 58 Ah"], ["Tempo de carga", "7 a 8 h"]]],
        ["Freios e suspensão", [["Freio", "Tambor"], ["Amortecedores", "Hidráulicos / molas"]]],
        ["Rodas e pneus", [["Roda / pneu", "375-12 / 400-12"]]],
        ["Estrutura", [["Quadro", "Aço / ferro"], ["Carga máxima", "600 kg"], ["Dimensões", "3,19 × 1,19 × 1,37 m"]]]
      ],
      items: ["2 marchas (alta e baixa)", "Marcha ré"]
    },
    {
      id: "lupy", cat: "triciclos", name: "LUPY", price: 9900,
      tagline: "Triciclo confortável, com cesta, baú e marcha ré.",
      stats: [["auto", "25–35 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "250 kg", "carga"]],
      chips: ["3 rodas", "Cesta e baú", "Marcha ré", "Piloto automático"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (3 níveis)"], ["Autonomia", "25 a 35 km"], ["Módulo", "15 MOSFET / 30 A"]]],
        ["Bateria", [["Tipo", "Chumbo (não removível)"], ["Tensão e capacidade", "60 V 20 Ah (1.200 Wh)"], ["Peso da bateria", "30 kg"], ["Carregador", "60 V 3 A bivolt"], ["Tempo de carga", "7 a 9 h"]]],
        ["Freios e suspensão", [["Freio dianteiro", "Disco hidráulico 160 mm"], ["Freio traseiro", "Tambor"], ["Suspensão dianteira", "Hidráulica, bengala 35 mm, 260 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 8\" de alumínio"], ["Pneu", "3.00-8 tubeless"], ["Calibragem", "36 psi"]]],
        ["Estrutura", [["Quadro", "Aço"], ["Carga máxima", "250 kg"]]]
      ],
      items: ["Cesta", "Piloto automático", "Suporte de celular", "Carregamento USB", "Alarme antifurto", "Painel digital", "Cartão NFC", "Baú traseiro", "Marcha ré", "Buzina"]
    },
    {
      id: "gt20", cat: "bikes", name: "GT 20", price: 7000,
      tagline: "Visual de moto, pneus 20 × 4.0 e freio hidráulico.",
      stats: [["auto", "40–45 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "1.000 W", "motor"], ["carga", "120 kg", "carga"]],
      chips: ["Pneu 20 × 4.0", "Freio hidráulico", "Suspensão hidráulica", "Bateria removível"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h (limitada)"], ["Autonomia", "40 a 45 km"]]],
        ["Bateria", [["Tipo", "Lítio (três elementos), removível"], ["Tensão e capacidade", "48 V 15 Ah"], ["Carregador", "100-240 V, 48 V 3 A"], ["Tempo de carga", "6 a 7 h"]]],
        ["Freios e suspensão", [["Freio", "Hidráulico a disco"], ["Suspensão dianteira", "Hidráulica"]]],
        ["Rodas e pneus", [["Roda", "98-406 (20 × 4.00)"]]],
        ["Estrutura", [["Quadro", "Aço"], ["Carga máxima", "120 kg"]]]
      ],
      items: ["Bateria removível", "Painel digital", "Buzina"]
    },
    {
      id: "bike-x9", cat: "bikes", name: "BIKE X9", price: 6900, badge: "Dobrável",
      tagline: "Dobrável, com pedal assistido e 5 marchas.",
      stats: [["motor", "1.000 W", "motor"], ["vel", "32 km/h", "velocidade"], ["bat", "48 V 20 Ah", "bateria"], ["marchas", "5", "marchas"]],
      chips: ["Dobrável", "Pedal assistido", "Freios hidráulicos", "Setas"],
      specs: [
        ["Desempenho", [["Motor", "1.000 W"], ["Velocidade máxima", "32 km/h"], ["Marchas", "5"], ["Pedal", "Assistido"]]],
        ["Bateria", [["Tipo", "Lítio, removível"], ["Tensão e capacidade", "48 V 20 Ah"]]],
        ["Freios", [["Freios", "Hidráulicos"]]],
        ["Estrutura", [["Quadro", "Alumínio, dobrável"]]]
      ],
      items: ["Painel NFC", "Setas", "Pedal assistido", "Dobrável"]
    },
    {
      id: "j12-max", cat: "bikes", name: "J12 MAX", price: 6500,
      tagline: "Prática na cidade, com cesta e freio a disco nas duas rodas.",
      stats: [["auto", "50–60 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "800 W", "motor"], ["carga", "150 kg", "carga"]],
      chips: ["Bateria removível", "Freio a disco duplo", "Cesta", "Iluminação LED"],
      specs: [
        ["Desempenho", [["Motor", "Elétrico 800 W"], ["Velocidade", "até 32 km/h"], ["Autonomia", "50 a 60 km"]]],
        ["Bateria", [["Tipo", "Lítio (LMFP), removível"], ["Tensão e capacidade", "48 V 24 Ah"], ["Tempo de carga", "6 a 7 h"]]],
        ["Freios e suspensão", [["Freios", "A disco, dianteiro e traseiro"], ["Amortecedores", "Garfo hidráulico + duplo traseiro"]]],
        ["Rodas e pneus", [["Roda", "3.00-10 reforçada"]]],
        ["Estrutura", [["Quadro", "Aço de alto carbono"], ["Carga máxima", "150 kg"]]]
      ],
      items: ["Painel digital", "Suporte de celular", "Iluminação de LED", "Cesta"]
    },
    {
      id: "je-8b", cat: "bikes", name: "JE-8B", price: 5800,
      tagline: "Econômica para o dia a dia, com bateria removível.",
      stats: [["auto", "50 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "450 W", "motor"], ["carga", "120 kg", "carga"]],
      chips: ["Bateria removível", "Carregador USB", "Suporte de celular", "Iluminação LED"],
      specs: [
        ["Desempenho", [["Motor", "Elétrico 450 W"], ["Velocidade", "até 32 km/h"], ["Autonomia", "50 km"]]],
        ["Bateria", [["Tipo", "Lítio, removível"], ["Tensão e capacidade", "48 V / 24 A"], ["Tempo de carga", "6 a 7 h"]]],
        ["Freios e suspensão", [["Freios", "A tambor 2.5"], ["Amortecedores", "Hidráulicos / molas"]]],
        ["Rodas e pneus", [["Pneu", "14\""]]],
        ["Estrutura", [["Quadro", "Ferro / aço"], ["Carga máxima", "120 kg"]]]
      ],
      items: ["Painel digital", "Carregador USB", "Suporte de celular", "Iluminação de LED"]
    },
    {
      id: "pd100", cat: "mini", name: "PD100", price: 5200,
      tagline: "Estilo trilha, quadro de alumínio e suspensão nas duas rodas.",
      stats: [["auto", "30–45 km", "autonomia"], ["vel", "25 km/h", "velocidade"], ["motor", "400 W", "motor"], ["carga", "70 kg", "carga"]],
      chips: ["Quadro de alumínio", "Suspensão dupla", "Bateria removível", "Freio a disco"],
      specs: [
        ["Desempenho", [["Motor", "400 W"], ["Velocidade máxima", "25 km/h (limitada)"], ["Autonomia", "30 a 45 km"]]],
        ["Bateria", [["Tipo", "Íons de lítio, removível"], ["Tensão e capacidade", "36 V 10 Ah"], ["Carregador", "100-240 V, 42 V 2 A"], ["Tempo de carga", "5 a 6 h"]]],
        ["Freios e suspensão", [["Freio", "A disco"], ["Suspensão", "Dianteira e traseira"]]],
        ["Rodas e pneus", [["Roda", "Aro 14\""]]],
        ["Estrutura", [["Quadro", "Alumínio"], ["Carga máxima", "70 kg"]]]
      ],
      items: ["Bateria removível", "Painel digital", "Buzina"]
    },
    {
      id: "faisquinha", cat: "mini", name: "FAISQUINHA", price: 4900,
      tagline: "Pneus aro 16, som Bluetooth e 3 níveis de velocidade.",
      stats: [["auto", "35–45 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "800 W", "motor"], ["carga", "140 kg", "carga"]],
      chips: ["Aro 16", "Som Bluetooth", "3 níveis de velocidade", "Bateria removível"],
      specs: [
        ["Desempenho", [["Motor", "800 W"], ["Velocidade máxima", "32 km/h (3 níveis)"], ["Autonomia", "35 a 45 km"], ["Módulo", "9 MOSFET / 25 A"]]],
        ["Bateria", [["Tipo", "Lítio (NCM), removível"], ["Tensão e capacidade", "36 V 15 Ah (540 Wh)"], ["Peso da bateria", "2,7 kg"], ["Carregador", "36 V 2 A bivolt"], ["Tempo de carga", "7 a 9 h"]]],
        ["Freios e suspensão", [["Freio traseiro", "Disco hidráulico 140 mm"], ["Suspensão dianteira", "Hidráulica, bengala 35 mm, 240 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 16\" de alumínio"], ["Pneu", "3.0-16 tubeless"], ["Calibragem", "40 psi"]]],
        ["Estrutura", [["Quadro", "Ferro"], ["Carga máxima", "140 kg"]]]
      ],
      items: ["Bateria removível", "Som Bluetooth", "Painel digital", "Buzina"]
    },
    {
      id: "s73", cat: "mini", name: "S73", price: 4900,
      tagline: "Compacta, com pneus largos aro 14 e freio a disco.",
      stats: [["auto", "20–25 km", "autonomia"], ["vel", "25 km/h", "velocidade"], ["motor", "500 W", "motor"], ["carga", "90 kg", "carga"]],
      chips: ["Pneus largos", "Freio a disco", "Bateria removível", "Painel digital"],
      specs: [
        ["Desempenho", [["Motor", "500 W"], ["Velocidade máxima", "25 km/h (limitada)"], ["Autonomia", "20 a 25 km"]]],
        ["Bateria", [["Tipo", "Lítio ternário, removível"], ["Tensão e capacidade", "36 V 15,6 Ah"], ["Carregador", "100-240 V, 36 V 2 A"], ["Tempo de carga", "6 a 7 h"]]],
        ["Freios", [["Freio", "A disco"]]],
        ["Rodas e pneus", [["Roda", "2.75-14"]]],
        ["Estrutura", [["Quadro", "Aço e ferro"], ["Carga máxima", "90 kg"]]]
      ],
      items: ["Bateria removível", "Painel digital"]
    },
    {
      id: "t2-pro", cat: "patinetes", name: "T2 PRO", price: 5000,
      tagline: "800 W e freios a disco para quem quer mais força.",
      stats: [["auto", "25–30 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "800 W", "motor"], ["rec", "6–7 h", "recarga"]],
      chips: ["Freios a disco", "Bateria 48 V", "Painel", "Buzina"],
      specs: [
        ["Desempenho", [["Motor", "800 W"], ["Velocidade máxima", "32 km/h"], ["Autonomia", "25 a 30 km"]]],
        ["Bateria", [["Tipo", "Lítio (três elementos)"], ["Tensão e capacidade", "48 V 15,6 Ah"], ["Carregador", "100-240 V, 48 V 2 A"], ["Tempo de carga", "6 a 7 h"]]],
        ["Freios", [["Freios", "A disco"]]],
        ["Rodas e pneus", [["Roda", "2.75-6.5"]]],
        ["Estrutura", [["Quadro", "Aço e ferro"]]]
      ],
      items: ["Painel", "Buzina"]
    },
    {
      id: "d2", cat: "patinetes", name: "D2", sub: "com banco", price: 4700,
      tagline: "Com banco, baú e amortecedor nas duas rodas.",
      stats: [["auto", "25–30 km", "autonomia"], ["vel", "32 km/h", "velocidade"], ["motor", "800 W", "motor"], ["rec", "6–7 h", "recarga"]],
      chips: ["Banco", "Baú traseiro", "Amortecedor duplo", "Freios a disco"],
      specs: [
        ["Desempenho", [["Motor", "800 W"], ["Velocidade máxima", "32 km/h"], ["Autonomia", "25 a 30 km"]]],
        ["Bateria", [["Tipo", "Lítio (três elementos)"], ["Tensão e capacidade", "48 V 15,6 Ah"], ["Tempo de carga", "6 a 7 h"]]],
        ["Freios e suspensão", [["Freios", "A disco"], ["Amortecedores", "Mola, dianteiro e traseiro"]]],
        ["Rodas e pneus", [["Roda", "2.75-6.5"]]],
        ["Estrutura", [["Quadro", "Aço e ferro"]]]
      ],
      items: ["Banco", "Baú traseiro", "Painel"]
    },
    {
      id: "m365-banco", cat: "patinetes", name: "M365", sub: "com banco", price: 2700,
      tagline: "Recarga em 2,5 h, com banco e bolsa.",
      stats: [["auto", "25–28 km", "autonomia"], ["vel", "até 25 km/h", "velocidade"], ["motor", "350 W", "motor"], ["rec", "2,5 h", "recarga"]],
      chips: ["Banco", "Bolsa", "Recarga em 2,5 h", "Pneu 8\""],
      specs: [
        ["Desempenho", [["Motor", "350 W"], ["Velocidade máxima", "15 a 25 km/h"], ["Autonomia", "25 a 28 km"]]],
        ["Bateria", [["Tipo", "Lítio, 36 V 10,4 Ah"], ["Tempo de carga", "2,5 h"]]],
        ["Freios", [["Freios", "Elétricos"]]],
        ["Rodas e pneus", [["Pneu", "8 polegadas"]]],
        ["Estrutura", [["Quadro", "Alumínio + ABS"], ["Peso do produto", "15,5 kg"]]]
      ],
      items: ["Painel", "Banco", "Bolsa"]
    },
    {
      id: "neox", cat: "patinetes", name: "NEOX", price: 2300,
      tagline: "Leve, com 3 níveis de velocidade e recarga em 3 a 4 h.",
      stats: [["auto", "22–26 km", "autonomia"], ["vel", "25 km/h", "velocidade"], ["motor", "350 W", "motor"], ["carga", "100 kg", "carga"]],
      chips: ["Freio combinado", "Amortecedor traseiro", "3 níveis de velocidade", "Recarga em 3–4 h"],
      specs: [
        ["Desempenho", [["Motor", "350 W"], ["Velocidade máxima", "25 km/h (3 níveis)"], ["Autonomia", "22 a 26 km"], ["Módulo", "6 MOSFET / 15 A"]]],
        ["Bateria", [["Tipo", "Lítio (LFP)"], ["Tensão e capacidade", "36 V 7,5 Ah (270 Wh)"], ["Peso da bateria", "2,2 kg"], ["Carregador", "36 V 2 A bivolt"], ["Tempo de carga", "3 a 4 h"]]],
        ["Freios e suspensão", [["Freio traseiro", "Disco mecânico 120 mm, freio combinado"], ["Freio dianteiro", "Elétrico"], ["Amortecedor traseiro", "Mola, 35 mm de diâmetro, 95 mm"]]],
        ["Rodas e pneus", [["Roda", "Aro 6,5\" de alumínio"], ["Pneu", "50/75-6.5 tubeless"], ["Calibragem", "40 psi"]]],
        ["Estrutura", [["Quadro", "Alumínio"], ["Carga máxima", "100 kg"]]]
      ],
      items: ["Painel digital", "Buzina"]
    },
    {
      id: "m365-amortecedor", cat: "patinetes", name: "M365", sub: "com amortecedor", price: 1900,
      tagline: "Leve e prático, com recarga em 2,5 h.",
      stats: [["auto", "25–28 km", "autonomia"], ["vel", "até 25 km/h", "velocidade"], ["motor", "350 W", "motor"], ["peso", "15,5 kg", "peso"]],
      chips: ["Amortecedor", "Recarga em 2,5 h", "Pneu 8\"", "Freios elétricos"],
      specs: [
        ["Desempenho", [["Motor", "350 W"], ["Velocidade máxima", "15 a 25 km/h"], ["Autonomia", "25 a 28 km"]]],
        ["Bateria", [["Tipo", "Lítio, 36 V 10,4 Ah"], ["Tempo de carga", "2,5 h"]]],
        ["Freios", [["Freios", "Elétricos"]]],
        ["Rodas e pneus", [["Pneu", "8 polegadas"]]],
        ["Estrutura", [["Quadro", "Alumínio + ABS"], ["Peso do produto", "15,5 kg"]]]
      ],
      items: ["Painel", "Amortecedor"]
    }
  ]
};
