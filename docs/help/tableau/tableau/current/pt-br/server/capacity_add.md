---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd83fd9c406b3ee74721b2d817b8f9bb49daa347b201ee68173b3a9106d2ed3d
title: Adicionar capacidade ao Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/pt-br/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de379bb006ca3b7987a0878a07ff357c8b22cd3de0c10a972331a65dc5bf902f
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar capacidade ao Tableau Server

Talvez seja necessário adicionar capacidade à instalação do Tableau Server para permitir que você aumente o número de usuários (se tiver uma licença baseada em usuário) ou o número de núcleos (se tiver uma licença baseada em núcleo).

O Tableau fornecerá uma nova chave do produto que adiciona capacidade à instalação do Tableau Server existente. É necessário ativar essa chave e usá-la em conjunto com as chaves do produto existentes, para obter a capacidade combinada para a qual você está licenciado. Cada recurso (por exemplo, "Data Management") e tipo de licença (por exemplo, "Explorer") requer uma chave. Para obter mais informações sobre a relação entre chaves e licenças, consulte a [tsm licenses list](https://help.tableau.com/current/server/pt-br/cli_licenses_tsm.htm#TSMLicenseList).

Siga as etapas abaixo para adicionar uma chave de produto ao Tableau Server.

Se o Tableau Server não estiver conectado à Internet, realize uma ativação off-line. Consulte [Ativar o Tableau Server off-line](https://help.tableau.com/current/server/pt-br/activate_off.htm).

**Observação:** se você atualizou para Tableau Server versão 2021.1 ou posterior, você não precisa mais reiniciar o Tableau Server quando adiciona capacidade. Para obter mais informações, consulte [Licenciamento de tempo de inatividade zero](https://help.tableau.com/current/server/pt-br/license_zero_downtime.htm).

1. Se o computador onde estiver executando o Tableau Server tiver sido configurado para se conectar à Internet por meio de um proxy de encaminhamento, siga o procedimento no tópico, [Configurar operações da chave do produto com proxy de encaminhamento](https://help.tableau.com/current/server/pt-br/activate_proxy.htm), antes de continuar.
2. Abra o TSM em um navegador:
    
    `https://<tsm-computer-name>:8850`
3. Clique em Licenciamento na guia Configuração e clique em Ativar licença:
    
    ![Página de configuração de licenciamento que exibe uma lista de licenças do Tableau Server e suas datas de expiração.](/tableau/current/pt-br/server/pt-br/Img/licensing.png)
4. Insira ou cole a nova chave do produto e clique em **Ativar**:
    
    ![Pop-up de ativação de licença com um campo para inserir uma chave de produto do Tableau Server de 20 dígitos.](/tableau/current/pt-br/server/pt-br/Img/license-activate02_tsm.png)
5. Após ativar a licença, você pode ser solicitado a se registrar no Tableau. Na página de Inscrição, insira as informações nos campos e clique em Inscrever.
    
    ![Etapa de registro do assistente de ativação do Tableau Server, com campos obrigatórios para preencher informações de contato, informações da empresa e detalhes regionais.](/tableau/current/pt-br/server/pt-br/Img/install_02_register.png)

1. Se o computador onde estiver executando o Tableau Server tiver sido configurado para se conectar à Internet por meio de um proxy de encaminhamento, siga o procedimento no tópico, [Configurar operações da chave do produto com proxy de encaminhamento](https://help.tableau.com/current/server/pt-br/activate_proxy.htm), antes de continuar.
2. Copie a chave do produto no computador.
3. Execute o seguinte comando:
    
    `tsm licenses activate --license-key <license key>`
4. Após ativar a licença, você pode precisar registrar o Tableau Server. Para fazer isso, crie um arquivo de registro e, em seguida, passe-o como uma opção com o comando `tsm register`.
    
    1. Gere um modelo que você possa editar executando o comando a seguir:
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. Edite o arquivo modelo para criar o arquivo de registro completo.
        
        Aqui está um exemplo de um arquivo de registro no formato obrigatório:
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. Após salvar as alterações no arquivo, passe com a opção `--file` para registrar o Tableau Server:
        
        `tsm register --file /path/to/<registration_file>.json`
        
        Por exemplo:
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`