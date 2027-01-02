---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da630364b9d3d19045be686504b7444cd6c7d3c63274bc37fbc16134fcf974ac
title: Sobre Advanced Management
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/pt-br/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e3c1689628cc19d683950d9adfe646a9d814a4f122ee166b091c4aa2cc8db6a
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Sobre o Tableau Advanced Management no Tableau Cloud

**Importante:** a partir de 16 de setembro de 2024, o Advanced Management não estará mais disponível como uma opção complementar independente. Os recursos do Advanced Management só estarão disponíveis se você o adquiriu anteriormente ou se você comprar determinadas edições de licença: Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponível para Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponível para Tableau Server).

O Tableau Advanced Management é uma coleção de recursos projetados para fornecer recursos aprimorados de segurança, gerenciamento e escalabilidade para a implantação do Tableau Cloud.

## Licenciamento do Advanced Management

O Advanced Management é licenciado por implantação no Tableau Cloud como parte do Tableau Enterprise, do Tableau Cloud+ ou do pacote Tableau+.

- Advanced Management pode ser usado com uma implantação do Tableau Cloud. Para obter mais informações sobre como adquirir o Advanced Management para uma implantação existente do Tableau Cloud, entre em contato com o gerente de conta.
- Se o Advanced Management for removido ou desativado da implantação, você não poderá mais usar os recursos associados ao Advanced Management.

## Tabela de recursos

A tabela a seguir lista os recursos incluídos e exigem uma licença válida do Advanced Management:

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Recurso</th><th>Descrição</th><th>Requisitos para utilizar o recurso</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td>O <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> fornece uma maneira fácil de copiar ou migrar o conteúdo entre projetos do Tableau Server na sua implantação do <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.<p>Para obter mais informações, consulte <a href="https://help.tableau.com/current/online/pt-br/cmt-intro.htm" class="xref">Sobre Content Migration Tool do Tableau</a>.</p></td><td><ul><li>A <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> deve ser instalada em uma versão do Microsoft Windows que ofereça suporte para .NET 4.6.1 (Windows 7 ou posterior, Windows Server 2008R2 ou posterior).</li></ul></td></tr><tr><td>Registro de atividade</td><td>O registro de atividade mostra eventos no nível do locatário e do site para auditoria e análise adicionais. Dependendo do evento que deseja revisar, os dados de registro são acessados usando a API REST do Tableau Cloud Manager (TCM) ou o Amazon Simple Storage Service (S3). Os dados são atualizados em menos de 15 minutos e têm até 365 dias de retenção.<p>Para obter mais informações, consulte <a href="https://help.tableau.com/current/online/pt-br/activity_log_overview.htm" class="xref">Registro de atividade</a>.</p></td><td><ul><li><p>API REST do TCM: requer um usuário do Tableau com uma função de administrador de nuvem e um cliente capaz de fazer chamadas de API. Para obter mais informações, consulte <a href="https://help.tableau.com/current/api/cloud-manager/pt-br/index.html" target="_blank">Visão geral da API REST do TCM</a>.</p></li><li><p>Amazon S3: requer uma conta do Amazon Web Services (AWS), um bucket do Amazon S3 para receber dados e uma chave do serviço de gerenciamento de chaves do AWS. Para obter mais informações, consulte <a href="https://help.tableau.com/current/online/pt-br/activity_log_setup.htm" class="xref">Configurar registro de atividades</a>.</p></li></ul></td></tr><tr><td>Retenção de dados de Informações administrativas</td><td>As fontes de dados das Informações administrativas retêm até 365 dias de dados do site.<p>Para obter mais informações, consulte <a href="https://help.tableau.com/current/online/pt-br/adminview_insights.htm" class="xref">Usar as Informações administrativas para criar Exibições personalizadas</a>.</p></td><td>&nbsp;</td></tr><tr><td>Chaves de criptografia gerenciadas pelo cliente</td><td>As chaves de criptografia gerenciadas pelo cliente oferecem um nível extra de segurança, permitindo que você criptografe as extrações de dados do seu site com uma chave específica do site gerenciada pelo cliente. Para obter mais informações, consulte <a href="https://help.tableau.com/current/online/pt-br/to_customer_managed_encryption_keys.htm" class="xref">Chaves de criptografia gerenciadas pelo cliente</a> .</td><td>&nbsp;</td></tr><tr><td>Capacidade do site aumentada</td><td>Com <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> você obtém os seguintes aumentos de capacidade para seus sites licenciados:<ul><li>Armazenamento de até 5 terabyte (TB)</li><li>Tamanho do arquivo sugerido de 25 gigabytes (GB)</li></ul><p>Para obter mais informações sobre a capacidade do site, consulte <a href="https://help.tableau.com/current/online/pt-br/to_site_capacity.htm" class="xref">Capacidade do Tableau Cloud</a>.</p></td><td>&nbsp;</td></tr></tbody></table>

## Outros artigos nesta seção