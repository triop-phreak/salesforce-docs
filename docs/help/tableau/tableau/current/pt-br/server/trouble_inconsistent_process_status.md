---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b60e192a8b479dff4691cdbd3f5675edaf5a4e544fabf43be9c74aedd521237
title: Solucionar problemas de status de processos inconsistente
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/trouble_inconsistent_process_status.md
canonical_url: https://help.tableau.com/current/server/pt-br/trouble_inconsistent_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 814df25461556268f2376d2f599d477f68b18420ae4eacc11467d4292dc31f98
description: Troubleshoot inconsistent process status caused by network interfaces.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas de status de processos inconsistente

**Isenção de responsabilidade.** Este tópico contém informações sobre um produto de terceiros. A inclusão desta informação não significa endosso do produto, contudo, é disponibilizada para a conveniência de nossos clientes. Observe que, ainda que façamos todos os esforços para manter as referências a conteúdo de terceiros precisas e atualizadas, as informações fornecidas aqui podem mudar sem aviso prévio conforme o produto de terceiros muda.

Siga as sugestões para solucionar problemas comuns dos status de processos do Tableau Server. Para obter as etapas de solução de problemas adicionais baseadas em status do processo exibido na página Status, consulte [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server/pt-br/service_status_troubleshoot.htm).

## Problemas

Quando o Tableau Server estiver configurado com diversos cartões de rede , a página Status pode relatar status de processos inconsistentes ou incorretos. Tais inconsistências e incorreções em potencial podem interferir em outras funcionalidades, como, por exemplo, alertas e notificações operando de maneira instável.

## Ambiente

- Tableau Server 2021.2 e superiores
- Tableau Server em computadores com vários cartões de rede (NICs)

## Resolução

Para resolver esse problema, desabilite o segundo NIC ou use o procedimento a seguir para designar métricas para cada NIC no computador.

**Observação:** este problema não será resolvido com a atualização do DNS ou com a utilização de roteamento local no arquivo etc\\hosts para se referir ao endereço de IP preferencial sem realizar as seguintes etapas. Para obter mais informações relacionadas, consulte [Os erros “Nenhum usuário do Tableau Server encontrado” e “DataServiceFailure” ocorrem intermitentemente em ambientes de múltiplas interfaces de rede (NICs)](https://kb.tableau.com/articles/issue/error-no-tableau-server-user-found-and-dataservicefailure-occur-intermittently-in-multiple-network-interfaces-nics-environment?lang=pt-br).

### Designar métricas para cada interface de rede

Uma métrica é uma forma de indicar o "custo" de usar uma interface de rede. Quanto maior a métrica, mais caro é o uso. No Windows, por padrão, a Métrica automática está ativada, mas você pode designar métricas manualmente para cada interface de rede para indicar qual delas é a preferencial. Quanto mais baixa a métrica, mais preferência terá a interface.

Para configurar métricas de uma interface de rede manualmente:

1. No Painel de controle, clique em Rede e Internet.
2. Clique em Central de rede e compartilhamento.
3. Clique em Alterar as configurações do adaptador.
4. Clique com o botão direito do mouse em uma interface de rede e clique em Propriedades.
5. Selecione Protocolo IP versão 4(TCP/IPv4) e clique em Propriedades.
6. Na guia Geral, clique em Avançado.
7. Na guia Configurações de IP, desmarque Métrica automática e insira a métrica que deseja na caixa da Métrica da interface.
    
    As métricas indicam o custo do uso da interface.

Repita o processo para qualquer outra interface, atribuindo a elas métricas baseadas nas preferências delas. A interface usada pelo Tableau Server deve ser a interface preferencial e apresentar a métrica de menor valor. Por exemplo, dê à interface de rede uma métrica de valor 5 e à interface secundária, o valor 10.

**Isenção de responsabilidade:** embora façamos todos os esforços para garantir que os links para sites externos sejam precisos, atualizados e relevantes, o Tableau não pode assumir a responsabilidade pela precisão ou atualização de páginas mantidas por fornecedores externos. Entre em contato com o site externo para obter respostas para perguntas relacionadas ao conteúdo dele.

Para obter mais informações sobre o Windows e como usar métricas para roteamento de IP, consulte a seguinte documentação da Microsoft:

- [https://support.microsoft.com/pt-br/kb/299540](https://support.microsoft.com/pt-br/kb/299540)
- [https://technet.microsoft.com/pt-br/library/cc771274.aspx](https://technet.microsoft.com/pt-br/library/cc771274.aspx)