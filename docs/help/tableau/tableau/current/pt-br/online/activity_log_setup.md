---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b608666db9ce40af4f5c8ef5bf81e5f6e1cdfdbd6fdcf9763628ab38ff413b64
title: Configurar registro de atividades
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/pt-br/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43f7e8dc3e4715a6629d246107017f6483a883159e6f050dc4589773ce697269
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Configurar registro de atividades

> [!TIP]
> 
> **Importante:** entre 16 e 31 de março de 2026, o recurso Registro de atividade no Tableau Cloud migrou para o Hyperforce.Para obter detalhes sobre as atualizações de política necessárias e novas estruturas de pastas, consulte [Sobre a migração do Hyperforce](#hyperforce-migration).

O registro de atividades contém eventos detalhados para sua implantação do Tableau que você pode usar para conformidade, monitoramento e auditoria.Você deve concluir as etapas a seguir para usar o registro de atividades.

## Pré-requisitos

Para usar o Registro de atividade, você deve ter o seguinte:

- Tableau Cloud com Advanced Management
- Conta da Amazon Web Services (AWS)
- Bucket do Amazon Simple Storage Service (S3) para receber dados
    
    - Você criará um bucket do Amazon S3 como parte do processo de configuração.O Amazon S3 é atualmente a única opção com suporte para uma integração direta de sincronização de armazenamento em nuvem.
    - Você deve criar o bucket do Amazon S3 na mesma região da AWS em que seuTableau Cloud site está hospedado.Para obter mais informações sobre locais de dados, consulte [Segurança na nuvem](https://help.tableau.com/current/online/pt-br/to_security.htm#data-location) e [Endereços IP para autorização do provedor de dados](https://help.tableau.com/current/online/pt-br/to_keep_data_fresh.htm#safelist).
        
        **Importante:** os pods na região Europa - Irlanda estão foram transferidos para a região Europa - Alemanha como parte da migração do Tableau Cloud para o Hyperforce.Se o seu site estiver em um pod Europa - Irlanda, você precisará reconfigurar o Activity Log para usar um bucket AWS S3 na nova região, Europa - Alemanha.Para obter mais informações, consulte [Mudança de região da AWS para sites na Europa - Pods da Irlanda](#hyperforce) abaixo.
- Chave do AWS Key Management Service (KMS) de única região para o bucket do Amazon S3 que você cria durante a configuração.

## Sobre a migração do Hyperforce

Em março de 2026, o recurso Registro de atividade migrou para o Hyperforce para aprimorar a conformidade e melhorar a segurança, a privacidade e a disponibilidade regional.Essa alteração de infraestrutura moveu o Registro de atividades para uma arquitetura regional, o que requer o uso de funções do IAM específicas da região para a entrega de registros.

### Requisitos da política

As políticas do S3, do serviço de gerenciamento de chaves e da VPC exigem a função e o ID do IAM específicos da região em que seu site está hospedado.Esses valores do Hyperforce específicos da região substituem a função anterior do IAM do Tableau (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) e o ID (`AROAQ4OMZWJUBZG3DRFW5`).Use a tabela [Mapeamento de função por região](#role-mapping-by-region) para localizar os valores corretos para seu site.

Para obter mais informações sobre a migração, consulte [Alterações no Registro de atividade do Tableau Cloud devido à migração para o Hyperforce](https://help.salesforce.com/s/articleView?id=005232922&type=1) na Ajuda do Salesforce.

### Estrutura de pastas

A migração para o Hyperforce atualizou a organização dos arquivos de eventos em buckets do S3 para uma hierarquia baseada na data e hora em que os eventos foram processados.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>Antes da migração</th><th>Após a migração</th></tr><tr><th>Padrão de armazenamento</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>Exemplo de caminho do S3</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### Atributos de eventos

Os eventos do registro de atividades registrados no Hyperforce incluem o atributo `eventProcessedTime`.Este atributo representa o carimbo de data/hora aproximado de quando o evento ficou disponível no Registro de atividade.Para obter mais informações, consulte [Referência do tipo de evento de site do registro de atividades](https://help.tableau.com/current/online/pt-br/activity_log_schema.htm).

## Etapa 1.Criar uma conta da AWS

Se você ainda não tiver uma conta da Amazon Web Services (AWS), poderá [se inscrever para uma conta](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email) da AWS no site da AWS.

## Etapa 2.Criar um bucket do Amazon S3 e configurar permissões

1. Crie um bucket do Amazon S3 para receber seus dados de registro.Para obter mais informações, consulte [Criação de um bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) no site da AWS.
2. Configure o bucket do Amazon S3 com as seguintes definições:
    
    1. Em Propriedade do objeto, selecione ACLs desabilitadas (recomendado).Isso garante que o proprietário do bucket seja o proprietário de todos os objetos gravados nele.
    2. Em Histórico de revisões do bucket, selecione Ativar .O histórico de revisões do bucket deve ser habilitado para replicar objetos.
    3. Em Criptografia padrão, selecione Ativar.
    4. Escolha AWS Key Management Service (SSE-KMS).
    5. Escolha Inserir ARN de chave do KMS da AWS.
    6. Clique no botão Criar chave que aparece para criar uma nova chave do Key Management Service (KMS) da AWS.
        
        **Observação:** as chaves multirregionais do KMS não são compatíveis.
    7. Selecione tipo de Chave simétrica e Uso de chave criptografada e descriptografada.
    8. Nomeie a chave com um alias e clique até a página Revisão.
    9. Adicione esta instrução à Lista de instruções da política de chaves.Use a tabela [Mapeamento de função por região](#role-mapping-by-region) para localizar sua função específica de região e, em seguida, substitua `HYPERFORCE-IAM-ROLE`.
        
        {
            "Sid": "AllowTableauS3ReplicationSourceRoleToUseTheKey",
            "Effect": "Allow",
            "Principal": {
                "AWS": \[
                    "HYPERFORCE-IAM-ROLE"
                \]
            },
            "Action": \[
                "kms:GenerateDataKey",
                "kms:Encrypt"
            \],
            "Resource": "\*"
        }
        
        **Observação:** essa instrução permite que a função de IAM do Hyperforce criptografe os objetos colocados no bucket do Amazon S3.Para obter mais informações, consulte [Como usar a criptografia do lado do servidor com chaves KMS do AWS (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html) no site da Web da AWS.
        
        - “kms:GenerateDataKey” é usado para gerar uma chave de dados para criptografar réplicas de objetos.
        - “kms:Encrypt” é usado para criptografar réplicas de objetos criadas no bucket do S3 de destino.
        - “Recurso”: “\*” concede permissão para a chave KMS somente para a função de replicação e não permite que a função eleve suas permissões.
    10. Clique em Concluir para criar a chave KMS.
    11. Clique em Criar bucket para criar o bucket do Amazon S3.
3. Atualize as permissões na política de bucket do Amazon S3.

1. Abra o bucket do Amazon S3 e clique na guia permissões.
2. Localize a seção Política de bucket e clique em Editar.
3. Adicione esta instrução à Lista de instruções da política de bucket.
    
    - Substitua `S3-BUCKET-NAME` pelo nome do bucket.
    - Use a tabela [Mapeamento de função por região](#role-mapping-by-region) para localizar sua função específica de região e, em seguida, substitua `HYPERFORCE-IAM-ROLE`.
    
    {
        "Sid": "TableauS3ReplicationRoleAccess",
        "Effect": "Allow",
        "Principal": {
            "AWS": \[
                "HYPERFORCE-IAM-ROLE"
            \]
        },
        "Action": \[
            "s3:ReplicateObject",
            "s3:ReplicateDelete"
        \],
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \]
    }
    
    **Observação:** essa instrução permite que a função de IAM do Hyperforce replique objetos no bucket.Para obter mais informações, consulte [Conceder permissões quando os buckets de origem e destino pertencem a diferentes contas da AWS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct) no site da Web da AWS.
    
    - Usar "\*" e "<path>/\*" concede acesso a todos os prefixos no bucket e caminho especificados no bucket.
    - As permissões "s3:ReplicateObject" e "s3:ReplicateDelete" são as permissões mínimas necessárias para replicar objetos e excluir marcadores com êxito.
4. Opcional.Se o seu bucket de destino tiver uma política que restrinja o acesso por meio de um endpoint Amazon Virtual Private Cloud (VPC), você deverá alterar a política do bucket além do TableauS3ReplicationRoleAccess que acabou de adicionar.Para obter mais informações, consulte [Como faço para permitir que apenas endpoints VPC ou endereços IP específicos acessem meu bucket do Amazon S3?](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/) no site da Web da AWS.
    
    Se a política de bucket atual contiver uma restrição de VPC como esta:
    
    {
        "Sid": "Restricted VPC Access",
        "Effect": "Deny",
        "Principal": "\*",
        "Action": "s3:\*",
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \],
        "Condition": {
            "StringNotEquals": {
                "aws:SourceVpc": "vpc-<ID>"
            }
        }
    }
    
    Em seguida, edite a lista “Condição”.Use a tabela [Mapeamento de função por região](#role-mapping-by-region) para localizar sua função e ID de função específicos de região e, em seguida, substitua `HYPERFORCE-IAM-ROLE` e `HYPERFORCE-IAM-ROLE-ID`.
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    A política editada deve ter esta aparência:
    
    {
        "Sid": "Restricted VPC Access",
        "Effect": "Deny",
        "Principal": "\*",
        "Action": "s3:\*",
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \],
        "Condition": {
            "StringNotLike": {
                "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
            },
            "ArnNotLike": {
                "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
            },
            "StringNotEquals": {
                "aws:SourceVpc": "vpc-<ID>"
            }
        }
    }
    
    Esta política permite explicitamente que a função de IAM do Hyperforce seja ReplicateObject e ReplicateDelete.Também exclui a função da instrução de negação de VPC explícita existente.
5. Clique em Salvar alterações.

## Mapeamento de função por região

Use esta tabela para localizar sua função e seu ID específicos de região ao configurar as políticas S3, KMS e VPC.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">Local</th><td><b>Região do Hyperforce</b></td><td style="font-weight: bold;">Pod (<b>nome do pod</b>)</td><td><b>Função de IAM do Hyperforce</b></td><td><b>ID da função de IAM do Hyperforce</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Ásia-Pacífico</td><td><p>Austrália</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>Índia</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>Indonésia</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>Japão</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>Singapura</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>Coreia do Sul</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canadá</td><td><p>Quebec</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europa</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Alemanha</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>Suíça</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">Reino Unido</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Estados Unidos - Oeste</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oregon</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Estados Unidos - Leste</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virgínia</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## Etapa 3.Configurar Tableau Cloud

1. Navegue até o site do Tableau.
2. Na página Configurações do seu site, selecione a guia Integrações.
3. Na seção Registro de atividades , selecione o botão Ativar.
4. Na caixa de diálogo Configurar conexão, insira estas informações:
    
    1. Na caixa Número da conta da AWS, insira o número da conta da AWS de 12 dígitos.Este é o número da conta da AWS associado ao seu local de bucket do Amazon S3.
    2. Na caixa Nome do bucket do S3, insira o nome do bucket do Amazon S3 em que os arquivos de Registro de atividade serão entregues.Este é o bucket do Amazon S3 que você criou na [Etapa 2.Criar um bucket do Amazon S3 e configurar permissões](#Step2CreateS3Bucket).Ele deve ser um nome válido de acordo com os requisitos de nome de bucket da AWS.
    3. Na caixa ARN da chave KMS, insira o nome de recurso da Amazon (ARN) da chave KMS que você criou na [Etapa 2.Criar um bucket do Amazon S3 e configurar permissões](#Step2CreateS3Bucket).[Etapa 2.Criar um bucket do Amazon S3 e configurar permissões](#Step2CreateS3Bucket).O número da conta no ARN deve corresponder ao número de conta da AWS fornecido e ter um formato válido (ou seja, arn:aws:kms:_<region>_:_<account-id>_:key/_<key-id>_).
5. Clique em Enviar.
    
    A coluna de status da conexão mostrará Em andamento conforme o sistema tenta replicar um arquivo de texto para o bucket do Amazon S3 de destino para testar a conexão.
    
    Depois que o arquivo for replicado com sucesso para o bucket do Amazon S3 de destino, a coluna de status da conexão indicará Verificação pendente e exibirá um widget para inserir “Tentar conteúdo do arquivo”.Talvez seja necessário atualizar a página para ver as atualizações.

## Verificar a replicação do arquivo de segurança

1. Vá para o bucket do Amazon S3 de destino e localize a pasta que começa com siteLuid (o restante do nome é o identificador exclusivo do site).
2. Encontre o arquivo de texto chamado `SECURITY_VERIFICATION_FILE.txt`.
3. Baixe e abra o arquivo de texto.
4. Copie o conteúdo dentro do arquivo.
5. Retorne à página Configurações e cole o conteúdo do texto no campo de entrada Conteúdo do arquivo de texto e clique em Enviar.
6. Se o conteúdo enviado estiver correto, o status da conexão muda para Ativo.O registro de atividades agora está habilitado e os dados começarão a ser replicados para o bucket do Amazon S3 de destino.
7. Se o conteúdo enviado estiver incorreto, uma mensagem de erro será exibida.Verifique se o conteúdo foi copiado corretamente sem caracteres ou espaços extras.

## Solução de problemas

### O arquivo de verificação de segurança não aparece?

- O arquivo pode levar até 15 minutos para aparecer no bucket do Amazon S3 de destino devido às limitações do Amazon S3.
    
    Se o status da conexão disser "Em andamento", o arquivo ainda está tentando replicar.Para obter mais informações, consulte [Solução de problemas de replicação](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html) no site da AWS.
- Um status de conexão com Falha significa que o arquivo não pôde ser replicado com êxito.
    
    Confirme se as permissões na política de bucket do Amazon S3 e na política de chaves do AWS Key Management Service (KMS) contêm as instruções apropriadas.Para obter mais informações, consulte os tópicos a seguir no site da AWS.
    
    - [Solução de problemas de replicação](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [Como configurar a replicação quando os buckets de origem e destino pertencem a contas diferentes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [Configurei a replicação entre meus buckets, mas os novos objetos não estão sendo replicados.Como posso solucionar isso?](https://help.tableau.com/current/online/pt-br/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=To troubleshoot objects that aren,object to the source bucket.>)

### Outras configurações necessárias para que os arquivos de registro alcancem o bucket do Amazon S3

- O bucket do Amazon S3 tem o Controle de versão do bucket habilitado (em Propriedades > Controle de versão do bucket).
- O bucket do Amazon S3 tem Bloquear todo o acesso público habilitado (em Permissões > Bloquear acesso público \[configurações de bucket\] ).
- O bucket do Amazon S3 tem as seguintes permissões de ACL apenas para “Proprietário do bucket” (em Permissões > Lista de controle de acesso \[ACL\]):
    
    - Objetos: listar, escrever
    - ACL de bucket: ler, escrever
- A política de permissões de chave KMS contém a instrução na [Etapa 2.Criar um bucket do Amazon S3 e configurar permissões](#Step2CreateS3Bucket), etapa 2. i. (em Propriedades > Criptografia padrão, clique no ARN em ARN da chave AWS KMS para acessar a política de chaves KMS).
- O bucket do Amazon S3 tem criptografia padrão habilitada e chave de bucket habilitada (em Propriedades > Criptografia padrão).
- A política de permissões de bucket do Amazon S3 (em Permissões > Política do bucket) corresponde exatamente àquela nas instruções.Certifique-se de ter substituído o valor de exemplo “S3-BUCKET-NAME” pelo bucket do Amazon S3 que você acabou de criar.

### Mudança de região da AWS para sites na Europa - Pods da Irlanda

Entre agosto de 2024 e março de 2025, os sites do Tableau Cloud foram migrados para o [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) do Salesforce.Como parte da migração, os pods na região Irlanda foram movidos região Alemanha.Se o seu site estiver em um pod na região Irlanda, você precisará reconfigurar o Registro de atividades para usar um bucket AWS S3 na nova região, Alemanha.