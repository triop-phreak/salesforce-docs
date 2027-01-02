---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b549b661526039f4e6bdd8f118df2d1d5903d56321df995fa2b6f35a9884763
title: Fazer logon na interface do usuário na Web do Tableau Services Manager
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server/pt-br/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 765343db01f91c136cd086efa8a8a21134195974efae869f4d77cb333e78d429
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[Pular para o conteúdo principal](#main-content)

# Fazer logon na interface do usuário na Web do Tableau Services Manager

Esse tópico explica como fazer logon na interface do usuário na Web do Tableau Server. As páginas de Web do TSM são usadas para definir as configurações do Tableau Server, como autenticação do usuário, processos de servidor, armazenamento em cache, entre outras configurações relacionadas ao servidor. Além disso, é possível configurar o TSM a partir do shell de uma linha de comando. Consulte [Referência da linha de comando tsm](https://help.tableau.com/current/server/pt-br/tsm.htm).

> [!IMPORTANT]
> 
> **Importante:** o logon no TSM _não_ é o mesmo que o para entrar no Tableau Server. O TSM é usado para configurar o servidor e requer uma conta com privilégios administrativos no computador que executa o TSM. Dependendo de como sua empresa está organizada, o administrador do TSM pode ser um usuário que não tem uma conta do Tableau Server. Um administrador do Tableau Server tem acesso a páginas administrativas para criação e edição de sites, usuário, produto e outras tarefas relacionadas ao usuário. Para obter informações sobre o logon no Tableau Server como um administrador, consulte [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server/pt-br/sign_in_server_admin.htm).

Se você usa o Tableau Desktop e quer fazer logon no Tableau Server para publicar ou acessar conteúdo e fontes de dados, consulte [Fazer logon no Tableau Server do Desktop](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm).

## Requisitos

- A conta usada para fazer logon no TSM deve ter autorização para fazer alterações no computador local no qual o Tableau Server está instalado.
    
    Como padrão, a conta usada para fazer logon no TSM deve ser um membro do grupo de administradores o computador Windows no qual o Tableau Server está instalado. Como alternativa, você pode especificar um grupo do Windows para administração TSM. Consulte [Configurar um grupo de administração do TSM personalizado](https://help.tableau.com/current/server/pt-br/security_tsm_admin_group.htm).
- Se você estiver executando uma implantação distribuída do Tableau Server, insira o nome do host ou o endereço IP do computador com o nó inicial em execução. As credenciais inseridas devem ter acesso administrativo ao computador que está executando o nó inicial, conforme especificado acima.
- Especifique um protocolo HTTPS na URL do servidor. O Tableau Server instala um certificado autoassinado como parte do processo de instalação. Sendo assim, o protocolo deve ser especificado como `https`. Para obter mais informações sobre o certificado autoassinado e a confiança de certificado para conexões TSM, consulte [Conexão de clientes do TSM](https://help.tableau.com/current/server/pt-br/tsm_overview.htm#Connecti).
- Especifique a porta da interface do usuário na Web do TSM (`8850`) na URL.
- Se você estiver executando um firewall local, abra a porta 8850.
- Você deve especificar o nome do host ou o endereço IP do computador que está executando o TSM. Caso tenha configurado uma solução de balanceamento de carga ou proxy na frente do Tableau Server, não especifique o balanceador de carga ou o endereço de proxy.
- Como prática recomendada de segurança, não exponha a porta TSM (por padrão, `8850`) para a internet.

## Fazer logon na interface do usuário na Web do TSM

1. Abra um navegador e insira a URL do Tableau Server, em seguida anexe a porta dedicada da interface do usuário na Web do TSM.
    
    Aqui estão alguns exemplos de como a URL pode ser:
    
    `https://localhost:8850/` (se estiver trabalhando diretamente no computador do servidor)
    
    `https://MarketingServer:8850/` (se você souber o nome do servidor)
    
    `https://10.0.0.2:8850/` (se você souber o endereço IP do servidor)
2. Na página de logon exibida, insira o nome de usuário e a senha do administrador.
    
    **Observação**: o Tableau Server cria e configura um certificado autoassinado durante o processo de instalação. Esse certificado é usado para criptografar o tráfego para a interface do usuário da Web no TSM. Como é um certificado autoassinado, o navegador não confiará nele por padrão. Se estiver entrando na interface do usuário na Web do TSM de um computador remoto (ou seja, fora do cluster do Tableau), seu navegador exibirá um aviso sobre a confiabilidade do certificado antes de permitir que se conecte.
    
    ![página de logon do Tableau Services Manager. requer conta com direitos administrativos locais](/tableau/current/pt-br/server/pt-br/Img/login-tsm-gui.png)