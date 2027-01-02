---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35b82cd67b7dca4d4a3164440d7fac9fd597534e3db246be830e32db582eef29
title: Criar um registro de desempenho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e4e07551e0251c8e427b406c8cf48669a3c4b27e9e50e781569da23b7899783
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

Procurando o Tableau Server no Windows? Consulte [Criar um registro de desempenho](https://help.tableau.com/current/server/pt-br/perf_record_create_server.htm "Abre o tópico em uma nova guia do navegador").

## Iniciar um registro de desempenho para um site

Por padrão, o registro de desempenho não é habilitado para o site. Um administrador do servidor pode habilitar o registro de desempenho em cada site.

1. Navegue para o site que você deseja habilitar um registro de desempenho.
2. Selecione Configurações:
    
    ![Página de métricas de desempenho da pasta de trabalho.](/tableau/current/pt-br/server-linux/pt-br/Img/server-workbook-perf-metrics-settings.png)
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

![](/tableau/current/pt-br/server-linux/pt-br/Img/server_perf_recording.png)

Use isso para exibir um registro de desempenho:

1. Clique no ícone Consultar os dados de registro de desempenho para abrir uma pasta de trabalho de desempenho. É um instantâneo atualizado de dados de desempenho. Você pode continuar a tirar instantâneos adicionais enquanto trabalha com a exibição; os dados de desempenho são cumulativos.
2. Mova para uma página diferente ou remova `:record_performance=yes` da URL para interromper a gravação.

## Uso de um registro de desempenho

Para obter informações sobre como interpretar um registro de desempenho, consulte [Interpretar um registro de desempenho](https://help.tableau.com/current/server-linux/pt-br/perf_record_interpret_server.htm).