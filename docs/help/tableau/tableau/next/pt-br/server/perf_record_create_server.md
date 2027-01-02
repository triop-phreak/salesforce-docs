---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca1468a07b7ca502b61562d745e36d6f60f72e77217b419f29fc6f9981fdc811
title: Criar um registro de desempenho
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/perf_record_create_server.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d23fbc5e2637a7148c21ed8d801aca7e0a7d4bba0f3ec0dc4b8aff79f56b5c9e
description: Enable and create a performance recording for a view on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Criar um registro de desempenho

O recurso Registro de desempenho no Tableau, registra informações de desempenho sobre eventos importantes à medida que você interage com uma pasta de trabalho. Você pode visualizar as métricas de desempenho em uma pasta de trabalho criada pelo Tableau para analisar e solucionar diferentes eventos que são conhecidos por afetar o desempenho:

- Execução de consultas
- Compilação de consulta
- Codificação geográfica
- Conexões com fonte de dados
- Cálculos de layout
- Geração de extrações
- Combinação de dados
- Renderização do servidor (somente o Tableau Server)

O suporte do Tableau poderá solicitar que você crie uma pasta de trabalho de desempenho durante o diagnóstico de problemas de desempenho.

Procurando o Tableau Server no Linux? Consulte [Criar um registro de desempenho](https://help.tableau.com/current/server-linux/pt-br/perf_record_create_server.htm "Abre o tópico em uma nova guia do navegador").

## Iniciar um registro de desempenho para um site

Por padrão, o registro de desempenho não é habilitado para o site. Um administrador do servidor pode habilitar o registro de desempenho em cada site.

1. Navegue para o site que você deseja habilitar um registro de desempenho.
2. Selecione Configurações:
    
    ![Página de métricas de desempenho da pasta de trabalho.](/tableau/next/pt-br/server/pt-br/Img/server-workbook-perf-metrics-settings.png)
3. Em Métricas de desempenho da pasta de trabalho, selecione Gravar métricas desempenho da pasta de trabalho.
4. Selecione Salvar.

## Iniciar um registro de desempenho para uma exibição

1. Abra a exibição para registrar o desempenho.
    
    Quando você abre uma exibição, o Tableau Server anexa ":iid=<_n_\>" após a URL. Esta é uma ID da sessão. Por exemplo:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. Digite `:record_performance=yes&` no final da URL de exibição, imediatamente antes da ID da sessão. Por exemplo:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. Selecione o botão **Atualizar** na barra de ferramentas.
4. Carregue a exibição.

## Exibir um registro de desempenho

Enquanto um registro de desempenho está em execução, um novo ícone é exibido na barra de menu:

![](/tableau/next/pt-br/server/pt-br/Img/server_perf_recording.png)

Use isso para exibir um registro de desempenho:

1. Clique no ícone Consultar os dados de registro de desempenho para abrir uma pasta de trabalho de desempenho. É um instantâneo atualizado de dados de desempenho. Você pode continuar a tirar instantâneos adicionais enquanto trabalha com a exibição; os dados de desempenho são cumulativos.
2. Mova para uma página diferente ou remova `:record_performance=yes` da URL para interromper a gravação.

## Uso de um registro de desempenho

Para obter informações sobre como interpretar um registro de desempenho, consulte [Interpretar um registro de desempenho](https://help.tableau.com/v0.0/server/pt-br/perf_record_interpret_server.htm).