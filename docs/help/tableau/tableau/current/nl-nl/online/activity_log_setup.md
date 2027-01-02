---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 714e9e999928cba151355454dc3faaa3e6d44f5b74ba44bee0e953197bea01a0
title: Activiteitenlogboek instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/nl-nl/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b774339f85b8e993f6b44ef91a38942d08b577d67a80696674b0f980a81c6834
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Activiteitenlogboek instellen

> [!TIP]
> 
> **Belangrijk:** van 16 tot en met 31 maart 2026 wordt de functie Activiteitenlogboek in Tableau Cloud gemigreerd naar Hyperforce.Raadpleeg [Over de Hyperforce-migratie](#hyperforce-migration) voor meer informatie over vereiste beleidsupdates en nieuwe mapstructuren.

Het Activiteitenlogboek bevat gedetailleerde gebeurtenissen voor uw Tableau-implementatie die u kunt gebruiken voor compliance, monitoring en auditing.U moet de volgende stappen voltooien om het Activiteitenlogboek te kunnen gebruiken.

## Vereisten

Om het Activiteitenlogboek te gebruiken hebt u het volgende nodig:

- Tableau Cloud met Advanced Management
- AWS-account (Amazon Web Services)-account
- S3-bucket (Amazon Simple Storage Service) om data te ontvangen
    
    - U maakt een Amazon S3-bucket als onderdeel van het installatieproces.Amazon S3 is momenteel de enige ondersteunde optie voor een directe synchronisatie-integratie van de cloudopslag.
    - U moet de Amazon S3-bucket maken in dezelfde AWS-regio waar uw Tableau Cloud\-site wordt gehost.Zie [Beveiliging in de cloud](https://help.tableau.com/current/online/nl-nl/to_security.htm#data-location) en [IP-adressen voor autorisatie van dataproviders](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm#safelist) voor meer informatie over datalocaties.
        
        **Belangrijk:** pods in de regio Europa - Ierland zijn verplaatst naar de regio Europa - Duitsland als onderdeel van de migratie van Tableau Cloud naar Hyperforce.Als uw site zich in een pod in de regio Europa - Ierland bevond, moet u het activiteitenlogboek opnieuw configureren voor gebruik van een AWS S3-bucket in de nieuwe regio Europa - Duitsland.Zie [AWS-regiowijziging voor sites in pods in de regio Europa - Ierland](#hyperforce) hieronder voor meer informatie.
- AWS Key Management Service (KMS)-sleutel voor één regio voor de Amazon S3-bucket die u tijdens de installatie maakt.

## Over de Hyperforce-migratie

In maart 2026 is de functie Activiteitenlogboek gemigreerd naar Hyperforce om de naleving te bevorderen en de beveiliging, privacy en regionale beschikbaarheid te verbeteren.Door deze infrastructuurwijziging is het activiteitenlogboek verplaatst naar een regionale architectuur, waardoor het gebruik van regiospecifieke IAM-rollen is vereist voor de levering van het logboek.

### Beleidsvereisten

Volgens het S3-, KMS- en VPC-beleid hebt u de IAM-rol en -ID nodig die specifiek zijn voor de regio waar uw site wordt gehost.Deze regiospecifieke Hyperforce-waarden vervangen de vorige Tableau IAM-rol (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) en -ID (`AROAQ4OMZWJUBZG3DRFW5`).Raadpleeg de tabel [Roltoewijzing per regio](#role-mapping-by-region) om de juiste waarden voor uw site te vinden.

Zie [Wijzigingen in het activiteitenlogboek van Tableau Cloud als gevolg van Hyperforce-migratie](https://help.salesforce.com/s/articleView?id=005232922&type=1) in de Help van Salesforce voor meer informatie over de migratie.

### De mapstructuur

Tijdens de migratie naar Hyperforce is de organisatie van gebeurtenisbestanden in S3-buckets bijgewerkt naar een hiërarchie op basis van de datum en het uur waarop de gebeurtenissen zijn verwerkt.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>Voor de migratie</th><th>Na de migratie</th></tr><tr><th>Opslagpatroon</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>Voorbeeld van een S3-pad</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### Gebeurteniskenmerken

Gebeurtenissen in het activiteitenlogboek die zijn vastgelegd in Hyperforce omvatten het kenmerk `eventProcessedTime`.Dit kenmerk vertegenwoordigt een benadering van het tijdstempel waarop de gebeurtenis beschikbaar werd in het activiteitenlogboek.Zie [Sitegebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm) voor meer informatie.

## Stap 1.Maak een AWS-account

Als u nog geen AWS-account (Amazon Web Services) hebt, kunt u zich [Aanmelden voor een AWS-account](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email) op de AWS-website.

## Stap 2.Maak een Amazon S3-bucket en stel machtigingen in

1. Maak een Amazon S3-bucket om uw aanmeldingsdata te ontvangen.Zie [Een bucket maken](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) op de AWS-website voor meer informatie.
2. Configureer de Amazon S3-bucket met de volgende instellingen:
    
    1. Selecteer onder Objecteigendom de optie ACL's uitgeschakeld (aanbevolen).Hierdoor is de eigenaar van de bucket ook de eigenaar van alle objecten die ernaar worden geschreven.
    2. Selecteer onder Bucket-revisiegeschiedenis de optie Inschakelen.De bucketrevisiegeschiedenis moet zijn ingeschakeld om objecten te kunnen repliceren.
    3. Selecteer onder Standaardversleuteling de optie Inschakelen.
    4. Kies AWS Key Management Service (SSE-KMS).
    5. Kies AWS KMS Key ARN opgeven.
    6. Klik op de knop Sleutel maken die verschijnt, om een nieuwe AWS Key Management Service (KMS)-sleutel te maken.
        
        **Opmerking:** KMS-sleutels voor meerdere regio's worden niet ondersteund.
    7. Selecteer het type Symmetrische sleutel en Sleutelgebruik versleutelen en ontsleutelen.
    8. Geef de sleutel een alias en klik vervolgens door tot de pagina Controleren.
    9. Voeg deze instructie toe aan de Lijst met instructies van het sleutelbeleid.Raadpleeg de tabel [Roltoewijzing per regio](#role-mapping-by-region) om uw regiospecifieke rol te vinden en vervang vervolgens `HYPERFORCE-IAM-ROLE`.
        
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
        
        **Opmerking:** met deze instructie kan de Hyperforce IAM-rol de objecten versleutelen die in de Amazon S3-bucket zijn geplaatst.Zie [Versleuteling aan de serverzijde met AWS KMS-sleutels (SSE-KMS) gebruiken](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html) (in het Engels) op de AWS-website voor meer informatie.
        
        - kms:GenerateDataKey wordt gebruikt om een datasleutel te genereren voor versleuteling van objectreplica’s.
        - kms:Encrypt wordt gebruikt om objectreplica's te versleutelen die in de doel-S3-bucket zijn gemaakt.
        - Resource: \* verleent toestemming voor de KMS-sleutel alleen aan de replicatierol en staat niet toe dat de rol zijn rechten verhoogt.
    10. Klik op Afronden om de KMS-sleutel te maken.
    11. Klik op Bucket maken om de Amazon S3-bucket te maken.
3. Werk de machtigingen voor het Amazon S3-bucketbeleid bij.

1. Open de Amazon S3-bucket en klik op het tabblad Machtigingen.
2. Zoek de sectie Bucket-beleid en klik op Bewerken.
3. Voeg deze instructie toe aan de Lijst met instructies van het bucketbeleid.
    
    - Vervang `S3-BUCKET-NAME` door de naam van de bucket.
    - Raadpleeg de tabel [Roltoewijzing per regio](#role-mapping-by-region) om uw regiospecifieke rol te vinden en vervang vervolgens `HYPERFORCE-IAM-ROLE`.
    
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
    
    **Opmerking:** met deze instructie kan de Hyperforce IAM-rol objecten naar de bucket repliceren.Zie [Machtigingen verlenen wanneer de bron- en doelbuckets eigendom zijn van verschillende AWS-accounts](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct) (in het Engels) op de AWS-website voor meer informatie.
    
    - Met behulp van \* en <pad>/\* wordt toegang verleend tot alle voorvoegsels in de opgegeven bucket en het opgegeven pad in de bucket.
    - De machtigingen s3:ReplicateObject en s3:ReplicateDelete zijn minimaal vereist om objecten succesvol te repliceren en markeringen te verwijderen.
4. Optioneel.Als uw doelbucket een beleid heeft dat de toegang via een Amazon Virtual Private Cloud (VPC)-eindpunt beperkt, moet u het bucketbeleid wijzigen naast de TableauS3ReplicationRoleAccess die u zojuist hebt toegevoegd.Zie [Hoe geef ik alleen specifieke VPC-eindpunten of IP-adressen toegang tot mijn Amazon S3-bucket?](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/) (in het Engels) op de AWS-website voor meer informatie.
    
    Als het huidige bucketbeleid een VPC-beperking bevat zoals deze:
    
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
    
    Bewerk daarna de lijst Voorwaarde.Raadpleeg de tabel [Roltoewijzing per regio](#role-mapping-by-region) om uw regiospecifieke rol en rol-ID te vinden en vervang vervolgens `HYPERFORCE-IAM-ROLE` en `HYPERFORCE-IAM-ROLE-ID`.
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    Het bewerkte beleid moet er zo uitzien:
    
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
    
    Dit beleid staat expliciet de Hyperforce IAM-rol toe voor ReplicateObject en ReplicateDelete.Hiermee wordt de rol ook uitgesloten van de bestaande expliciete VPC-weigeringsinstructie.
5. Klik op Wijzigingen opslaan.

## Roltoewijzing per regio

Raadpleeg deze tabel om uw regiospecifieke rol en ID te vinden bij het configureren van S3-, KMS- en VPC-beleid.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">Locatie</th><td><b>Hyperforce-regio</b></td><td style="font-weight: bold;">Pod (<b>Podnaam</b>)</td><td><b>Hyperforce IAM-rol</b></td><td><b>Hyperforce IAM-rol-ID</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Azië-Pacific</td><td><p>Australië</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>India</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>Indonesië</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>Japan</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>Singapore</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>Zuid-Korea</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canada</td><td><p>Quebec</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europa</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Duitsland</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>Zwitserland</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">VK</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Verenigde Staten - West</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oregon</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Verenigde Staten - Oost</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virginia</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## Stap 3.Tableau Cloud configureren

1. Navigeer naar uw Tableau-site.
2. Selecteer op de pagina Instellingen het tabblad Integraties.
3. Selecteer in de sectie Activiteitenlogboek de knop Inschakelen.
4. Voer in het dialoogvenster Verbinding instellen de volgende informatie in:
    
    1. Voer het vak AWS-accountnummer uw 12-cijferige AWS-accountnummer in.Dit is het AWS-accountnummer dat is gekoppeld aan uw Amazon S3-bucketlocatie.
    2. Voer in het vak S3-bucketnaam de naam in van de Amazon S3-bucket waar activiteitenlogboekbestanden worden afgeleverd.Dit is de Amazon S3-bucket die u in [Stap 2.Maak een Amazon S3-bucket en stel machtigingen in](#Step2CreateS3Bucket) hebt gemaakt.[Stap 2.Maak een Amazon S3-bucket en stel machtigingen in](#Step2CreateS3Bucket).Dit moet een geldige naam zijn volgens de AWS-bucketnaamvereisten.
    3. Voer in het vak KMS-sleutel ARN de KMS-sleutel Amazon Resource Name (ARN) in die u in [Stap 2.Maak een Amazon S3-bucket en stel machtigingen in](#Step2CreateS3Bucket) hebt gemaakt.[Stap 2.Maak een Amazon S3-bucket en stel machtigingen in](#Step2CreateS3Bucket).Het accountnummer in de ARN moet overeenkomen met het opgegeven AWS-accountnummer en een geldige opmaak hebben (namelijk arn:aws:kms:_<region>_:_<account-id>_:key/_<key-id>_).
5. Klik op Verzenden.
    
    In de kolom Verbindingsstatus wordt In uitvoering weergegeven terwijl het systeem probeert een tekstbestand naar de Amazon S3-doelbucket te repliceren om de verbinding te testen.
    
    Nadat het bestand correct is gerepliceerd naar de Amazon S3-doelbucket, wordt in de kolom voor verbindingsstatus de melding In afwachting van verificatie weergegeven en wordt een widget weergegeven om Testbestandsinhoud in te voeren.Mogelijk moet u de pagina vernieuwen om updates te zien.

## Replicatie van beveiligingsbestanden verifiëren

1. Ga naar de Amazon S3-doelbucket en zoek de map die begint met siteLuid (de rest van de naam is de unieke identificatie van de site).
2. Zoek het tekstbestand met de naam `SECURITY_VERIFICATION_FILE.txt`.
3. Download en open het tekstbestand.
4. Kopieer de tekstinhoud in het bestand.
5. Ga terug naar de pagina Instellingen pagina en plak de tekstinhoud in het invoerveld Inhoud van tekstbestand, en klik vervolgens op Verzenden.
6. Als de verzonden inhoud correct is, verandert de verbindingsstatus in Actief.Het Activiteitenlogboek is nu ingeschakeld en de data beginnen te repliceren naar de Amazon S3-doelbucket.
7. Als de verzonden inhoud onjuist is, wordt een foutmelding weergegeven.Controleer of de inhoud correct is gekopieerd zonder extra tekens of spaties.

## Problemen oplossen

### Verschijnt het beveiligingsverificatiebestand niet?

- Het kan vanwege Amazon S3-beperkingen tot 15 minuten duren voordat het bestand in de Amazon S3-doelbucket verschijnt.
    
    Als de verbindingsstatus In uitvoering is, probeert het bestand nog steeds te repliceren.Zie [Problemen met replicatie oplossen](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html) op de AWS-website voor meer informatie.
- De verbindingsstatus Mislukt betekent dat het bestand niet succesvol is gerepliceerd.
    
    Controleer of de machtigingen voor het Amazon S3-bucketbeleid en het AWS Key Management Service (KMS)-sleutelbeleid de juiste instructies bevatten.Zie voor meer informatie de volgende onderwerpen op de AWS-website:
    
    - [Problemen met replicatie oplossen](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [Replicatie configureren wanneer bron- en doelbuckets eigendom zijn van verschillende accounts](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [Ik heb replicatie tussen mijn buckets ingesteld, maar nieuwe objecten repliceren niet.Hoe kan ik dit oplossen?](https://help.tableau.com/current/online/nl-nl/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=Problemen oplossen met objecten die niet repliceren met de bronbucket.>)

### Andere vereiste instellingen om logboekbestanden de Amazon S3-bucket te laten bereiken

- Voor de Amazon S3-bucket is Bucketrevisiegeschiedenis ingeschakeld (onder Eigenschappen > Bucketrevisiegeschiedenis).
- Voor de Amazon S3-bucket is Alle openbare toegang blokkeren ingeschakeld (onder Machtigingen > Openbare toegang blokkeren (bucketinstellingen)).
- De Amazon S3-bucket heeft de volgende ACL-machtigingen voor alleen Bucketeigenaar (onder Rechten > Toegangscontrolelijst (ACL)):
    
    - Objecten: List, Write
    - Bucket-ACL: Read, Write
- Het KMS-sleutelmachtigingenbeleid bevat de instructie in [Stap 2.Maak een Amazon S3-bucket en stel machtigingen in](#Step2CreateS3Bucket), stap 2. i. (onder Eigenschappen > Standaardcodering klik op de ARN onder AWS KMS-sleutel ARN om naar het KMS-sleutelbeleid te gaan).
- Voor de Amazon S3-bucket is de standaardcodering ingeschakeld en de bucketsleutel ingeschakeld (onder Eigenschappen > Standaardcodering).
- Het Amazon S3-bucketmachtigingenbeleid (onder Machtigingen > Bucketbeleid) komt exact overeen met dat in de instructies.Zorg ervoor dat u de voorbeeldwaarde S3-BUCKET-NAME hebt vervangen door de Amazon S3-bucket die u zojuist hebt gemaakt.

### AWS-regiowijziging voor sites in pods in de regio Europa - Ierland

Tussen augustus 2024 en maart 2025 zijn Tableau Cloud-sites gemigreerd naar Salesforce [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1).Als onderdeel van de migratie worden pods in de regio Ierland verplaatst naar de regio Duitsland.Als uw site zich in een pod in de regio Ierland bevond, moet u het activiteitenlogboek opnieuw configureren voor gebruik van een AWS S3-bucket in de nieuwe regio, Duitsland.