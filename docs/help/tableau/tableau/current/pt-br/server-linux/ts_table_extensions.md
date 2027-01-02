---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 077c39d016897f928cdee6c5865d629de239867edcd5e3f48b2cfa4f39eb98ca
title: Extensões da tabela
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea5316c8850dbbcbf8087348abc96d9c6e2b4008ed32d60d35ccf73f7ac95b62
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Extensões da tabela

As Extensões da tabela permitem que você crie novas tabelas de dados com um script de extensões do Analytics. Você pode escrever um script TabPy ou Rserve personalizado e, opcionalmente, adicionar uma ou mais tabelas de entrada. As extensões de tabela são compatíveis com Tableau Cloud, Tableau Server e Tableau Desktop. Este documento é voltado para o Tableau Server.

**Observação:** os dados são atualizados sempre que você abre uma pasta de trabalho ou atualiza uma fonte de dados.

### Benefícios

As Extensões da tabela têm os seguintes benefícios para usuários novos e experientes.

- Processamento de dados mais rápido
- Editor de código baixo
- Integra-se a [Pergunte aos dados](https://help.tableau.com/current/server/pt-br/ask_data.htm) e [Explique os dados](https://help.tableau.com/current/server/pt-br/explain_data_basics.htm)
- Integra-se com TabPy e Rserve
- Os resultados podem ser usados para construir painéis ou visualizações.

## Pré-requisitos

Antes de poder usar extensões de tabela, você deve preencher a lista a seguir.

- Configurar uma extensão de análise
    - Para conhecer as etapas de configuração de conexões de extensão de análise, consulte [Configurar conexões com extensões do Analytics](https://help.tableau.com/current/server/pt-br/config_r_tabpy.htm).
- Publique sua pasta de trabalho.

## Criar uma extensão de tabela

Para criar uma nova extensão de tabela, conclua as etapas abaixo.

1. Abra uma pasta de trabalho publicada.

**Observação:** a pasta de trabalho deve ser publicada antes que você possa adicionar uma extensão de tabela.

3. Em **Planilhas**, escolha **Nova extensão de tabela**.
    
    ![menu de conexões](/tableau/current/pt-br/server-linux/pt-br/Img/new_table_extension.png)
4. (Opcional) Arraste as planilhas para o painel de extensão da tabela.
5. Em **Escolher uma conexão**, selecione uma extensão de análise.
    
    ![menu suspenso de extensões do Analytics](/tableau/current/pt-br/server-linux/pt-br/Img/choose_analytics_extension.png)
6. Em **Script**, insira seu script.
7. Selecione **Aplicar**.
8. Escolha **Atualizar agora**, e os resultados aparecerão na guia **Tabela de saída**.
    
    ![tabela de resultados de saída](/tableau/current/pt-br/server-linux/pt-br/Img/table_extension_output_table.png)
9. No campo **Nome** digite um nome para a nova extensão da tabela.
10. Vá para a guia da planilha e publique a pasta de trabalho para salvá-la.

**Observação:** se você editar a tabela de entrada, deverá pressionar **Aplicar** novamente antes de poder ver ou usar os dados atualizados da tabela de saída.

> [!TIP]
> 
> **Dica de solução de problemas**: se a extensão da sua tabela estiver apresentando um erro, tente usar o botão circular **Atualizar** **fonte** **de dados**, localizado ao lado do botão **Salvar**.

### **Extensões de tabela versus extensões do Analytics**

O Tableau tem alguns recursos diferentes com "extensão" no nome. Embora alguns desses produtos não estejam relacionados, as extensões de tabela e as extensões do Analytics estão. O recurso de extensões de tabela depende de uma conexão com extensões do Analytics para funcionar. Detalharemos cada recurso.

#### Extensões da tabela

O recurso de extensões de tabela permite criar cálculos de pasta de trabalho que enviam dados e um script de processamento para sua extensão de análise. Os resultados retornados são exibidos como uma tabela na guia Fonte de dados e como medidas e dimensões na pasta de trabalho.

#### Extensões do Analytics

O recurso de extensões do Analytics permite estender os cálculos dinâmicos do Tableau com linguagens de programação como Python, ferramentas externas e plataformas externas. Após criar uma conexão com uma extensão de análise, você se comunicará com seu serviço externo por meio de campos calculados. Para obter mais informações, consulte [Configurar conexões com extensões do Analytics](https://help.tableau.com/current/server/pt-br/config_r_tabpy.htm).