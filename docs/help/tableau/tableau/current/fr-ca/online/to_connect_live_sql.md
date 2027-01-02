---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 258dee25de0622069284172ae4692f8d1c265f07f459a836a774493e6889866a
title: "Tableau Cloud : Autoriser les connexions en direct aux données SQL dans le nuage"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02aa577d359dbdac0be0edb8699c50207bba933a3a087d4a15750503abe2a519
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Autoriser les connexions en direct aux données hébergées sur une plateforme de nuage

Vous disposez de nombreuses options pour gérer les données sous-jacentes à vos classeurs Tableau Cloud. Vous pouvez choisir comment maintenir les données à jour en fonction des besoins de votre entreprise. Selon la source de données, vous pouvez exploiter une connexion en direct ou créer un extrait et définir un calendrier d'extraction pour conserver les données à jour. Vous pouvez également intégrer les identifiants ou demander aux utilisateurs de fournir des informations d’identification pour accéder aux données lorsqu’ils ouvrent des vues qui se connectent au contenu.

Si vous gérez des donnés relationnelles sur une plateforme de nuage, vous pouvez utiliser des connexions en direct à ces données lorsque vous publiez des classeurs et des sources de données sur Tableau Cloud. Lorsque vous utilisez une connexion en direct, vous n’avez pas besoin de publier un extrait statique des données.

## Activer les connexions chiffrées

Le chiffrement des connexions à l’aide de SSL est une option pour les source de données sous-jacentes. Vous pouvez activer le chiffrement SSL pour les connexions à vos données SQL hébergées lorsque vous créez la connexion dans Tableau Desktop. Effectuez les étapes suivantes pour activer les connexions chiffrées.

> [!TIP]
> 
> **Remarque :** assurez-vous que Tableau Cloud figure dans la liste d’autorisations de votre fournisseur de données.

1. Dans Tableau Desktop, connectez-vous aux données.
2. Dans la boîte de dialogue Connexion au serveur, cochez la case Nécessite SSL.
3. Pour PostgreSQL, les connexions compatibles avec SQL Server et les autres connexions qui n’ont pas la possibilité d’intégrer des certificats dans la source de données, cliquez sur OK pour terminer.
    
    Pour certaines connexions compatibles, un texte lié apparaît sous la case à cocher Nécessite SSL. Ceci indique que vous pouvez spécifier un fichier de certificat alternatif à utiliser, par exemple un certificat auto-signé.
4. (Facultatif) Utilisez un certificat auto-signé ou un autre certificat personnalisé pour vous connecter à ces données via SSL.
    
    1. Sélectionnez le texte du lien qui apparaît.
        
        ![](/tableau/current/fr-ca/online/fr-ca/Img/to_connect_live_sql1.png)
    2. Dans la boîte de dialogue Configurer et utiliser un certificat SSL, spécifiez le fichier **.pem** du certificat.
        
        Par exemple, pour les connexions MySQL vers les données hébergées sur Amazon RDS, vous pouvez pointer vers le fichier de certificat auto-signé sur Amazon à [cette adresse](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem).

### Certificats non approuvés

Si vous utilisez des certificats qui ne sont pas approuvés par Tableau Cloud, tels que des certificats auto-signés ou des certificats signés par l’autorité de certification interne de votre entreprise, vous pouvez rencontrer des problèmes de connexion depuis Tableau Cloud. Essayez l’une des solutions suivantes.

- Si votre connecteur permet d’intégrer des certificats personnalisés, utilisez cette possibilité. (C'est la méthode utilisée dans la section précédente)
- Obtenez de nouveaux certificats pour votre base de données qui sont signés par une autorité de certification publique de confiance.
- Utilisez [Tableau Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm), qui est le proxy de connexion de Tableau. Vous pouvez configurer vos certificats de manière à ce qu’ils soient approuvés sur l’ordinateur exécutant Bridge, soit en utilisant des fichiers TDC, des fichiers de propriétés, soit en installant vos certificats dans le magasin de confiance système de Windows.

### Connecteurs pris en charge

Reportez-vous à l’onglet « Tableau Cloud » dans la rubrique [Creators : Se connecter aux données sur le Web](https://help.tableau.com/current/online/fr-ca/creator_connect.htm#connector_list) pour obtenir la liste des connecteurs pris en charge.

Pour plus d’informations sur les fonctionnalités prises en charge par connecteur, consultez la rubrique du connecteur spécifique dans la section [Connecteurs pris en charge](https://help.tableau.com/current/pro/desktop/fr-ca/exampleconnections_overview.htm) de l’aide utilisateur de Tableau.

**Remarque :** Tous les connecteurs de cette liste ne sont pas pris en charge par Tableau Prep Conductor. Pour afficher la liste des connecteurs pris en charge, ouvrez Tableau Prep Builder et développez le volet Connexion .

## Voir également

- [Exemples de connecteur](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#exampleconnections_overview.htm) dans l’Aide de Tableau