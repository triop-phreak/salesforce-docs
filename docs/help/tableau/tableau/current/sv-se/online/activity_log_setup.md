---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fca786be74b214201efc2f18b382baa8c3e883f88a9278f3a783aafb11ad0902
title: Konfigurera aktivitetsloggen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/sv-se/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b1ac4b18d4190eac6e1217c6f29bb7ba46f7c35f1668a5f074273283d27126d
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera aktivitetsloggen

> [!TIP]
> 
> **Viktigt:** Mellan den 16 och 31 mars 2026 migrerades funktionen Aktivitetslogg i Tableau Cloud till Hyperforce.Mer information om nödvändiga policyuppdateringar och nya mappstrukturer finns i [Om Hyperforce-migreringen](#hyperforce-migration).

Aktivitetsloggen innehåller detaljerade händelser för Tableau-driftsättningen som du kan använda för regelefterlevnad, övervakning och granskning.Du måste slutföra följande steg för att kunna använda aktivitetsloggen.

## Förutsättningar

Du måste ha följande för att kunna använda aktivitetsloggen:

- Tableau Cloud med Advanced Management
- AWS-konto (Amazon Web Services)
- Amazon S3-bucket (Simple Storage Service) för att ta emot data
    
    - Du skapar en Amazon S3-bucket som en del av installationsprocessen.Amazon S3 är för närvarande det enda alternativ som stöds för direkt integrering av molnlagringssynkronisering.
    - Du måste skapa Amazon S3-bucketen i samma AWS-region där din Tableau Cloud\-plats finns.Mer information om dataplatser finns i [Säkerhet i molnet](https://help.tableau.com/current/online/sv-se/to_security.htm#data-location) och [IP-adresser i för auktorisering av dataleverantörer](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#safelist).
        
        **Viktigt:** Datacenter i regionen Europa–Irland flyttar till regionen Europa–Tyskland som en del av Tableau Clouds migrering till Hyperforce.Om din plats finns i ett datacenter i Europa–Irland måste du konfigurera om aktivitetsloggen till att använda en AWS S3-bucket i den nya regionen, dvs. Europa–Tyskland.Du hittar mer information i [Ändrad AWS-region för platser i regionen Europa–Irland](#hyperforce) nedan.
- Regionsbegränsad nyckel med tjänsten AWS Key Management (Key Management Service) för Amazon S3-bucketen som du skapade under installationen.

## Om Hyperforce-migreringen

I mars 2026 migrerades funktionen Aktivitetslogg till Hyperforce för att stärka regelefterlevnaden och förbättra säkerheten, integriteten och den regionala tillgängligheten.Den här infrastrukturändringen innebar att aktivitetsloggen flyttades till en regional arkitektur, som kräver att regionspecifika IAM-roller används för loggleverans.

### Policykrav

S3-, KMS- och VPC-policyerna kräver en IAM-roll och ett ID som är specifika för den region där platsen finns.De här regionspecifika Hyperforce-värdena ersätter den tidigare IAM-rollen (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) och det tidigare ID:t (`AROAQ4OMZWJUBZG3DRFW5`) i Tableau.Använd tabellen [Rollmappning efter region](#role-mapping-by-region) för att hitta rätt värden för platsen.

Mer information om migreringen finns i [Ändringar i aktivitetsloggen för Tableau Cloud på grund av Hyperforce-migrering](https://help.salesforce.com/s/articleView?id=005232922&type=1) (på engelska) i Salesforce-hjälpen.

### Mappstruktur

Migreringen till Hyperforce uppdaterade strukturen för händelsefiler i S3-bucketar till en hierarki som bygger på datum och timme då händelserna bearbetades.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>Före migreringen</th><th>Efter migreringen</th></tr><tr><th>Lagringsmönster</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>Exempel på S3-sökväg</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### Händelseattribut

Händelser i aktivitetsloggen som registreras på Hyperforce inkluderar attributet `eventProcessedTime`.Det här attributet representerar den ungefärliga tidsstämpel då händelsen blev tillgänglig i aktivitetsloggen.Mer information finns i [Referens för platshändelsetyper i aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_schema.htm).

## Steg 1.Skapa ett AWS-konto

Om du inte redan har ett AWS-konto (Amazon Web Services) kan du [registrera dig för ett AWS-konto](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email) på AWS-webbplatsen.

## Steg 2.Skapa en Amazon S3-bucket och konfigurera behörigheter

1. Skapa en Amazon S3-bucket för att ta emot loggdata.Mer information finns i [Creating a bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) (på engelska) på AWS-webbplatsen.
2. Konfigurera Amazon S3-bucketen med följande inställningar:
    
    1. Under Object Ownership (Objektägarskap) väljer du ACLs disabled (Åtkomstkontrollistor inaktiverade) (rekommenderas).Detta säkerställer att bucket-ägaren är ägare till alla objekt som skrivs till den.
    2. Under Granskningshistorik för bucket väljer du Aktivera.Granskningshistorik för bucket måste vara aktiverad för att replikera objekt.
    3. Under Standardkryptering väljer du Aktivera.
    4. Välj AWS Key Management Service (SSE-KMS).
    5. Välj Ange AWS KMS-nyckel ARN.
    6. Klicka på knappen Skapa nyckel som visas för att skapa en ny AWS KMS-nyckel (Key Management Service).
        
        **Obs!** KMS-nycklar för flera regioner stöds inte.
    7. Välj typen Symmetrisk nyckel och Kryptera och dekryptera nyckelanvändning.
    8. Namnge nyckeln med ett alias och klicka sedan fram till sidan Granska.
    9. Lägg till den här satsen i nyckelpolicyns lista med satser.Använd tabellen [Rollmappning efter region](#role-mapping-by-region) för att hitta din regionspecifika roll och ersätt sedan `HYPERFORCE-IAM-ROLE`.
        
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
        
        **Obs!** Denna instruktion gör det möjligt för Hyperforce IAM-rollen att kryptera de objekt som placeras i Amazon S3-bucketen.Mer information finns i [Använda kryptering på serversidan med AWS KMS-nycklar (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html) (på engelska) på AWS-webbplatsen.
        
        - ”kms:GenerateDataKey” används för att generera en datanyckel för att kryptera objektrepliker.
        - ”kms:Encrypt” används för att kryptera objektrepliker som skapats i S3-bucketen.
        - ”Resource”: ”\*” ger behörighet för KMS-nyckeln endast till replikeringsrollen och tillåter inte rollen att höja sina behörigheter.
    10. Klicka på Slutför för att skapa KMS-nyckeln.
    11. Klicka på Skapa bucket för att skapa Amazon S3-bucketen.
3. Uppdatera behörigheter i policyn för Amazon S3-bucketen.

1. Öppna Amazon S3-bucketen och klicka på fliken Behörigheter.
2. Leta upp avsnittet Bucket-policy och klicka på Redigera.
3. Lägg till den här satsen i bucketpolicyns lista med satser.
    
    - Ersätt `S3-BUCKET-NAME` med namnet på denna bucket.
    - Använd tabellen [Rollmappning efter region](#role-mapping-by-region) för att hitta din regionspecifika roll och ersätt sedan `HYPERFORCE-IAM-ROLE`.
    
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
    
    **Obs!** Denna instruktion gör det möjligt för Hyperforce IAM-rollen att replikera objekt i bucketen.Läs mer i [Bevilja behörigheter när käll- och målbucketarna ägs av olika AWS-konton](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct) (på engelska) på AWS-webbplatsen.
    
    - Använd ”\*” och ”<path> /\*” för att ge åtkomst till alla prefix i den angivna bucketen och sökvägen i bucketen.
    - Behörigheterna ”s3:ReplicateObject” och ”s3:ReplicateDelete” är de minsta behörigheterna som krävs för att kunna replikera objekt och ta bort markörer.
4. Valfritt.Om din mål-bucket har en policy som begränsar åtkomst via en Amazon Virtual Private Cloud (VPC)-slutpunkt måste dess policy ändras utöver TableauS3ReplicationRoleAccess som du just lade till.Läs mer i [Hur tillåter jag att bara specifika VPC-slutpunkter eller IP-adresser får tillgång till min Amazon S3-bucket?](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/) (på engelska) på AWS-webbplatsen.
    
    Om den aktuella bucket-policyn innehåller en VPC-begränsning såsom följer:
    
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
    
    Redigera sedan listan med villkor.Använd tabellen [Rollmappning efter region](#role-mapping-by-region) för att hitta din regionspecifika roll samt ditt roll-ID och ersätt sedan `HYPERFORCE-IAM-ROLE` och `HYPERFORCE-IAM-ROLE-ID`.
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    Den redigerade policyn bör se ut så här:
    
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
    
    Den här policyn tillåter uttryckligen att IAM-rollen i Hyperforce använder ReplicateObject och ReplicateDelete.Den utesluter också rollen från den befintliga explicita VPC deny-satsen.
5. Klicka på Spara ändringar.

## Rollmappning efter region

Använd den här tabellen för att hitta din regionspecifika roll och ditt ID när du konfigurerar S3-, KMS- och VPC-policyer.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">Plats</th><td><b>Hyperforce-region</b></td><td style="font-weight: bold;">Datacenter (<b>datacenternamn</b>)</td><td><b>IAM-roll i Hyperforce</b></td><td><b>ID för IAM-roll i Hyperforce</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Asien och Stillahavsområdet</td><td><p>Australien</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>Indien</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>Indonesien</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>Japan</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>Singapore</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>Sydkorea</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Kanada</td><td><p>Quebec</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europa</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Tyskland</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>Schweiz</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">Storbritannien</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">USA – västra</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oregon</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">USA – östra</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virginia</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## Steg 3.Konfigurera Tableau Cloud

1. Navigera till din Tableau-plats.
2. På sidan Inställningar väljer du fliken Integrationer.
3. I avsnittet Aktivitetslogg väljer du knappen Aktivera.
4. I dialogrutan Konfigurera anslutning anger du följande information:
    
    1. I rutan AWS-kontonummer ska du ange det tolvsiffriga AWS-kontonumret.Detta är det AWS-kontonummer som är kopplat till platsen för Amazon S3-bucketen.
    2. I rutan S3-bucketnamn anger du namnet på den Amazon S3-bucket dit aktivitetsloggens filer skickas.Det här är den Amazon S3-bucket som skapades i [Steg 2.Skapa en Amazon S3-bucket och konfigurera behörigheter](#Step2CreateS3Bucket).[Steg 2.Skapa en Amazon S3-bucket och konfigurera behörigheter](#Step2CreateS3Bucket).Detta måste vara ett giltigt namn enligt kraven på AWS-bucketnamn.
    3. I rutan KMS-nyckel ARN ska du ange KMS-nyckelns Amazon Resource Name (ARN) som skapades i [Steg 2.Skapa en Amazon S3-bucket och konfigurera behörigheter](#Step2CreateS3Bucket).[Steg 2.Skapa en Amazon S3-bucket och konfigurera behörigheter](#Step2CreateS3Bucket).Kontonumret i ARN måste matcha det angivna AWS-kontonumret och ha ett giltigt format (dvs. arn:aws:kms:_<region>_:_<account-id>_:key/_<key-id>_).
5. Klicka på Skicka.
    
    I kolumnen för anslutningsstatus visas Pågår när systemet försöker replikera en textfil till Amazon S3-bucketen för att testa anslutningen.
    
    När filen har replikerats till Amazon S3-bucketen visas Väntar på verifiering i kolumnen för anslutningsstatus samt en widget för inmatning av ”Testfilinnehåll”.Du kan behöva uppdatera sidan för att se uppdateringar.

## Verifiera replikering av säkerhetsfil

1. Gå till Amazon S3-bucketen och leta upp mappen som börjar med siteLuid (resten av namnet är platsens unika identifierare).
2. Leta upp textfilen med namnet `SECURITY_VERIFICATION_FILE.txt`.
3. Ladda ner och öppna textfilen.
4. Kopiera textinnehållet i filen.
5. Gå tillbaka till sidan Inställningar och klistra in textinnehållet i inmatningsfältet Textfilens innehåll och klicka sedan på Skicka.
6. Om det inskickade innehållet är korrekt ändras anslutningsstatusen till Aktiv.Aktivitetsloggen är nu aktiverad och data kommer att börja replikeras till Amazon S3-bucketen.
7. Om det inskickade innehållet är felaktigt visas ett felmeddelande.Kontrollera att innehållet har kopierats korrekt utan extra tecken eller blanksteg.

## Felsökning

### Visas inte säkerhetsverifieringsfilen?

- Det kan ta upp till 15 minuter innan filen visas i Amazon S3-bucketen på grund av Amazon S3-begränsningar.
    
    Om anslutningsstatusen är ”Pågående” försöker filen fortfarande replikeras.Mer information finns i [Troubleshooting replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html) (på engelska) på AWS-webbplatsen.
- Anslutningsstatusen Misslyckades betyder att filen inte kunde replikeras.
    
    Bekräfta att behörigheterna i policyn för Amazon S3-bucketen och AWS KMS-nyckeln (Key Management Service) innehåller lämpliga instruktioner.Mer information finns i följande avsnitt på AWS-webbplatsen:
    
    - [Troubleshooting replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [Configuring replication when source and destination buckets are owned by different accounts](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [I set up replication between my buckets, but new objects aren’t replicating.How can I troubleshoot this?](https://help.tableau.com/current/online/sv-se/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=F%C3%B6r att felsöka objekt som inte är föremål för käll-bucketen.>)

### Andra inställningar som krävs för att loggfiler ska nå Amazon S3-bucketen

- Amazon S3-buckete har Bucket-granskningshistorik aktiverad (under Egenskaper > Bucket-granskningshistorik ).
- Amazon S3-bucketen har Blockera all offentlig åtkomst aktiverad (under Behörigheter > Blockera offentlig åtkomst (bucket-inställningar) ).
- Amazon S3-bucketen har följande ACL-behörigheter endast för ”Bucket-ägare” (under Behörigheter > Kontrollista för åtkomst (ACL)):
    
    - Objekt: lista, skriva
    - Bucket ACL: läsa, skriva
- Behörighetspolicyn för KMS-nycklar innehåller satsen i [Steg 2.Skapa en Amazon S3-bucket och konfigurera behörigheter](#Step2CreateS3Bucket) i steg 2 (under Egenskaper > Standardkryptering och klicka på ARN under AWS KMS-nyckel ARN för att öppna KMS-nyckelpolicyn).
- Amazon S3-bucketen har standardkryptering aktiverad och bucket-nyckeln aktiverad (under Egenskaper > Standardkryptering).
- Behörighetspolicyn för Amazon S3-bucketen (under Behörigheter > Bucket-policy) matchar den som finns i instruktionerna.Se till att du har ersatt exempelvärdet ”S3-BUCKET-NAME” med den Amazon S3-bucket som precis skapades.

### Ändrad AWS-region för platser i regionen Europa–Irland

Mellan augusti 2024 och mars 2025 migrerades Tableau Cloud-platser till Salesforces [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1).Som en del av migreringen flyttades datacenter i regionen Irland till regionen Tyskland.Om din plats fanns i ett datacenter i regionen Irland måste du konfigurera om aktivitetsloggen att använda en AWS S3-bucket i den nya regionen Tyskland.