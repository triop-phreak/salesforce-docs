---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c1e80f61f1de103aca110e841f7af18afb8daa674e31e49d1e608867f1bae9d
title: Antes da instalação
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/desktopdeploy/desktop_deploy_intro.md
canonical_url: https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f317a6305bc5f27f1f291e4a5404c2cc50fd11c69cbfd49b27cc2d1d6df15e87
description: Review system requirements, product keys, and ports before installing Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Antes da instalação

Este artigo fornece uma visão geral das informações que você precisa saber antes de instalar o Tableau Desktop, Tableau Prep Builder, Tableau Reader ou Tableau Public para você ou para outras pessoas em sua organização.

> [!IMPORTANT]
> 
> **Importante:** não instale o Tableau Prep Builder e o Tableau Server no mesmo computador.No entanto, é recomendável instalar o Tableau Prep Builder na mesma máquina que tenha o Tableau Desktop.

## Requisitos do sistema

Você pode instalar o Tableau Desktop, Tableau Prep Builder, Tableau Reader ou Tableau Public em um computador Windows ou Mac.Todos os computadores nos quais você está implantando os produtos Tableau devem atender aos requisitos mínimos do sistema, como sistemas operacionais compatíveis, requisitos de memória e ambientes virtuais compatíveis.

Consulte as especificações técnicas para:

