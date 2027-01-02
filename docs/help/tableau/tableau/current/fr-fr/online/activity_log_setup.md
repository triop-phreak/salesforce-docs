---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9e2480bd6d986a84d1a2923c486061e02be9aad6b22a3bf44e392459f611f9d
title: Configurer le journal d’activité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/fr-fr/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ede56a2bd507e163101be3fa9106ebe87941a944d66fed28aa9f9609887cdec1
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Configurer le journal d’activité

> [!TIP]
> 
> **Important :** entre le 16 et le 31 mars 2026, la fonctionnalité de journal d’activité de Tableau Cloud a migré vers Hyperforce.Pour plus de détails sur les mises à jour de stratégie requises et les nouvelles structures de dossiers, consultez [À propos de la migration vers Hyperforce](#hyperforce-migration).

Le journal d’activité contient des événements détaillés de votre déploiement Tableau que vous pouvez utiliser pour la conformité, la surveillance et l’audit.Vous devez effectuer les étapes suivantes pour utiliser le journal d’activité.

## Conditions préalables

Pour utiliser le journal d’activité, vous devez remplir toutes les conditions suivantes :

- Tableau Cloud avec Advanced Management
- Compte Amazon Web Services (AWS)
- Compartiment Amazon Simple Storage Service (S3) pour recevoir des données
    
    - Vous allez créer un compartiment Amazon S3 dans le cadre du processus de configuration.Amazon S3 est actuellement la seule option prise en charge pour une intégration de synchronisation directe du stockage dans le cloud.
    - Vous devez créer le compartiment Amazon S3 dans la même région AWS que celle où votre site Tableau Cloud est hébergé.Pour plus d’informations sur les emplacements des données, consultez [La sécurité dans le Cloud](https://help.tableau.com/current/online/fr-fr/to_security.htm#data-location) et [Adresses IP pour l’autorisation du fournisseur de données](https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm#safelist).
        
        **Important :** les pods de la région Europe - Irlande ont été déplacés vers la région Europe - Allemagne dans le cadre de la migration de Tableau Cloud vers Hyperforce.Si votre site résidait sur un pod Europe - Irlande, vous devrez reconfigurer le journal d’activité pour utiliser un compartiment AWS S3 dans la nouvelle région, Europe - Allemagne.Pour plus d’informations, consultez [Changement de région AWS pour les sites sur les pods Europe - Irlande](#hyperforce) ci-dessous.
- Clé de zone géographique unique AWS Key Management Service (KMS) pour le compartiment Amazon S3 que vous créez lors de la configuration.

## À propos de la migration vers Hyperforce

En mars 2026, la fonctionnalité de journal d’activité a migré vers Hyperforce afin de renforcer la conformité et d’améliorer la sécurité, la confidentialité et la disponibilité régionale.Ce changement d’infrastructure a fait passer le journal d’activité à une architecture régionale, ce qui nécessite l’utilisation de rôles IAM spécifiques à la région pour la livraison des journaux.

### Exigences relatives aux stratégies

Les stratégies S3, KMS et VPC requièrent le rôle et l’ID IAM spécifiques à la région où votre site est hébergé.Ces valeurs Hyperforce spécifiques à la région remplacent le rôle IAM Tableau (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) et l’ID (`AROAQ4OMZWJUBZG3DRFW5`) précédents.Utilisez la table [Mappage des rôles par région](#role-mapping-by-region) pour trouver les valeurs correctes pour votre site.

Pour plus d’informations sur la migration, consultez [Modifications apportées au journal d’activité de Tableau Cloud en raison de la migration vers Hyperforce](https://help.salesforce.com/s/articleView?id=005232922&type=1) dans l’aide de Salesforce.

### Structure des dossiers

La migration vers Hyperforce a mis à jour l’organisation des fichiers d’événements dans les compartiments S3 selon une hiérarchie basée sur la date et l’heure de traitement des événements.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>Avant la migration</th><th>Après la migration</th></tr><tr><th>Modèle de stockage</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>Exemple de chemin d’accès S3</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### Attributs d’événement

Les événements du journal d’activité enregistrés sur Hyperforce incluent l’attribut `eventProcessedTime`.Cet attribut représente l’horodatage approximatif du moment où l’événement est devenu disponible dans le journal d’activité.Pour plus d’informations, consultez [Référence des types d’événements de site dans le journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm).

## Étape 1.Créer un compte AWS

Si vous n’avez pas encore de compte Amazon Web Services (AWS), vous pouvez [vous inscrire à un compte AWS](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email) sur le site Web d’AWS.

## Étape 2.Créer un compartiment Amazon S3 et configurer les autorisations

1. Créez un compartiment Amazon S3 pour recevoir vos données de journal.Pour plus d’informations, consultez [Créer un compartiment](https://docs.aws.amazon.com/fr_fr/AmazonS3/latest/userguide/create-bucket-overview.html) sur le site Web d’AWS.
2. Configurez le compartiment Amazon S3 avec les paramètres suivants :
    
    1. Sous Propriété de l’objet, sélectionnez ACL désactivées (recommandé).Cela garantit que le propriétaire du compartiment est le propriétaire de tous les objets qui y sont écrits.
    2. Sous Gestion des versions sur les compartiments, sélectionnez Activer.La gestion des versions sur les compartiments doit être activée pour répliquer des objets.
    3. Sous Chiffrement par défaut , sélectionnez Activer.
    4. Choisissez AWS Key Management Service (SSE-KMS).
    5. Choisissez Entrer l’ARN de la clé AWS KMS.
    6. Cliquez sur le bouton Créer une clé qui s’affiche pour créer une nouvelle clé AWS Key Management Service (KMS).
        
        **Remarque :** Les clés multirégionales KMS ne sont pas prises en charge.
    7. Sélectionnez le type de Clé symétrique et Chiffrer et déchiffrer l’utilisation de la clé.
    8. Nommez la clé avec un alias, puis cliquez jusqu’à la page Révision.
    9. Ajoutez cette déclaration à la Liste de déclarations de la stratégie de clé.Utilisez la table [Mappage des rôles par région](#role-mapping-by-region) pour trouver votre rôle spécifique à une région, puis remplacez `HYPERFORCE-IAM-ROLE`.
        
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
        
        **Remarque :** cette instruction permet au rôle Hyperforce IAM de chiffrer les objets placés dans le compartiment Amazon S3.Pour plus d’informations, consultez [Utilisation du chiffrement côté serveur avec AWS KMS clés (SSE-KMS)](https://docs.aws.amazon.com/fr_fr/AmazonS3/latest/userguide/UsingKMSEncryption.html) sur le site Web d’AWS.
        
        - « kms:GenerateDataKey » est utilisé pour générer une clé de données pour chiffrer les répliques d’objets.
        - « kms:Encrypt » est utilisé pour chiffrer les réplicas d’objets créés dans le compartiment S3 cible.
        - « Ressource » : « \* » accorde l’autorisation pour la clé KMS uniquement au rôle de réplication et n’autorise pas le rôle à élever ses autorisations.
    10. Cliquez sur Terminer pour créer la clé KMS.
    11. Cliquez sur Créer un compartiment pour créer le compartiment Amazon S3.
3. Mettez à jour les autorisations sur la stratégie de compartiment Amazon S3.

1. Ouvrez le compartiment Amazon S3 et cliquez sur l’onglet Autorisations.
2. Localisez la section Stratégie de compartiment et cliquez sur Modifier.
3. Ajoutez cette déclaration à la Liste de déclarations de la stratégie de compartiment.
    
    - Remplacez `S3-BUCKET-NAME` par le nom du compartiment.
    - Utilisez la table [Mappage des rôles par région](#role-mapping-by-region) pour trouver votre rôle spécifique à une région, puis remplacez `HYPERFORCE-IAM-ROLE`.
    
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
    
    **Remarque :** cette déclaration permet au rôle Hyperforce IAM de répliquer des objets dans le compartiment.Pour plus d’informations, consultez [Octroi d’autorisations lorsque les compartiments source et de destination appartiennent à des personnes différentes Comptes AWS](https://docs.aws.amazon.com/fr_fr/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct) sur le site Web AWS.
    
    - L’utilisation de « \* » et « <path>/\* » accorde l’accès à tous les préfixes du compartiment et du chemin spécifiés dans le compartiment.
    - Les autorisations « s3:ReplicateObject » et « s3:ReplicateDelete » sont les autorisations minimales requises pour répliquer avec succès des objets et supprimer des marqueurs.
4. Facultatif.Si votre compartiment de destination a une stratégie qui restreint l’accès via un point de terminaison Amazon Virtual Private Cloud (VPC), vous devez modifier la stratégie de compartiment en plus du TableauS3ReplicationRoleAccess que vous venez d’ajouter.Pour plus d’informations, consultez [Comment puis-je autoriser uniquement des points de terminaison de VPC ou des adresses IP spécifiques à accéder à mon compartiment Amazon S3 ?](https://repost.aws/fr/knowledge-center/block-s3-traffic-vpc-ip) sur le site Web d’AWS.
    
    Si la règle de compartiment actuelle contient une restriction VPC de ce type :
    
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
    
    Modifiez ensuite la liste « Condition ».Utilisez la table [Mappage des rôles par région](#role-mapping-by-region) pour trouver votre rôle et votre ID de rôle spécifiques à la région, puis remplacez `HYPERFORCE-IAM-ROLE` et `HYPERFORCE-IAM-ROLE-ID`.
    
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
    
    Cette stratégie autorise explicitement le rôle IAM Hyperforce à ReplicateObject et ReplicateDelete.Elle exclut également le rôle de déclaration de refus VPC explicite existante.
5. Cliquez sur Enregistrer les modifications.

## Mappage des rôles par région

Utilisez ce tableau pour trouver votre rôle et votre ID spécifiques à la région lors de la configuration des stratégies S3, du service de gestion des clés et VPC.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">Emplacement</th><td><b>Région Hyperforce</b></td><td style="font-weight: bold;">Pod (<b>Nom du pod</b>)</td><td><b>Rôle IAM Hyperforce</b></td><td><b>ID du rôle IAM Hyperforce</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Asie-Pacifique</td><td><p>Australie</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>Inde</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>Indonésie</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast- c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>Japon</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>Singapour</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>Corée du Sud</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canada</td><td><p>Québec</p></td><td><p>ca-central-1</p></td><td><p>prod-ca- a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europe</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Allemagne</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>Suisse</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">R-U</td><td><p>eu-west-2</p></td><td><p>prod-uk- a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">États-Unis - Ouest</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oregon</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">États-Unis - Est</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virginie</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## Étape 3.Configurer Tableau Cloud

1. Accédez à votre site Tableau.
2. Dans la page Paramètres, sélectionnez l’onglet Intégrations.
3. Dans la section Journal d’activité, sélectionnez le bouton Activer.
4. Dans la boîte de dialogue Configurer la connexion, saisissez les informations suivantes :
    
    1. Dans la zone Numéro de compte AWS, saisissez le numéro de votre compte AWS à 12 chiffres.Il s’agit du numéro de compte AWS associé à votre emplacement de compartiment Amazon S3.
    2. Dans la zone Nom du compartiment S3, saisissez le nom du compartiment Amazon S3 où les fichers du journal d’activité seront livrés.Il s’agit du compartiment Amazon S3 que vous avez créé à l’[Étape 2.Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket).[Étape 2.Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket).Ce doit être un nom valide conforme aux exigences de nom de compartiment AWS.
    3. Dans la zone ARN de la clé KMS, saisissez le nom Amazon Resource Name (ARN) de la clé KMS que vous avez créé à l’[Étape 2.Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket).[Étape 2.Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket).Le numéro de compte dans l’ARN doit correspondre au numéro de compte AWS fourni et utiliser un format valide (à savoir arn:aws:kms:_<region>_:_<account-id>_:key/_<key-id>_).
5. Cliquez sur Envoyer.
    
    La colonne d’état de la connexion affiche En cours lorsque le système tente de répliquer un fichier texte dans le compartiment Amazon S3 cible pour tester la connexion.
    
    Une fois le fichier répliqué avec succès dans le compartiment Amazon S3 cible, la colonne d’état de la connexion indiquera En attente de vérification et affichera un widget pour saisir «Tester le contenu du fichier ».Vous devrez peut-être actualiser la page pour voir les mises à jour.

## Vérifier la réplication du fichier de sécurité

1. Accédez au compartiment Amazon S3 cible et recherchez le dossier commençant par siteLuid (le reste du nom est l’identifiant unique du site).
2. Trouvez le fichier texte nommé `SECURITY_VERIFICATION_FILE.txt`.
3. Téléchargez et ouvrez le fichier texte.
4. Copiez le contenu du texte dans le fichier.
5. Revenez à la page Paramètres et collez le contenu du texte dans le champ de saisie Contenu du fichier texte, puis cliquez sur Envoyer.
6. Si le contenu envoyé est correct, l’état de la connexion passe à Actif.Le journal d’activité est maintenant activé et les données commenceront à être répliquées dans le compartiment Amazon S3 cible.
7. Si le contenu envoyé est incorrect, un message d’erreur s’affiche.Vérifiez que le contenu a été correctement copié sans caractères ni espaces supplémentaires.

## Résolution des problèmes

### Le fichier de vérification de sécurité n’apparaît pas ?

- Il faut parfois jusqu’à 15 minutes pour que le fichier apparaisse dans le compartiment Amazon S3 cible en raison des limitations d’Amazon S3.
    
    Si l’état de la connexion indique « En cours », le fichier tente toujours de se répliquer.Pour plus d’informations, consultez [Résolution des problèmes de réplication](https://docs.aws.amazon.com/fr_fr/AmazonS3/latest/userguide/replication-troubleshoot.html) sur le site Web d’AWS.
- Un état de connexion Échec signifie que le fichier n’a pas pu être répliqué correctement.
    
    Vérifiez que les autorisations sur la stratégie de compartiment Amazon S3 et la stratégie de clé AWS Key Management Service (KMS) contiennent les instructions appropriées.Pour plus d’informations, consultez les rubriques suivantes sur le site Web d’AWS :
    
    - [Résolution des problèmes de réplication](https://docs.aws.amazon.com/fr_fr/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [Configuration d’une réplication quand les compartiments source et de destination appartiennent à des comptes distincts](https://docs.aws.amazon.com/fr_fr/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [J’ai configuré la réplication entre mes compartiments, mais la réplication de nouveaux objets ne se fait pas.Comment puis-je résoudre ce problème ?](https://help.tableau.com/current/online/fr-fr/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=To troubleshoot objects that aren,object to the source bucket.>)

### Autres paramètres requis pour que les fichiers journaux atteignent le compartiment Amazon S3

- La Gestion des versions de compartiment est activée pour le compartiment Amazon S3 (sous Propriétés > Gestion des versions de compartiment).
- L’option Bloquer tous les accès publics est activée pour le compartiment Amazon S3 (sous Autorisations > Bloquer l’accès public (paramètres du compartiment)).
- Le compartiment Amazon S3 dispose des autorisations ACL suivantes uniquement pour le « propriétaire du compartiment » (sous Autorisations > Liste de contrôle d’accès (ACL)) :
    
    - Objets : liste, écriture
    - ACL de compartiment : lecture, écriture
- La stratégie d’autorisations de clé KMS contient la déclaration de l’[Étape 2.Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket).[Étape 2.Créer un compartiment Amazon S3 et configurer les autorisations](#Step2CreateS3Bucket), Étape 2. i. (sous Propriétés > Chiffrement par défaut, cliquez sur l’ARN sous ARN de clé AWS KMS pour accéder à la stratégie de clé KMS).
- Le chiffrement par défaut est activé pour le compartiment Amazon S3 et une clé de compartiment est activée (sous Propriétés > Chiffrement par défaut).
- La stratégie d’autorisations de compartiment Amazon S3 (sous Autorisations > Stratégie de compartiment) correspond exactement à celle des instructions.Assurez-vous d’avoir remplacé l’exemple de valeur "S3-BUCKET-NAME" par le compartiment Amazon S3 que vous venez de créer.

### Changement de région AWS pour les sites sur les pods Europe - Irlande

Entre août 2024 et mars 2025, les sites Tableau Cloud ont été migrés vers [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) de Salesforce.Dans le cadre de la migration, les pods de la région Irlande ont été déplacés vers la région Allemagne.Si votre site résidait sur un pod de la région Irlande, vous devrez reconfigurer le journal d’activité de manière à utiliser un compartiment AWS S3 dans la nouvelle région, à savoir l’Allemagne.