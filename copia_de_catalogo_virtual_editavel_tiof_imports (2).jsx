import { useState } from "react";
import { ShoppingBag, Home, Search, Heart, MessageCircle } from "lucide-react";

// IMPORTANTE PARA O VERCEL:
// 1. Coloque sua logo dentro da pasta /public
// 2. Renomeie para logo.png
// 3. Estrutura correta:
// public/logo.png
//
// Arquivo vercel.json na raiz do projeto:
// {
//   "rewrites": [
//     {
//       "source": "/(.*)",
//       "destination": "/index.html"
//     }
//   ]
// }

export default function CatalogoVirtualTioF() {
  const [favoritos, setFavoritos] = useState([]);

  const produtos = [
    {
      nome: "Nike Dunk Panda",
      cor: "Preto/Branco",
      preco: "R$ 349,90",
      imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
      tamanhos: [38, 39, 40, 41, 42],
    },
    {
      nome: "Mizuno Prophecy",
      cor: "Preto/Prata",
      preco: "R$ 429,90",
      imagem: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop",
      tamanhos: [39, 40, 41, 42, 43],
    },
    {
      nome: "Jordan 4 Military Black",
      cor: "Black",
      preco: "R$ 459,90",
      imagem: "https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1200&auto=format&fit=crop",
      tamanhos: [39, 40, 41, 42],
    },
    {
      nome: "New Balance 9060",
      cor: "Silver",
      preco: "R$ 449,90",
      imagem: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop",
      tamanhos: [38, 39, 40, 41, 42],
    },
  ];

  const whatsapp = "5511999999999";

  function toggleFavorito(nome) {
    if (favoritos.includes(nome)) {
      setFavoritos(favoritos.filter((item) => item !== nome));
    } else {
      setFavoritos([...favoritos, nome]);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white pb-28">
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-cyan-500/20">
        <div className="max-w-md mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="TIO F IMPORT'S"
              className="w-14 h-14 rounded-full object-cover border border-cyan-400/40 shadow-[0_0_20px_rgba(0,175,255,0.35)]"
            />

            <div>
              <h1 className="text-2xl font-black tracking-widest text-cyan-400 drop-shadow-[0_0_12px_#00AFFF]">
                TIO F
              </h1>
              <p className="text-xs text-zinc-500">IMPORT'S</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl border border-cyan-500/30 bg-zinc-900 flex items-center justify-center">
              <Search className="w-5 h-5 text-cyan-400" />
            </div>

            <div className="w-10 h-10 rounded-2xl border border-cyan-500/30 bg-zinc-900 flex items-center justify-center relative">
              <ShoppingBag className="w-5 h-5 text-green-400" />
              <div className="absolute -top-1 -right-1 bg-cyan-400 text-black text-[10px] px-1 rounded-full font-bold">
                {favoritos.length}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-5 pt-6">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-cyan-500/30 to-green-400/20 border border-cyan-400/30 p-6 shadow-[0_0_40px_rgba(0,175,255,0.15)]">
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10">
            <p className="text-green-400 text-sm font-semibold mb-2 tracking-widest">
              PREMIUM SNEAKERS
            </p>

            <h2 className="text-4xl font-black leading-tight mb-3">
              DROP
              <br />
              EXCLUSIVO
            </h2>

            <p className="text-zinc-300 text-sm max-w-[220px]">
              Os sneakers mais desejados do momento.
            </p>

            <button className="mt-5 bg-cyan-400 text-black px-6 py-3 rounded-2xl font-bold shadow-[0_0_20px_rgba(0,175,255,0.4)]">
              Comprar agora
            </button>
          </div>
        </div>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
          {['Lançamentos', 'Nike', 'Jordan', 'Luxury', 'Streetwear'].map((item) => (
            <button
              key={item}
              className="whitespace-nowrap px-5 py-2 rounded-2xl bg-zinc-900 border border-cyan-500/20 text-sm text-cyan-400"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 mt-8">
          {produtos.map((produto, index) => (
            <div
              key={index}
              className="bg-zinc-950 rounded-[30px] overflow-hidden border border-cyan-500/20 shadow-[0_0_30px_rgba(0,175,255,0.1)]"
            >
              <div className="relative">
                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="w-full h-72 object-cover"
                />

                <button
                  onClick={() => toggleFavorito(produto.nome)}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full backdrop-blur-md bg-black/60 border border-white/10 flex items-center justify-center"
                >
                  <Heart
                    className={`w-5 h-5 ${favoritos.includes(produto.nome)
                        ? 'fill-red-500 text-red-500'
                        : 'text-white'
                      }`}
                  />
                </button>

                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-xl border border-green-400/40 px-4 py-2 rounded-2xl text-green-400 text-xs font-bold tracking-widest">
                  PREMIUM
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-cyan-400 leading-tight">
                      {produto.nome}
                    </h2>
                    <p className="text-zinc-500 mt-1">{produto.cor}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-green-400 text-2xl font-black">
                      {produto.preco}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-zinc-400 text-sm mb-3">
                    Escolha o tamanho
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {produto.tamanhos.map((tamanho) => {
                      const mensagem = encodeURIComponent(
                        `Olá, tenho interesse no ${produto.nome} ${produto.cor}, tamanho ${tamanho}.`
                      );

                      return (
                        <a
                          key={tamanho}
                          href={`https://wa.me/${whatsapp}?text=${mensagem}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 rounded-2xl border border-cyan-400/40 bg-zinc-900 flex items-center justify-center text-cyan-400 font-bold hover:bg-cyan-400 hover:text-black transition-all"
                        >
                          {tamanho}
                        </a>
                      );
                    })}
                  </div>
                </div>

                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-green-400 text-black py-4 rounded-2xl font-black text-lg shadow-[0_0_25px_rgba(0,255,180,0.3)]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Comprar no WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/90 border-t border-cyan-500/20">
        <div className="max-w-md mx-auto grid grid-cols-4 py-4 text-center">
          <button className="flex flex-col items-center text-cyan-400">
            <Home className="w-5 h-5" />
            <span className="text-xs mt-1">Home</span>
          </button>

          <button className="flex flex-col items-center text-zinc-500">
            <Search className="w-5 h-5" />
            <span className="text-xs mt-1">Buscar</span>
          </button>

          <button className="flex flex-col items-center text-zinc-500">
            <Heart className="w-5 h-5" />
            <span className="text-xs mt-1">Favoritos</span>
          </button>

          <button className="flex flex-col items-center text-zinc-500">
            <ShoppingBag className="w-5 h-5" />
            <span className="text-xs mt-1">Pedidos</span>
          </button>
        </div>
      </div>
    </div>
  );
}
