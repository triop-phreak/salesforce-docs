---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c1355310149aed7b00b430c8db8a8808ebb0d35efd37a7272c05c303ce8b03a
title: Impostare il log attività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/it-it/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35b754679598379c8a4b0e2446795a0d0cd1a6055bfbd4225ca590723664ad5b
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Impostare il log attività

> [!TIP]
> 
> **Importante:** tra il 16 e il 31 marzo 2026, è stata eseguita la migrazione della funzionalità Log attività in Tableau Cloud su Hyperforce.Per informazioni dettagliate sugli aggiornamenti dei criteri richiesti e sulle nuove strutture delle cartelle, consulta [Informazioni sulla migrazione a Hyperforce](#hyperforce-migration).

Il log attività contiene eventi dettagliati per la distribuzione di Tableau che puoi utilizzare per la conformità, il monitoraggio e il controllo.È necessario completare i seguenti passaggi per utilizzare il log attività.

## Prerequisiti

Per utilizzare lo strumento del log attività, devi disporre di tutti gli elementi seguenti:

- Tableau Cloud con Advanced Management
- Account Amazon Web Services (AWS)
- Bucket Amazon Simple Storage Service (S3) per la ricezione dei dati
    
    - Creerai un bucket Amazon S3 come parte del processo di configurazione.Amazon S3 è attualmente l’unica opzione supportata per un’integrazione diretta con l’archiviazione cloud tramite sincronizzazione.
    - Devi creare il bucket Amazon S3 nella stessa regione AWS in cui il tuo sito Tableau Cloud è ospitato.Per ulteriori informazioni sulle posizioni dei dati, vedere [Sicurezza nel cloud](https://help.tableau.com/current/online/it-it/to_security.htm#data-location) e [Indirizzi IP per l’autorizzazione del provider di dati](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm#safelist).
        
        **Importante:** i pod nella regione Europa - Irlanda sono stati spostati nella regione Europa - Germania nell’ambito della migrazione di Tableau Cloud a Hyperforce.Se il tuo sito risiedeva in un pod Europa - Irlanda, dovrai riconfigurare il log attività in modo da utilizzare un bucket AWS S3 nella nuova regione Europa - Germania.Per maggiori informazioni, consulta [Cambiamento della regione AWS per i siti nei pod Europa-Irlanda](#hyperforce) riportato di seguito.
- Chiave AWS - Chiave KMS (Key Management Service) valida per una singola regione per il bucket Amazon S3 creata durante la configurazione.

## Informazioni sulla migrazione a Hyperforce

A marzo 2026, è stata eseguita la migrazione della funzionalità Log attività su Hyperforce per garantire una maggiore conformità e migliorare la sicurezza, la privacy e la disponibilità a livello regionale.In seguito a questa modifica dell’infrastruttura, la funzionalità Log attività è stata spostata su un’architettura regionale, che richiede l’uso di ruoli IAM specifici per la regione per la distribuzione dei log.

### Requisiti dei criteri

Con i criteri S3, del servizio di gestione chiavi e VPC è richiesto il ruolo IAM e l’ID specifici della regione in cui è ospitato il tuo sito.Questi valori Hyperforce specifici per regione sostituiscono il precedente ruolo IAM (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) e l’ID (`AROAQ4OMZWJUBZG3DRFW5`) di Tableau.Utilizza la tabella [Mapping dei ruoli per regione](#role-mapping-by-region) per trovare i valori corretti per il tuo sito.

Per maggiori informazioni sulla migrazione, consulta [Modifiche a Log attività di Tableau Cloud a seguito della migrazione ad Hyperforce](https://help.salesforce.com/s/articleView?id=005232922&type=1) (in inglese) nella Guida di Salesforce.

### Struttura delle cartelle

In seguito alla migrazione a Hyperforce, l’organizzazione dei file di eventi nei bucket S3 è stata aggiornata secondo una gerarchia basata sulla data e sull’ora di elaborazione degli eventi.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>Prima della migrazione</th><th>Dopo la migrazione</th></tr><tr><th>Modello di archiviazione</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>Percorso S3 di esempio</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### Attributi degli eventi

Gli eventi di Log attività registrati su Hyperforce includono l’attributo `eventProcessedTime`.Questo attributo rappresenta il timestamp approssimativo del momento in cui l’evento è diventato disponibile in Log attività.Per maggiori informazioni, consulta [Informazioni di riferimento sui tipi di eventi sito del log attività](https://help.tableau.com/current/online/it-it/activity_log_schema.htm).

## Fase 1.Creare un account AWS

Se non disponi già di un account Amazon Web Services (AWS), puoi [registrarti per un account AWS](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email) sul sito Web di AWS.

## Fase 2.Creare un bucket Amazon S3 e impostare le autorizzazioni

1. Crea un bucket Amazon S3 per ricevere i tuoi dati dei log.Per maggiori informazioni, consulta [Creare un bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) sul sito Web di AWS.
2. Configura il bucket Amazon S3 con le seguenti impostazioni:
    
    1. In Proprietà oggetto, seleziona ACL disabilitati (consigliato).Ciò garantisce che il proprietario del bucket sia il proprietario di tutti gli oggetti scritti su di esso.
    2. In Controllo delle versioni del bucket, seleziona Abilita.Il controllo delle versioni del bucket deve essere abilitato per replicare gli oggetti.
    3. In Crittografia predefinita, seleziona Abilita.
    4. Scegli AWS Key Management Service (SSE-KMS).
    5. Scegli Inserisci l’ARN della chiave AWS KMS.
    6. Fai clic sul pulsante Crea chiave visualizzato per creare una nuova chiave AWS Key Management Service (KMS).
        
        **Nota:** le chiavi KMS per più regioni non sono supportate.
    7. Seleziona il tipo Chiave simmetrica e Crittografa e decrittografa l’utilizzo della chiave .
    8. Assegna un nome alla chiave con un alias, quindi fai clic fino alla pagina Verifica.
    9. Aggiungi questa istruzione all’elenco delle istruzioni del criterio della chiave.Utilizza la tabella [Mapping dei ruoli per regione](#role-mapping-by-region) per trovare il ruolo specifico della regione, quindi sostituisci `HYPERFORCE-IAM-ROLE`.
        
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
        
        **Nota:** questa istruzione consente al ruolo IAM di Hyperforce di crittografare gli oggetti inseriti nel bucket Amazon S3.Per maggiori informazioni, consulta [Utilizzo della crittografia lato server con chiavi AWS KMS (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html) (in inglese) sul sito Web di AWS.
        
        - "kms:GenerateDataKey" viene utilizzato per generare una chiave dati per crittografare le repliche di oggetti.
        - "kms:Encrypt" viene utilizzato per crittografare le repliche di oggetti create nel bucket S3 di destinazione.
        - "Risorsa": "\*" concede l’autorizzazione per la chiave KMS solo al ruolo di replica e non consente al ruolo di elevare le proprie autorizzazioni.
    10. Fai clic su Fine per creare la chiave KMS.
    11. Fai clic su Crea bucket per creare il bucket Amazon S3.
3. Aggiorna le autorizzazioni sul criterio del bucket Amazon S3.

1. Apri il bucket Amazon S3 e fai clic sulla scheda Autorizzazioni.
2. Individua la sezione relativa al criterio del bucket e fai clic su Modifica.
3. Aggiungi questa istruzione all’elenco delle istruzioni del criterio del bucket.
    
    - Sostituisci `S3-BUCKET-NAME` con il nome del bucket.
    - Utilizza la tabella [Mapping dei ruoli per regione](#role-mapping-by-region) per trovare il ruolo specifico della regione, quindi sostituisci `HYPERFORCE-IAM-ROLE`.
    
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
    
    **Nota:** questa istruzione consente al ruolo IAM di Hyperforce di replicare gli oggetti nel bucket.Per maggiori informazioni, consulta [Concessione di autorizzazioni quando i bucket di origine e di destinazione sono di proprietà di account AWS diversi](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct) (in inglese) sul sito Web di AWS.
    
    - Utilizzando “\*” e “<path>/\*” viene concesso l’accesso a tutti i prefissi nel bucket e nel percorso specificati nel bucket.
    - Le autorizzazioni "s3:ReplicateObject" e "s3:ReplicateDelete" sono le autorizzazioni minime richieste per replicare correttamente gli oggetti ed eliminare gli indicatori.
4. Facoltativo.Se il tuo bucket di destinazione dispone di un criterio che limita l’accesso tramite un endpoint VPC (Amazon Virtual Private Cloud), devi modificare il criterio del bucket oltre a TableauS3ReplicationRoleAccess che hai appena aggiunto.Per maggiori informazioni, consulta [Come faccio a consentire l’accesso al mio bucket Amazon S3 solo a determinati endpoint VPC o indirizzi IP?](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/) (in inglese) sul sito Web di AWS.
    
    Se il criterio del bucket corrente contiene una restrizione VPC come questa:
    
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
    
    Modifica l’elenco “Condition”.Utilizza la tabella [Mapping dei ruoli per regione](#role-mapping-by-region) per trovare il ruolo e l’ID ruolo specifici della regione, quindi sostituisci `HYPERFORCE-IAM-ROLE` e `HYPERFORCE-IAM-ROLE-ID`.
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    Il criterio modificato dovrebbe essere simile al seguente:
    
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
    
    Questo criterio consente esplicitamente al ruolo IAM di Hyperforce di eseguire ReplicateObject e ReplicateDelete.Esclude inoltre il ruolo dall’istruzione Deny VPC esplicita esistente.
5. Fai clic su Salva modifiche.

## Mapping dei ruoli per regione

Utilizza questa tabella per trovare il ruolo e l’ID specifici della tua regione quando configuri i criteri S3, KMS e VPC.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">Posizione</th><td><b>Regione Hyperforce</b></td><td style="font-weight: bold;">Pod (<b>nome del pod</b>)</td><td><b>Ruolo IAM di Hyperforce</b></td><td><b>ID ruolo IAM di Hyperforce</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Asia Pacifico</td><td><p>Australia</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>India</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>Indonesia</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>Giappone</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>Singapore</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>Corea del Sud</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canada</td><td><p>Québec</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europa</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Germania</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>Svizzera</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">Regno Unito</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Stati Uniti - Ovest</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oregon</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Stati Uniti - Est</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virginia</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## Fase 3.Configurare Tableau Cloud

1. Accedi al tuo sito Tableau.
2. Nella pagina Impostazioni seleziona la scheda Integrazioni.
3. Nella sezione Log attività , seleziona il pulsante Abilita .
4. Nella finestra di dialogo Configura connessione, immetti le seguenti informazioni:
    
    1. Nella casella del numero di account AWS, immetti il numero di account AWS a 12 cifre.Questo è il numero di account AWS associato alla posizione del bucket Amazon S3.
    2. Nella casella del nome del bucket S3, immetti il nome del bucket Amazon S3 dove verranno recapitati i file dei log di attività.Questo è il bucket Amazon S3 che hai creato nella [Fase 2.Creare un bucket Amazon S3 e impostare le autorizzazioni](#Step2CreateS3Bucket).Deve essere un nome valido in base ai requisiti del nome del bucket AWS.
    3. Nella casella ARN della chiave KMS, immetti l’Amazon Resource Name (ARN) della chiave KMS creato nella [Fase 2.Creare un bucket Amazon S3 e impostare le autorizzazioni](#Step2CreateS3Bucket).[Fase 2.Creare un bucket Amazon S3 e impostare le autorizzazioni](#Step2CreateS3Bucket).Il numero di account nell’ARN deve corrispondere al numero di account AWS fornito ed essere di formato valido (ad esempio arn:aws:kms:_<region>_:_<account-id>_:key/_<key-id>_).
5. Fai clic su Invia .
    
    Nella colonna dello stato della connessione verrà visualizzato In corso mentre il sistema tenta di replicare un file di testo nel bucket Amazon S3 di destinazione per testare la connessione.
    
    Dopo che il file è stato replicato correttamente nel bucket Amazon S3 di destinazione, la colonna dello stato della connessione indicherà Verifica in sospeso e visualizzerà un widget per inserire il "Contenuto file di test".Potrebbe essere necessario aggiornare la pagina per visualizzare gli aggiornamenti.

## Verificare la replica dei file di sicurezza

1. Vai al bucket Amazon S3 di destinazione e trova la cartella che inizia con siteLuid (il resto del nome è l’identificatore univoco del sito).
2. Trova il file di testo denominato `SECURITY_VERIFICATION_FILE.txt`.
3. Scarica e apri il file di testo.
4. Copia il contenuto del testo all’interno del file.
5. Torna alla pagina Impostazioni e incolla il contenuto del testo nel campo di input Contenuto del file di testo, quindi fai clic su Invia .
6. Se il contenuto inviato è corretto, lo stato della connessione cambia in Attivo.Il log attività ora è abilitato e i dati inizieranno a replicarsi nel bucket Amazon S3 di destinazione.
7. Se il contenuto inviato non è corretto, verrà visualizzato un messaggio di errore.Verifica che il contenuto sia stato copiato correttamente senza caratteri o spazi aggiuntivi.

## Risoluzione dei problemi

### Il file di verifica della sicurezza non viene visualizzato?

- La visualizzazione del file nel bucket Amazon S3 di destinazione potrebbe richiedere fino a 15 minuti a causa delle limitazioni di Amazon S3.
    
    Se lo stato della connessione dice "In corso", è ancora in corso il tentativo di replica del file.Per maggiori informazioni, consulta [Risoluzione dei problemi nella replica](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html) sul sito Web di AWS.
- Uno stato di connessione Non riuscito significa che il file non è stato replicato correttamente.
    
    Verifica che le autorizzazioni sul criterio del bucket Amazon S3 e sul criterio delle chiavi AWS Key Management Service (KMS) contengano le istruzioni appropriate.Per maggiori informazioni, consulta i seguenti argomenti sul sito Web di AWS:
    
    - [Risoluzione dei problemi nella replica](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [Configurazione della replica quando i bucket di origine e di destinazione sono di proprietà di account diversi](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [Ho configurato la replica tra i miei bucket, ma i nuovi oggetti non vengono replicati.Come posso risolvere questo problema?](https://help.tableau.com/current/online/it-it/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=To troubleshoot objects that aren,object to the source bucket.>)

### Altre impostazioni necessarie affinché i file di log raggiungano il bucket Amazon S3

- Il bucket Amazon S3 ha il controllo delle versioni del bucket abilitato (in Proprietà > Controllo delle versioni del bucket ).
- Il bucket Amazon S3 ha il blocco di tutti gli accessi pubblici abilitato (in Autorizzazioni > Blocca l’accesso pubblico (impostazioni del bucket) ).
- Il bucket Amazon S3 dispone delle seguenti autorizzazioni ACL solo per il "proprietario del bucket" (in Autorizzazioni > Elenchi di controllo degli accessi (ACL)):
    
    - Oggetti: elenco, scrittura
    - Bucket ACL: lettura, scrittura
- Il criterio di autorizzazione della chiave KMS contiene l’istruzione nella [Fase 2.Creare un bucket Amazon S3 e impostare le autorizzazioni](#Step2CreateS3Bucket), fase 2. i. (in Proprietà > Crittografia predefinita, fare clic sull’ARN in ARN della chiave AWS KMS per accedere al criterio della chiave KMS).
- Il bucket Amazon S3 ha la crittografia predefinita abilitata e la chiave del bucket abilitata (in Proprietà > Crittografia predefinita).
- Il criterio delle autorizzazioni del bucket Amazon S3 (in Autorizzazioni > Criterio del bucket) corrisponde esattamente a quello nelle istruzioni.Assicurati di aver sostituito il valore di esempio "S3-BUCKET-NAME" con il bucket Amazon S3 appena creato.

### Cambiamento della regione AWS per i siti nei pod Europa-Irlanda

Tra agosto 2024 e marzo 2025, è stata eseguita la migrazione dei siti di Tableau Cloud a Salesforce [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1).Nell’ambito della migrazione i pod nella regione Irlanda sono stati spostati nella regione Germania.Se il tuo sito risiedeva in un pod nella regione Irlanda, dovrai riconfigurare il log attività in modo da utilizzare un bucket AWS S3 nella nuova regione Germania.