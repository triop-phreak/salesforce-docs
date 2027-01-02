---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 344bc6cb8e77f8008ae1f270441a0928aaccc20341a9dbe52f17621f507246b2
title: Configurer le fichier journal d’activité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/fr-ca/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31b075ddaa36d3df094cecac56ae4bb5257317da6580e333318258d6ace9a1d6
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Configurer le fichier journal d’activité

> [!TIP]
> 
> **Important :** Entre le 16 et le 31 mars 2026, le journal d’activité de Tableau Cloud a migré vers Hyperforce. Pour plus de détails sur les mises à jour de stratégies requises et les nouvelles structures de dossiers, consultez [À propos de la migration vers Hyperforce](#hyperforce-migration).

Le fichier journal d’activité contient des événements détaillés pour votre déploiement Tableau que vous pouvez utiliser à des fins de conformité, de surveillance et d’audit. Vous devez effectuer les étapes suivantes pour utiliser le fichier journal d’activité.

## Conditions préalables

Pour utiliser le fichier journal d’activité, vous devez remplir toutes les conditions suivantes :

- Tableau Cloud avec Advanced Management
- Compte Amazon Web Services (AWS)
- Compartiment Amazon Simple Storage Service (S3) pour recevoir des données
    
    - Vous allez créer un compartiment Amazon S3 dans le cadre du processus de configuration. Actuellement, Amazon S3 est la seule option prise en charge pour une intégration directe de la synchronisation du stockage dans le nuage.
    - Vous devez créer le compartiment Amazon S3 dans la même zone géographique AWS où votre site Tableau Cloud est hébergé. Pour plus d’information sur les emplacements des données, consultez les sections [La sécurité dans le nuage](https://help.tableau.com/current/online/fr-ca/to_security.htm#data-location) et [Adresses IP autorisées pour le fournisseur de données](https://help.tableau.com/current/online/fr-ca/to_keep_data_fresh.htm#safelist).
        
        **Important :** Les pods de la zone géographique Europe - Irlande sont déplacés vers la zone géographique Europe - Allemagne dans le cadre de la migration de Tableau Cloud vers Hyperforce. Si votre site se trouvait sur un pod de la zone géographique Europe - Irlande, vous devrez reconfigurer le fichier journal d’activité pour utiliser un compartiment AWS S3 dans la nouvelle zone géographique Europe - Allemagne. Pour plus d’informations, consultez [Changement de région AWS pour les sites des modules Europe - Irlande](#hyperforce) ci-dessous.
- Clé AWS Key Management Service (KMS) à région unique pour le compartiment Amazon S3 que vous créez lors de la configuration.

## À propos de la migration vers Hyperforce

En mars 2026, le journal d’activité a été migré vers Hyperforce pour améliorer la conformité, la sécurité, la confidentialité et la disponibilité régionale. Lors de cette modification de l’infrastructure, le journal d’activité a été déplacé vers une architecture régionale nécessitant l’utilisation de rôles IAM spécifiques à la région pour la transmission du journal.

### Exigences liées aux stratégies

Les stratégies S3, KMS et VPC nécessitent l’ID et le rôle IAM spécifiques à la région où votre site est hébergé. Ces valeurs Hyperforce spécifiques à la région remplacent le précédent rôle Tableau IAM (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) et l’ID (`AROAQ4OMZWJUBZG3DRFW5`). Utilisez le [Mappage des rôles par région](#role-mapping-by-region) pour trouver les valeurs qui conviennent à votre site.

Pour plus d’informations concernant la migration, consultez [Modifications au journal d’activité de Tableau Cloud suite à la migration vers Hyperforce](https://help.salesforce.com/s/articleView?id=005232922&type=1) dans l’aide de Salesforce.

### Structure des dossiers

La migration vers Hyperforce a transformé l’organisation des fichiers d’événements dans les compartiments S3 en une hiérarchie basée sur la date et l’heure auxquelles les événements ont été traités.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>Avant la migration</th><th>Après la migration</th></tr><tr><th>Modèle de stockage</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>Exemple de chemin&nbsp;S3</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### Attributs d’événement

Les événements du journal d’activité enregistrés sur Hyperforce incluent l’attribut `eventProcessedTime`. Cet attribut représente l’horodatage approximatif du moment où l’événement est devenu disponible dans le journal d’activité. Pour plus d’informations, consultez [Référence du type d’événement de site du journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm).

## Étape 1. Créer un compte AWS

Si vous n’avez pas encore de compte Amazon Web Services (AWS), vous pouvez [créer un compte AWS](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email) sur le site Web d’AWS.

## Étape 2. Créer un compartiment Amazon S3 et configurer les autorisations

1. Créez un compartiment Amazon S3 pour recevoir les données de votre fichier journal. Pour plus d’information, consultez la section [Créer un compartiment](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) sur le site Web d’AWS.
2. Configurez le compartiment Amazon S3 avec les paramètres suivants :
    
    1. Sous Propriété de l’objet, sélectionnez Listes ACL désactivées (recommandé). Vous avez ainsi l’assurance que le propriétaire du compartiment est le propriétaire de tous les objets qui y sont écrits.
    2. Sous Historique des révisions du compartiment, sélectionnez Activer. L’historique des révisions du compartiment doit être activée pour répliquer des objets.
    3. Sous Chiffrement par défaut, sélectionnez Activer.
    4. Choisissez AWS Key Management Service (SSE-KMS).
    5. Choisissez Entrer l’ARN de la clé AWS KMS.
    6. Cliquez sur le bouton Créer une clé qui s’affiche pour créer une nouvelle clé AWS Key Management Service (KMS).
        
        **Remarque :** les clés KMS multi-régions ne sont pas prises en charge.
    7. Sélectionnez le type de clé symétrique et chiffrez et déchiffrez l’utilisation de la clé.
    8. Attribuez un nom d’alias à la clé, puis cliquez jusqu’à la page de révision.
    9. Ajoutez cette instruction à la stratégie de clé Liste d’instructions. Utilisez la table [Mappage des rôles par région](#role-mapping-by-region) pour trouver le rôle spécifique à votre région, puis remplacez `HYPERFORCE-IAM-ROLE`.
        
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
        
        **Remarque :** Cette instruction permet au rôle Hyperforce IAM de chiffrer les objets placés dans le compartiment Amazon S3. Pour plus d’informations, consultez la section [Utilisation du chiffrement côté serveur avec les clés AWS KMS (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html) sur le site Web d’AWS.
        
        - "kms:GenerateDataKey" est utilisé pour générer une clé de données de manière à chiffrer les objets en double.
        - "kms:Encrypt" est utilisé pour chiffrer les objets en double créés dans le compartiment S3 cible.
        - "Ressource" : "\*" accorde l’autorisation de la clé KMS uniquement au rôle de réplication et ne permet pas au rôle d’élever ses autorisations.
    10. Cliquez sur Terminer pour créer la clé KMS.
    11. Cliquez sur Créer un compartiment pour créer un compartiment Amazon S3.
3. Mettez à jour les autorisations sur la stratégie de compartiment Amazon S3.

1. Ouvrez le compartiment Amazon S3 et cliquez sur l’onglet Autorisations.
2. Localisez la section Stratégie de compartiment et cliquez sur Modifier.
3. Ajoutez cette instruction à la stratégie de compartiment Liste d’instructions.
    
    - Remplacez `S3-BUCKET-NAME` par le nom du compartiment.
    - Utilisez la table [Mappage des rôles par région](#role-mapping-by-region) pour trouver le rôle spécifique à votre région, puis remplacez `HYPERFORCE-IAM-ROLE`.
    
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
    
    **Remarque :** Cette instruction permet au rôle Hyperforce IAM de répliquer des objets dans le compartiment. Pour plus d’informations, consultez la section [Octroi d’autorisations lorsque la source et les compartiments de destination appartiennent à des comptes AWS différents](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct) sur le site Web AWS.
    
    - L’utilisation de « \* » et « <path> /\* » permet d’accéder à tous les préfixes du compartiment et du chemin spécifiés dans le compartiment.
    - Les autorisations "s3:ReplicateObject" et "s3:ReplicateDelete" sont les autorisations minimales requises pour répliquer des objets et supprimer des marqueurs avec succès.
4. Facultatif. Si votre compartiment de destination a une stratégie qui restreint l’accès par un point de terminaison Amazon Virtual Private Cloud (VPC), vous devez modifier la stratégie de compartiment en plus du TableauS3ReplicationRoleAccess que vous venez d’ajouter. Pour plus d’informations, consultez [Comment puis-je autoriser uniquement des points de terminaison et des adresses IP spécifiques du VPC à accéder à mon compartiment Amazon S3?](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/) sur le site Web d’AWS.
    
    Si la stratégie de compartiment actuelle contient une restriction VPC telle que :
    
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
    
    Modifiez ensuite la liste « Conditions ». Utilisez la table [Mappage des rôles par région](#role-mapping-by-region) pour trouver l’ID et le rôle spécifiques à votre région, puis remplacez `HYPERFORCE-IAM-ROLE` et `HYPERFORCE-IAM-ROLE-ID`.
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    La stratégie modifiée doit se présenter ainsi :
    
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
    
    Cette stratégie accorde explicitement le rôle Hyperforce IAM à ReplicateObject et ReplicateDelete. Cela exclut également le rôle de l’instruction de refus explicite existante du VPC.
5. Cliquez sur Enregistrer les modifications.

## Mappage des rôles par région

Utilisez ce tableau pour trouver le rôle et l’ID spécifiques à votre région lors de la configuration des stratégies S3, KMS et VPC.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">Emplacement</th><td><b>Zone géographique Hyperforce</b></td><td style="font-weight: bold;">Pod (<b>Nom du pod</b>)</td><td><b>Rôle Hyperforce&nbsp;IAM</b></td><td><b>ID du rôle Hyperforce&nbsp;IAM</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Asie-Pacifique</td><td><p>Australie</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>Inde</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>Indonésie</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>Japon</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>Singapour</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>Corée du Sud</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canada</td><td><p>Québec</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europe</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Allemagne</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>Suisse</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">Royaume-Uni</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">États-Unis - Ouest</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Orégon</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">États-Unis - Est</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virginie</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast- c</p></td></tr></tbody></table>

## Étape 3. Configurer Tableau Cloud

1. Accédez à votre site Tableau.
2. Sur la page Paramètres de votre site, sélectionnez l’onglet Intégrations.
3. Dans la section Fichier journal d’activité, sélectionnez le bouton Activer.
4. Dans la boîte de dialogue Configurer la connexion, entrez l’information suivante :
    
    1. Dans la zone Numéro de compte AWS, saisissez votre numéro de compte AWS à 12 chiffres. Il s’agit du numéro de compte AWS associé à l’emplacement de votre compartiment Amazon S3.
    2. Dans la zone Nom du compartiment S3, saisissez le nom du compartiment Amazon S3 où les fichiers du journal des activités seront livrés. Il s’agit du compartiment Amazon S3 que vous avez créé à l’[Étape 2. Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket). Il doit s’agir d’un nom valide conformément aux exigences relatives aux noms de compartiments AWS.
    3. Dans la zone ARN de la clé KMS, saisissez l’Amazon Resource Name (ARN) de la clé KMS que vous avez créée à l’[Étape 2. Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket). Le numéro de compte figurant dans l’ARN doit correspondre au numéro de compte AWS fourni et avoir une mise en forme valide (à savoir arn:aws:kms:_<region>_:_<account-id>_:key/_<key-id>_).
5. Cliquez sur Soumettre.
    
    La colonne d’état de la connexion affiche En cours lorsque le système tente de répliquer un fichier texte dans le compartiment Amazon S3 cible pour tester la connexion.
    
    Lorsque le fichier a été répliqué avec succès dans le compartiment Amazon S3 cible, la colonne d’état de la connexion indique En attente de vérification et affiche un widget pour saisir « Tester le contenu du fichier ». Vous devrez peut-être actualiser la page pour voir les mises à jour.

## Vérifier la réplication du fichier de sécurité

1. Accédez au compartiment Amazon S3 cible et recherchez le dossier commençant par siteLuid (le reste du nom est l’identifiant unique du site).
2. Trouvez le fichier texte nommé `SECURITY_VERIFICATION_FILE.txt` .
3. Téléchargez et ouvrez le fichier texte.
4. Copiez le contenu du texte à l’intérieur du fichier.
5. Revenez à la page Paramètres et collez le contenu du texte dans le champ de saisie Contenu du fichier texte, puis cliquez sur Soumettre.
6. Si le contenu soumis est correct, l’état de la connexion passe à Activée. Le fichier journal d’activité est maintenant activé et les données commenceront à être répliquées dans le compartiment Amazon S3 cible.
7. Si le contenu soumis est incorrect, un message d’erreur s’affiche. Vérifiez que le contenu a été copié correctement sans caractères ni espaces supplémentaires.

## Résolution des problèmes

### Le fichier de vérification de sécurité n’apparaît pas?

- Le fichier peut prendre jusqu’à 15 minutes pour apparaître dans le compartiment Amazon S3 cible en raison des limitations d’Amazon S3.
    
    Si la connexion est dans l’état "En cours", cela signifie que la tentative de réplication du fichier est en cours. Pour plus d’information, consultez la section [Résolution du problème de réplication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html) sur le site Web AWS.
- Si la connexion est dans l’état Échec, cela signifie que le fichier n’a pas pu être répliqué correctement.
    
    Vérifiez que les autorisations de la stratégie de compartiment Amazon S3 et de la stratégie de clé AWS Key Management Service (KMS) contiennent les instructions appropriées. Pour plus d’information, consultez les rubriques suivantes sur le site Web AWS :
    
    - [Résolution du problème de réplication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [Configuration de la réplication lorsque les compartiments source et de destination appartiennent à des comptes différents](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [J’ai configuré la réplication entre mes compartiments, mais les nouveaux objets ne se répliquent pas. Comment puis-je résoudre ce problème?](https://help.tableau.com/current/online/fr-ca/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=Pour résoudre le problème d’objets qui ne relèvent pas du compartiment source.>)

### Autres paramètres requis pour que les fichiers journaux atteignent le compartiment Amazon S3

- L’historique des révisions du compartiment est activée pour le compartiment Amazon S3 (sous Propriétés > Historique des révisions du compartiment).
- L’option Bloquer tous les accès publics est activée pour le compartiment Amazon S3 (sous Autorisations > Bloquer l’accès public (paramètres du compartiment)).
- Le compartiment Amazon S3 dispose des autorisations ACL suivantes uniquement pour le « propriétaire du compartiment » (sous Autorisations > Liste de contrôle d’accès (ACL)) :
    
    - Objets : liste, écriture
    - ACL du compartiment : lecture, écriture
- La stratégie d’autorisations de clé KMS contient l’instruction décrite à l’[Étape 2. Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket), étape 2. i. (sous Propriétés > Chiffrement par défaut, cliquez sur l’ARN sous ARN de la clé KMS d’AWS pour accéder à la stratégie de clé KMS).
- Le chiffrement par défaut est activé pour le compartiment Amazon S3 ainsi qu’une clé de compartiment (sous Propriétés > Chiffrement par défaut).
- La stratégie d’autorisations du compartiment Amazon S3 (sous Autorisations > Stratégie de compartiment) correspond exactement à celle des instructions. Assurez-vous d’avoir remplacé l’exemple de valeur "S3-BUCKET-NAME" par le compartiment Amazon S3 que vous venez de créer.

### Changement de région AWS pour les sites des modules Europe - Irlande

Entre août 2024 et mars 2025, les sites Tableau Cloud ont été migrés vers [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) de Salesforce. Dans le cadre de la migration, les pods de la zone géographique Irlande ont été déplacés vers la zone géographique Allemagne. Si votre site était hébergé sur un pod de la zone géographique Irlande, vous devrez reconfigurer le fichier journal d’activité pour utiliser un compartiment AWS S3 dans la nouvelle zone géographique Allemagne.