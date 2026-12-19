# Sistema Coleta Sucupira – PROPG/UFSC

Páginas de coleta anual das atividades docentes para a Plataforma Sucupira, uma por grande área.
Cada página é um único `index.html` estático (sem servidor). Os dados ficam no navegador de quem preenche
e nos arquivos `.json`/`.xlsx` enviados à secretaria de cada programa.

| Pasta | Área | Situação |
|---|---|---|
| `vida/` | Ciências da Vida (acadêmico) | pronta |
| `exatas/` | Exatas, Tecnológicas e Multidisciplinar (acadêmico) | pronta |
| `humanidades/` | Humanidades (acadêmico) | pronta |
| `profissional/` | Programas profissionais (todas as áreas) | pronta |

Endereços (depois de ativar o GitHub Pages): `https://propg-ufsc.github.io/sistema-coleta/` (página inicial),
`…/sistema-coleta/vida/`, `…/sistema-coleta/exatas/`, `…/sistema-coleta/humanidades/`, `…/sistema-coleta/profissional/`.

## Publicar no GitHub Pages
1. Repositório: `propg-ufsc/sistema-coleta` (público).
2. **Add file → Upload files** e arraste o conteúdo desta pasta (`index.html`, `README.md`, `vida/`, `exatas/`, `humanidades/`, `profissional/`, `_fonte/`), mantendo as pastas. Clique em **Commit changes**.
3. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, pasta `/ (root)`. Salve.
4. Em alguns minutos os endereços acima passam a funcionar. Confira cada página com Ctrl+F5.

## Ajustes rápidos (sem programar)
No topo de cada `<área>/index.html` há o bloco `CONFIG`: ano padrão (`anoPadrao`), prazo, programas sugeridos,
cores e senha do painel do programa (`senhaHash`, vazia = sem senha). Edite no próprio GitHub (ícone de lápis) e salve.

## Mudanças maiores (categorias, campos, código)
As páginas são montadas a partir de `_fonte/`:
- `_fonte/modelo.html` – código comum a todas as áreas (formulário, painéis, Excel, relatório);
- `_fonte/areas/<área>.js` – CONFIG, categorias e exemplo de cada área;
- `_fonte/montar.py` – gera `../<área>/index.html`: `cd _fonte && python3 montar.py`.

Altere o `.js` da área (ou o modelo, se a mudança vale para todas), rode o `montar.py` e suba os `index.html` gerados.
Se editar um `index.html` diretamente no GitHub, repita a mudança em `_fonte/`, senão ela se perde na próxima montagem.

## Cuidados
- **Nunca** suba ao repositório arquivos com dados (`.json` dos docentes, planilhas preenchidas).
- Coletar só o necessário: nada de CPF, data de nascimento, raça ou deficiência.
