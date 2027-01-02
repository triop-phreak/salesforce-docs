---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 381353d660ca68a1640c54d66a8960a0ffd0f3121c2f434e36775fe0345a5291
title: Programmer des actualisations d’extrait tandis que vous publiez un classeur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36d35e6453a85f7452abf876e66a582147bbc32655a267355fff2389cb380d4f
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Programmer des actualisations d’extrait tandis que vous publiez un classeur

Lorsque vous publiez des classeurs qui se connectent à des extraits, vous pouvez configurer une programmation de mises à jour (actualisations) pour ces extraits pour que les vues dans ces classeurs soient toujours à jour.

La manière dont vous pouvez définir et gérer les programmations d’actualisations dépend de l’emplacement où vous publiez et du type de données d’origine.

- Lorsque vous publiez vers **Tableau Server**, la programmation s’exécute et est gérée sur le serveur.
- Quand vous publiez vers **Tableau Cloud :**
    
    - Si les extraits sont issus de données dans le nuage (par exemple, Google Analytics ou Salesforce), les programmations s’exécutent et sont gérées dans Tableau Cloud.
    - Si les extraits proviennent de données locales ou de données du connecteur de données Web (WDC), vous définissez et gérez les programmations d’actualisations à l’aide de Tableau Bridge.

**Remarque :** Dans de nombreuses organisations, un gestionnaire ou un administrateur du contenu serveur gère toutes les programmations d’actualisations. Avant de publier, nous vous recommandons de vérifier auprès de votre administrateur s’il y a des directives à suivre pour ces programmations.

## Définir une programmation lors de la publication de contenu

Lors du processus de publication, après avoir cliqué sur le bouton Publier, les options de programmation appropriées pour vos types de données et pour la destination de publication s’affichent.

Si vous publiez une source de données multiconnexion, vous devez définir une programmation d’actualisation pour chaque connexion d’extrait dans la source de données.

Pour utiliser des programmations d’actualisations avec des connexions à une base de données qui exige de se connecter, vous devez stocker (intégrer) les informations d’identification d’un utilisateur de la base de données avec la connexion. Pour plus d’informations, consultez [Définir les informations d’identification pour accéder à vos données publiées](https://help.tableau.com/current/public/desktop/fr-ca/publishing_sharing_authentication.htm).

**Publier et actualiser dans Tableau Cloud** 

Pour les subtilités relatives à chaque type de donnée que vous publiez dans Tableau Cloud, consultez [Mettre les données à jour](https://help.tableau.com/current/online/fr-ca/help.htm#to_keep_data_fresh.htm). Voici quelques informations à savoir :

- Si votre classeur se connecte aux données dans le nuage, ajoutez Tableau Cloud à la liste autorisée de votre fournisseur de données dans le nuage. La plage d’adresses IP pour votre emplacement de site est répertoriée dans [Autoriser l’accès aux données publiées vers Tableau Cloud](https://help.tableau.com/current/public/desktop/fr-ca/publish_tableau_online_ip_authorization.htm).
- Tableau Bridge démarre pendant le processus de publication si votre source de données ou votre classeur se connecte à des données locales.
    
    Tableau Bridge prend en charge une autorisation de base de données standard et ne peut pas actualiser les données auxquelles vous vous connectez via OAuth. Pour en savoir plus, consultez [Utiliser Tableau Bridge pour développer les options d’actualisation des données](https://help.tableau.com/current/online/fr-ca/help.htm#to_sync_local_data.htm).
- Lorsque vous publiez une source de données multi-connexions dans Tableau Cloud, si une connexion nécessite l’actualisation à l’aide de Tableau Bridge, vous devez utiliser Bridge pour actualiser _toutes_ les connexions dans la source de données.
    
    Par exemple, supposons que vous publiez une source de données avec une connexion vers un extrait de données MySQL hébergé dans le nuage, et une connexion en direct vers une base de données SQL Server sur site. Bien que Tableau Cloud prenne en charge l’actualisation des données MySQL hébergées, dans ce cas, vous devrez utiliser le client Bridge pour conserver à la fois les connexions SQL Server et MySQL.
    
    Pour des informations sur l’utilisation de connexions en direct et d’extraits dans une source de données, consultez [Utilisation de sources de données multi-connexions](https://help.tableau.com/current/pro/desktop/fr-ca/joining_tables.html%23aboutmulticonnection).

### Actualisation des extraits de connecteur de données Web

Lorsque vous publiez un classeur avec une source de données de connecteur de données Web (WDC) , vous devez _importer_ le connecteur de données Web dans Tableau Server avant de pouvoir configurer une programmation d’actualisation. Cette opération est uniquement disponible sur Tableau Server. Pour plus d’informations, consultez [Connecteurs de données Web dans Tableau Server](https://help.tableau.com/current/server/fr-ca/help.htm#datasource_wdc.htm#refreshing_extracts) dans l’aide de Tableau Server.

Pour plus d’informations sur l’actualisation des sources de données de connecteur de données Web publiées sur Tableau Cloud, consultez [Utiliser Tableau Bridge pour développer les options d’actualisation des données](https://help.tableau.com/current/online/fr-ca/help.htm#to_sync_local_data.htm) dans l’aide de Tableau Cloud.