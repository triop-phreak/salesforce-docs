---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 573f4ec4e06bde87d158b653904d8bcfcfe11dd677f053b05c0831e7e26d067d
title: Sobre Advanced Management
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a36713430df461ab1d396401db336166589a6b518f55e4938d204d7fe2b3b852
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Sobre o Tableau Advanced Management no Tableau Server

**Importante:** a partir de 16 de setembro de 2024, o Advanced Management não estará mais disponível como uma opção complementar independente. Os recursos do Advanced Management só estarão disponíveis se você o adquiriu anteriormente ou se você comprar determinadas edições de licença: Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponível para Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponível para Tableau Server).

O Tableau Advanced Management é uma coleção de recursos do Tableau Server, que fornece capacidades aprimoradas de segurança, gerenciamento e escalabilidade. Os recursos de Advanced Management estarão disponíveis se você tiver o Tableau Enterprise.

Observação: o Tableau Advanced Management inclui vários recursos do Tableau Server e duas ferramentas instaladas separadamente: Content Migration Tool do Tableau e Resource Monitoring Tool do Tableau. Para obter mais informações, consulte a [tabela de recursos](#feature_table) posteriormente neste tópico.

## Requisitos da licença Advanced Management

O Advanced Management é licenciado por implantação no Tableau Server, que pode ser com base no número de usuários ou de núcleos. Uma implantação inclui uma instalação de produção licenciada do Tableau Server e duas instalações licenciadas de não produção do Tableau Server, que oferecem suporte à instalação de produção. Para obter mais informações sobre a implantação, consulte a [Documentação do EULA](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172).

- O Advanced Management só pode ser ativado em uma implantação licenciada do Tableau Server. Isso significa que o Tableau Server deve ser ativado pela primeira vez com uma chave válida baseada em usuário ou em núcleo, antes de aplicar a chave do produto Advanced Management. Para obter mais informações sobre como adquirir os recursos do Advanced Management e obter a chave do produto, entre em contato com o gerente de conta.
- Quando a chave do produto estiver ativa e habilitada, você poderá usar todos os recursos incluídos no Advanced Management.
- Quando a chave do produto do Advanced Management for removida ou desativada, você não poderá mais usar os recursos que exigem uma licença válida do Advanced Management. Qualquer dado associado não será excluído. Cada recurso pode ter pequenas diferenças quanto a o que acontece quando a licença expira. Para obter mais informações sobre os recursos individuais, use os links da tabela abaixo.

A tabela a seguir lista os recursos incluídos e exigem uma licença válida do Advanced Management:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Recurso</th><th>Descrição</th><th>Requisitos para utilizar o recurso</th><th>Versão</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/rmt-intro.htm" class="xref">Sobre Resource Monitoring Tool do Tableau</a></td><td>Fornece uma aparência mais abrangente da integridade do <span class="mc-variable Variables.ProductName variable">Tableau Server</span>. Com o <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>, você pode identificar problemas que causam tempos de carregamento lentos, falhas de extração e outros problemas críticos, além de poder ajudá-lo a resolver proativamente os problemas que afetam a experiência do usuário final.</td><td>A instalação do <span class="mc-variable Variables.ProductName variable">Tableau Server</span> que você está monitorando deve ter uma licença do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Disponível em 2019.3 e posteriores.</p><p>O suporte ao Linux foi introduzido na versão 2020.4.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/cmt-intro.htm" class="xref">Sobre Content Migration Tool do Tableau</a></td><td>O <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> fornece uma maneira fácil de copiar ou migrar o conteúdo entre projetos, sites e implantações do Tableau Server. Você pode fazer isso entre projetos, em instalações separadas do Tableau Server (por exemplo, entre uma instância de desenvolvimento e uma instância de produção do Tableau Server) ou entre projetos em uma única instalação do Tableau Server.</td><td><ul><li>A origem do Tableau Server (servidor de onde você está movendo o conteúdo) e o Tableau Server (servidor para onde você está movendo o conteúdo) deve ter uma licença válida do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</li><li>A Content Migration Tool deve ser instalada em uma versão do Microsoft Windows que ofereça suporte para .NET 4.6.1 (Windows 7 ou posterior, Windows Server 2008R2 ou posterior).</li></ul></td><td>Disponível na versão 2019.3 e posterior.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/activity_log_overview.htm" class="xref">Registro de atividade</a></td><td>O Registro de atividades grava eventos de registro na pasta de registros do vizportal no disco rígido local para análise e auditoria adicionais.</td><td><p>O Tableau Server deve ter uma licença válida do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> .</p></td><td>Disponível na versão 2022.3 e posterior.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/server_external_repo.htm" class="xref">Repositório externo do Tableau Server</a></td><td>Permite que você implante o Repositório do Tableau Server externo ao Tableau Server. O repositório do Tableau Server é um banco de dados do PostgreSQL que armazena os dados sobre todas as interações do usuário, atualizações de extração e muito mais.</td><td>O Tableau Server que está usando um repositório externo deve ter uma licença do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Disponível na versão 2019.3 e posterior.</p><p>- AWS compatível com a versão Tableau Server 2019.3 e posterior.</p><p>- Azure compatível com o Tableau Server versão 2020.4 e posterior.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/server_node_roles.htm" class="xref">Gerenciamento de carga de trabalho por meio das funções de nó</a></td><td>Usando as funções de nó, é possível configurar onde certos tipos de cargas de trabalho são processados na instalação do Tableau Server. Os recursos das funções de nó permitem dedicar e dimensionar recursos para cargas de trabalho específicas (ex: atualizações de extração, assinaturas).</td><td>O Tableau Server deve ter uma licença válida do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> .</td><td>Disponível na versão 2019.3 e posterior.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/security_kms.htm" class="xref">Sistema de gerenciamento de chaves do Tableau Server</a></td><td>Fornece a você funcionalidade adicional para configurar o Tableau Server para usar o AWS como KMS para criptografia de extração.</td><td>O Tableau Server deve ter uma licença válida do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> .</td><td><p>Disponível na versão 2019.3 e posterior.</p><p>- AWS compatível com a versão Tableau Server 2019.3 e posterior.</p><p>- Azure compatível com o Tableau Server versão 2021.1 e posterior.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/server_external_filestore_storage.htm" class="xref">Armazenamento de arquivos externo do Tableau Server</a></td><td>Permite que você use armazenamento anexado à rede (NAS) como o Armazenamento de arquivos. Elimina a necessidade de executar o Armazenamento de arquivos localmente no Tableau Server</td><td>O Tableau Server deve ter uma licença válida do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> .</td><td>Disponível na versão 2020.1 e posterior.</td></tr><tr><td>Limites de recursos do Processador em segundo plano do Tableau</td><td>O Gerenciador de Limites de Recursos do Tableau Server rastreia o uso de recursos de segundo plano em relação aos limites de recursos definidos para garantir que os limites de recursos sejam aplicados corretamente.</td><td>O Tableau Server deve ter uma licença válida do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> .</td><td>Disponível na versão 2022.1 e posterior.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/pt-br/server_tsig_overview.htm" class="xref">Tableau Server Independent Gateway</a></td><td>O Tableau Server Independent Gateway permite que você instale um proxy reverso gerenciado pelo Tableau Server em um computador separado. Instale o Independent Gateway em sua DMZ para fornecer segurança para a instalação do seu Servidor e todos os seus dados. O Independent Gateway pode ser usado em uma variedade de configurações e pode ser dimensionado para atender às demandas de conexão do cliente.</td><td>O Tableau Server deve ter uma licença válida do <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> .</td><td>Disponível na versão 2022.1 e posterior.</td></tr></tbody></table>

## Ativação da chave do produto do Advanced Management

A licença do Advanced Management é aplicada a uma instalação do Tableau Server e pode ser usada para instalações baseada em usuário ou em núcleo.

Aqui está uma visão geral rápida sobre como ativar o Advanced Management na instalação do Tableau Server.

Usar a interface da Web do TSM

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850
2. Clique em **Licenciamento** na guia **Configuração**. Clique em **Ativar licença**.
3. Insira ou cole a chave do produto do Advanced Management e clique em **Ativar**.
4. Na página **Registrar**, insira suas informações de registro e clique em **Registrar**.
5. Siga os prompts e reinicie o Tableau Server após a conclusão do registro.
    
    **Observação:** se for uma nova instalação do Tableau Server e você aplicar a chave do Advanced Management antes de aplicar a chave do produto do Tableau Server, você verá um erro. No entanto, você pode continuar a instalação e aplicar a chave do produto do Tableau Server usando as mesmas etapas descritas acima.

Usar a CLI do TSM

1. Abra um prompt de comando como administrador em um nó no cluster do Tableau Server.
2. Execute o seguinte comando com a chave do produto do Advanced Management para ativar a licença:
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **Observação:** se for uma nova instalação do Tableau Server, execute o comando duas vezes, primeiro com a chave do produto do Tableau Server e, em seguida, com a chave do produto do Advanced Management.
3. Aplique as alterações e reinicie o servidor:
    
    `tsm pending-changes apply`

### Quem pode fazer isso

Somente os administradores do servidor podem ativaras chaves de licença do Advanced Management.

## Outros artigos nesta seção