# Instrucoes para agentes

## Tecnologias

- Usar Next.js com App Router e JavaScript.
- Usar CSS global, sem frameworks CSS ou bibliotecas de componentes.
- Usar componentes de servidor por padrao.
- Adicionar dependencias somente quando forem realmente necessarias.

## Padroes

- Manter o projeto pequeno e direto.
- Evitar configuracoes, arquivos e abstracoes sem necessidade real.
- Preservar centralizacao horizontal e vertical do conteudo.
- Manter o layout responsivo.
- Usar metadados consistentes no layout raiz.

## GitHub Flow

- Antes de iniciar uma tarefa, atualize a `main` local com `git switch main` e `git pull --ff-only origin main`.
- Crie uma branch de trabalho a partir da `main` atualizada e envie as alteracoes por um pull request para `main`.
- Depois que o pull request for mesclado, apague a branch local e a remota.

## Validacao

Antes de concluir uma alteracao:

- Executar o script de build definido pelo projeto.
- Verificar erros de compilacao e lint, quando existirem.
- Toda rota deve ter um teste E2E contra o servidor real; rotas que usam o banco
  devem testar a integracao com o PostgreSQL real, sem mocks.
- Os testes devem usar dependencias reais, sem mocks nem spies. Nao use os
  metodos de mock/spy do `vi` nem importe mocks de diretorios `__mocks__`.
- Inspecionar o estado do Git e nao incluir builds, dependencias ou arquivos locais.