- [Tableau Desktop](https://www.tableau.com/pt-br/products/techspecs#desktop)
- [Tableau Prep](https://www.tableau.com/pt-br/products/techspecs#prep)
- [Tableau Public](https://www.tableau.com/pt-br/products/techspecs#public)
- [Tableau Reader](https://www.tableau.com/pt-br/products/techspecs#reader)

### Suporte Apple Silicon

A partir da versão 2024.2, o Tableau Desktop e o Tableau Prep Builder incluem suporte nativo para Apple Silicon.Antes de implantar os pacotes de instalação do Tableau Desktop ou do Tableau Prep Builder para Apple Silicon, revise os seguintes artigos da base de dados de conhecimento:

- [Suporte nativo do Apple Silicon para Tableau Desktop, Prep, Reader e Public](https://help.salesforce.com/s/articleView?id=002234045&type=1)
- [Alguns conectores de banco de dados estão ausentes na versão Apple Silicon do Tableau Desktop e Prep Builder](https://help.salesforce.com/s/articleView?id=002234044&type=1)
- [As versões Apple Silicon (ARM) e Intel Mac do Tableau Prep Builder não podem ser executadas simultaneamente](https://help.salesforce.com/s/articleView?id=002234043&type=1)

**Observação:** os instaladores do Apple Silicon para Tableau Desktop e Tableau Prep Builder atualmente não oferecem suporte à ativação off-line. Esta funcionalidade está planejada para uma versão futura. Se precisar ativar offline, use os instaladores baseados em Intel.

## Chaves do produto e gerenciamento de licenças

Para implantar o Tableau Desktop ou o Tableau Prep Builder, você precisará adquirir uma licença Creator ou ter uma função de Creator existente no Tableau Server e Tableau Cloud.Para comprar uma licença de criador, consulte [Comprar o Tableau](https://buy.tableau.com/en-us/).

Quando você compra uma licença Creator, ela ativa o Tableau Desktop, o Tableau Prep Builder e inclui uma licença Creator para o Tableau Server ou Tableau Cloud.Após a compra, você receberá um e-mail de boas-vindas com as informações necessárias para baixar e instalar o software.

Se você estiver em um ambiente com Tableau Cloud ou Tableau Server em que gerenciamento de licenças baseadas em logon está sendo usado, consulte [Localizar a chave do produto](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_product_key.htm).[](https://help.tableau.com/current/server/pt-br/license_lblm.htm)

O Tableau fornece várias ferramentas para ajudá-lo a monitorar e gerenciar o licenciamento e o uso em sua organização.Escolha a ferramenta apropriada fornecida pelo Tableau dependendo do que estiver usando: as chaves do produto ou gerenciamento de licenças baseadas em logon, para ajudar a rastrear e gerenciar o licenciamento.Para obter mais informações sobre gerenciamento de licenças, consulte [Gerenciar o uso da licença do Tableau Desktop](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_reporting_admin.htm).

Se você é aluno ou professor, pode solicitar uma licença gratuita de um ano.Para obter mais informações, acesse a página [Programas acadêmicos](https://www.tableau.com/pt-br/academic).

O Tableau Reader, o Tableau Desktop Free Edition e o Tableau Desktop Public Edition são gratuitos e não exigem licença.

## Portas e acesso à internet

O Tableau Desktop, o Tableau Reader, o Tableau Desktop Public Edition e o Tableau Prep Builder foram projetados para operar com acesso à Internet e usar portas comuns (80 e 443).Por exemplo, o Tableau Desktop requer acesso à Internet para carregar visualizações de mapa, carregar páginas da Web em painéis e processar solicitações de licença.

Se o Tableau não tiver acesso direto à Internet, verifique se os domínios necessários podem ser avaliados, e se as configurações de firewall nesse computador e na rede da sua organização estão configuradas para permitir esse acesso à Internet.Seu administrador de rede pode precisar configurar o firewall e o proxy.

Se o domínio de licenciamento estiver bloqueado, o processo de ativação de licenciamento solicita a ativação offline, que precisa de acesso à Internet usando um computador diferente.Se o Tableau Desktop foi ativado off-line, o processo de atualização requer uma chave do produto atualizada.Para obter mais informações, consulte a seção “Ativar o Tableau Desktop off-line (se necessário)” em [Instalar com a interface do usuário](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_download_and_install.htm).

Para obter detalhes, consulte [Endereços, proxies e portas solicitados](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_proxy.htm).

## Ambientes de proxy

O Tableau Prep Builder não oferece suporte a um proxy com autenticação de proxy manual ou de passagem.Consulte [Suporte ao ambiente proxy](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_proxy.htm#proxy).

## Número de versões instaladas

Várias versões do Tableau Desktop e do Tableau Prep Builder podem ser instaladas lado a lado.

Os itens instalados que são compartilhados por cada versão, como ações de tipos de arquivo, entradas do Registro e assim por diante, não têm versão, portanto, são atribuídos à última versão do produto que foi instalado.

É possível desinstalar somente uma versão do Tableau Public por vez.

### Solução de problemas de instalação do Tableau Desktop Free Edition

Se você tentar instalar o Tableau Desktop Free Edition em um computador que anteriormente tinha uma versão licenciada instalada usando gerenciamento de licença baseado em logon (LBLM), talvez não veja a opção para instalar o Free Edition.Neste caso, você precisa desativar o LBLM no seu computador antes de instalar o Tableau Desktop Free Edition.

## Configuração SSL

O Tableau Desktop e o Prep Builder exigem um arquivo de cadeia para se conectar a um Tableau Server habilitado para SSL.Para se conectar a um servidor que use SSL, será necessário verificar se o certificado raiz exigido está instalado no computador em que o Tableau Desktop e o Prep Builder estão instalados.

Para obter mais informações, consulte [Configurar o SMTP](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_ssl.htm).

## Drivers de banco de dados

> [!IMPORTANT]
> 
> **Importante:**Tableau Prep Builder só está disponível em 64 bits.Caso já tenha drivers de 32 bits instalados, instale a versão de 64 bits desses drivers para se conectar aos seus dados com o Tableau Prep Builder.

O Tableau usa os conectores para se conectarem a bancos de dados diferentes e alguns conectores necessitam de drivers para se comunicar com esses bancos de dados.Em relação aos drivers, a abordagem mais fácil é instalar o Tableau e, em seguida, tentar se conectar aos dados.

O Tableau informa o usuário na primeira tentativa de conexão ao exibir uma caixa de diálogo como esta:

![Alerta informando que o usuário precisa baixar um driver para usar o conector.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/NeedDriver.PNG)

Se esse erro aparecer, clique no botão Download de driver para ir até a página [Download de drivers](http://www.tableau.com/pt-br/support/drivers) no site do Tableau.Siga as instruções para o seu conector obter o driver necessário.

O Tableau Prep Builder requer um driver específico para se conectar a um banco de dados da Oracle.Para baixar o driver correto, na página [Download do driver](https://www.tableau.com/pt-br/support/drivers#oracle), vá até o final da página e localize o driver do **Tableau Prep Builder: <_versão_\>** para instalá-lo.

Para obter mais informações sobre os diferentes conectores compatíveis com o Tableau Desktop, consulte [Exemplos do conector](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#exampleconnections_overview.htm) na ajuda.

## Compatibilidade

É possível que você enfrente problemas de compatibilidade ao tentar compartilhar arquivos entre versões diferentes do Tableau Desktop e entre o Tableau Desktop, o Tableau Server e o Tableau Cloud.Certifique-se de que a versão do Tableau Desktop que está instalando e as atualizações subsequentes sejam compatíveis com a versão do Tableau Server usada.Por exemplo, você não poderá publicar no Tableau Server com o Tableau Desktop se estiver usando uma versão do Tableau Desktop mais recente que a versão do Tableau Server.

Para obter mais informações, consulte [Compatibilidade com a versão do Tableau](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_version_compat_top.htm).

## Gerenciamento de atualizações (somente Tableau Desktop)

Por padrão, o Tableau Desktop instala versões de ponto (manutenção) quando são disponibilizadas.

Se você deseja ter mais controle sobre qual versão do Tableau Desktop está instalada para usuários, é possível desativar o recurso de atualização do produto para os seus usuários.Você também pode controlar a atualização de versão do Tableau Desktop de seus usuários.

Você pode desativar as atualizações de produto para cada Tableau Desktop durante o processo de instalação na página de personalização do instalador (Windows) ou incluindo uma opção de linha de comando.Isso também desativa o recurso Verificar atualizações do produto, que permite aos usuários verificar e instalar as atualizações de manutenção mais recentes do Tableau Desktop a qualquer momento.Se o Tableau Desktop já está instalado, você pode implantar uma atualização de registro (ou .plist, para Mac) para clientes atuais do Tableau Desktop a fim de gerenciar atualizações.

Para obter mais informações sobre como controlar as atualizações de produto para os seus usuários, consulte [Controlar as atualizações de produtos para Tableau Desktop](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_product_updates_admin.htm).

## Gerenciamento de recuperação de arquivos

Em caso de falha, o Tableau Desktop e o Tableau Prep Builder criam e salvam automaticamente uma versão recuperada do seu trabalho em andamento.

O Tableau Desktop salva automaticamente as pastas de trabalho do usuário em intervalos de poucos minutos e salva a versão recuperada da pasta de trabalho no mesmo local do arquivo original ou na pasta Meu repositório do Tableau/Pastas de trabalho como um arquivo de Recuperação de pastas de trabalho do Tableau (.twbr).Novas pastas de trabalho são salvas com o nome "Pasta1" mais uma ID numérica.

O Tableau Prep Builder (versão 2020.3.3 e posteriores) salva automaticamente o arquivo de fluxo toda vez que é modificado.Em caso de falha ou desligamento inesperado, a versão recuperada do arquivo é armazenada na pasta Meu repositório do Tableau Prep/Fluxos recuperados com o mesmo nome, como um arquivo de Recuperação de fluxos do Tableau (.tflr).Os novos fluxos são salvos com o nome "Flow1".

O recurso de recuperação de arquivos é habilitado por padrão.Os usuários do Tableau Desktop podem habilitar ou desabilitar essa opção no menu Ajuda em Configurações e desempenho > Habilitar o salvamento automático.Caso queira desabilitar esse recurso durante a instalação, é possível alterar as configurações da propriedade `AUTOSAVE`.Nesse caso, a opção Habilitar salvamento automático do menu ficará indisponível para o usuário.

Os usuários do Tableau Prep Builder não podem desativar e ativar esse recurso.Em vez disso, os administradores podem desabilitar o recurso durante a instalação, alterando a configuração da propriedade `AUTOSAVE`.

Esse recurso também pode ser desativado para o Tableau Desktop e para o Tableau Prep Builder por um administrador, após a instalação.Para obter mais informações, consulte [Desativar recuperação de arquivos](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_setting_changes.htm#autosave_off).

## Outros artigos nesta seção