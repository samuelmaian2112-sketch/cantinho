# Um Pequeno Cantinho de Paz 🌷

Uma página simples, sem cadastro, sem rastreamento e sem nada tocando sozinho.
Feita só com HTML, CSS e JavaScript puro.

## Arquivos

```
index.html          conteúdo da página
style.css           aparência (as cores ficam no topo, em :root)
script.js           abertura, jardim, abas, paisagem e partículas
audio.js            sons da natureza e músicas (gerados no navegador)
.nojekyll           avisa ao GitHub Pages para publicar os arquivos como estão
assets/audio/       pasta opcional para seus próprios áudios
```

Todos ficam juntos na mesma pasta. O `index.html` precisa estar na raiz (fora de subpastas).

## Como abrir no seu computador

1. Coloque todos os arquivos em uma pasta (por exemplo, `cantinho`), mantendo `assets/audio/` dentro dela.
2. Dê dois cliques em `index.html`. Ele abre no navegador e já funciona, inclusive o áudio.
3. (Opcional) Para testar como no site de verdade, abra um terminal na pasta e rode `python3 -m http.server 8000`. Depois acesse `http://localhost:8000`.
4. Para ver no celular, publique no GitHub Pages (abaixo) e abra o link. É o teste mais fiel.

## Como publicar de graça no GitHub Pages

1. Crie uma conta gratuita em github.com (se ainda não tiver).
2. Clique em **New repository**, dê um nome sem espaços (ex.: `cantinho`), marque **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file** (ou **Add file → Upload files**).
4. Arraste para lá **o conteúdo** da pasta: `index.html`, `style.css`, `script.js`, `audio.js`, `.nojekyll` e a pasta `assets`. Se o seu sistema esconder o `.nojekyll`, tudo bem, a página funciona sem ele.
5. Clique em **Commit changes**.
6. Vá em **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch **main** e a pasta **/ (root)**, e clique em **Save**.
7. Aguarde de 1 a 2 minutos. O endereço aparece no topo da mesma tela e segue o formato `https://SEU-USUARIO.github.io/cantinho/`.
8. Abra o link no celular e no computador para conferir. Se aparecer erro 404, espere mais um pouco e recarregue.

Para mudar algo depois: abra o arquivo no GitHub, clique no lápis, edite e faça **Commit changes**. O site atualiza sozinho em instantes.

## Personalizando

- **Cores:** bloco `:root` no início do `style.css`.
- **Frases do jardim:** lista `MESSAGES` no `script.js`.
- **Texto do recado:** dentro de `<article class="note-card">` no `index.html`.
- **Músicas:** lista `TRACKS` no `audio.js`.

## Usando seus próprios áudios (opcional)

Por padrão, os sons e as músicas são sintetizados ao vivo pelo navegador. Não há arquivos, links externos nem direitos autorais envolvidos.
Se preferir gravações reais:

1. Coloque os arquivos (`.mp3` ou `.ogg`) em `assets/audio/`.
2. Sons da natureza: em `audio.js`, preencha `CUSTOM_SOUNDS`, por exemplo `rain: 'assets/audio/chuva.mp3'`.
3. Músicas: em `TRACKS`, troque `file: null` por `file: 'assets/audio/minha-faixa.mp3'`.
4. Use só áudios que você tem direito de usar (seus, licença CC0/livre ou comprados). Sites como freesound.org e pixabay.com/music permitem filtrar por licença; confira a licença de cada arquivo.

## Checklist antes de enviar para alguém

- [ ] Abre sem erros e a abertura aparece com as flores.
- [ ] O texto do recado está exatamente como você quer.
- [ ] Tocar nas flores mostra frases e solta pétalas.
- [ ] Cada som liga, pausa e muda de volume. "silenciar tudo" funciona.
- [ ] A música toca, pausa, troca de faixa e muda de volume.
- [ ] A aba "uma paisagem" aparece e "respirar junto" liga e desliga.
- [ ] O botão "animações" desliga o movimento.
- [ ] Tudo está legível no celular, na vertical e na horizontal.
- [ ] Nada toca sem um clique.
