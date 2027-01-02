---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2294c7fa66e13409608734822131c192042a38a5058569d5cf5efaca4a1765b
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d728f91d47b21fe504c1ddac452c45886f10e90fdf6972b6cc9f633f084e6765
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Salesforce Marketing Cloud

Cet article décrit comment connecter Tableau au connecteur Salesforce Marketing Cloud. Pour commencer, vous devez installer le connecteur et configurer l’instance pour accepter les connexions API (Application Programming Interface). Le connecteur Marketing Cloud a besoin d’un module d’extension (fichier .taco) et d’un pilote.

**Remarque :** ’authentification multifacteur (MFA) n’est pas prise en charge.

## Pilote requis

Vérifiez que le pilote est installé sur votre ordinateur. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche un message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers?_ga=2.20630968.1085652253.1659977445-2116059056.1644518172) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Contournement de l’authentification MFA

En cas de problèmes lors de l’utilisation de MFA avec Salesforce Marketing Cloud. Vous devez d’abord activer MFA en vous connectant à l’interface utilisateur Web, et suivre ensuite les étapes sur Tableau Exchange. Pour obtenir des instructions, consultez :

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### Installer le connecteur

Effectuez les étapes suivantes pour installer le connecteur dans Tableau.

1. Dans Tableau, dans le volet **Conne**xion, accédez à la section **À un serveur**.
2. Sélectionnez Plus, et dans la liste des connexions, sélectionnez **Salesforce Marketing Cloud.** Si nécessaire, laissez Tableau installer le connecteur et redémarrer.
3. Dans la boîte de dialogue qui apparaît, entrez les informations suivantes :
    1. Sous Utilisateur, entrez le nom de l’utilisateur de l’API Marketing Cloud.
    2. Sous Mot de passe, entrez le mot de passe associé au compte utilisateur API dans Marketing Cloud.
    3. Sous Sous-domaine, entrez le sous-domaine indiqué comme faisant partie de l’URI SOAP Base dans le résumé de la configuration de Marketing Cloud (par exemple, `https://<<SubDomain>>.soap.marketingcloudapis.com/`).
4. Cliquez sur Se connecter pour terminer la connexion.

## Configurer l’instance Marketing Cloud

Le connecteur Marketing Cloud a besoin d’une intégration d’API pour être configuré et recevoir les privilèges appropriés. Une fois configurée, votre instance a une valeur de sous-domaine qui peut être saisie dans la boîte de dialogue du connecteur de Tableau.

Utilisez la [documentation](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "lien vers la documentation du sous-domaine Salesforce Marketing Cloud") de Salesforce Marketing Cloud pour identifier votre sous-domaine.

**Remarque :** seuls les administrateurs Marketing Cloud peuvent configurer un sous-domaine.

## Actualiser vos données

Tableau prend uniquement en charge les connexions d’extraits de données pour le connecteur Marketing Cloud. Vous pouvez mettre à jour les données en actualisant l’extrait de données. Pour plus d’informations, consultez [Actualiser les extraits](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_refresh.htm). Pour en savoir plus sur les programmations d’actualisation, consultez [Programmer des actualisations d’extrait tandis que vous publiez un classeur](https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_schedules.htm).

#### Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser les données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.
- Aide de Salesforce : [Configurer Tableau dans Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=fr_ca)
- Aide de Salesforce : [Activer Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=fr_ca)
- Aide de Salesforce : [Utiliser les données de Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=fr_ca)