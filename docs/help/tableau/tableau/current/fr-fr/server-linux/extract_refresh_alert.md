---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e26dee7118c57ea6a3b3c67211cb058a5d256534aeeb32d8555b125374c6435d
title: Gestion des alertes d’actualisation des extraits
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/extract_refresh_alert.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/extract_refresh_alert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b431c61574081ac1254b3dba58d1bfbdca57d50b7a94a3329e1f6d8e5dd51965
description: Handle and resolve extract refresh alerts and suspended refreshes on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Gestion des alertes d’actualisation des extraits

Lorsque Tableau Server ne peut pas mener à bien une actualisation programmée, une alerte s’affiche pour signaler l’échec de l’actualisation. En cas d’échecs de l’actualisation programmée cinq fois d’affilée, Tableau Server suspend l’actualisation. Si une actualisation est suspendue, Tableau Server ne tente pas de l’exécuter à nouveau avant que quelqu’un n’ait pris une mesure corrective pour résoudre la cause de l’échec.

**Remarque :** le nombre d’échecs consécutifs pour une actualisation est défini sur cinq par défaut, mais peut être modifié par l’administrateur Tableau Server à l’aide de la commande`backgrounder.failure_threshold_for_run_prevention`. Consultez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm) pour plus d’informations.

![Menu d’alertes avec trois icônes associées.](/tableau/current/fr-fr/server-linux/fr-fr/Img/maintenance_alerts.png)

Le menu Alertes ne s’affiche que si une actualisation d’extrait échoue et que êtes :

- Un administrateur système ou de site
- L’auteur du classeur ou de la source de données qui n’a pas pu être actualisé(e)
- L’auteur d’un classeur qui se connecte à une source de données qui n’a pas pu être actualisée

L’ouverture du menu Alertes permet de consulter plus d’informations sur les échecs d’actualisation :

![Détails d’une alerte de maintenance pour une source de données obsolète.](/tableau/current/fr-fr/server-linux/fr-fr/Img/maintenance_alerts_details.png)

Lorsqu’une Source de données est répertoriée en tant qu’Intégrée, cela signifie que la définition de la source de données (qui inclut des éléments tels que les informations d’identification de la source de données ou le nom de la base de données) est intégrée ou réside dans le classeur lui-même, créé à l’origine dans Tableau Desktop.

Lorsque le nom d’une source de données ou d’un classeur est répertorié en tant que Source de données (par exemple, Source de données : sales\_data), cela signifie que la source de données est une Source de données Tableau Server. La définition de la source de données réside sur Tableau Server.

Dans le volet Données de Tableau Desktop, vous pouvez déterminer si la source de données se trouve dans Tableau Server ou si elle est locale. Si la source de données réside sur le serveur, une icône Tableau est affichée en regard de son nom, et non une icône de base de données :  

![Un menu avec une option en surbrillance pour les données démographiques.](/tableau/current/fr-fr/server-linux/fr-fr/Img/data_source_ts_icon.png)

## Résolution des problèmes d’actualisation d’extraits

Pour résoudre les problèmes d’actualisation, vous pouvez prendre d’une des mesures suivantes, selon la cause indiquée dans l’alerte :

- **Erreurs liées à la validation des jetons d’accès ou aux informations d’identification**
    
    Vous pouvez résoudre certains problèmes d’actualisation d’extrait en cliquant sur Informations de connexion dans l’alerte. Cochez la case à côté de la source de données problématique, cliquez sur Actions > Modifier la connexion, puis saisissez les informations manquantes. Cliquez sur Enregistrer lorsque vous avez terminé. Après avoir mis à jour les informations de connexion, Tableau Server redémarre la programmation d’actualisation.
    
    Si vous avez intégré initialement les informations d’identification ou d’autres informations de connexion lors de la publication du classeur ou de la source de données depuis Tableau Desktop, vous pouvez également republier le classeur ou la source de données. Dans le cadre du processus de publication, vous pouvez choisir de définir un nouveau programmation d’actualisation. Si vous ne choisissez pas une nouvelle programmation, Tableau Server redémarre la programmation existante.
- **Erreurs indiquant que la base de données n’est pas accessible**
    
    Vérifiez que la base de données est en ligne et que vous pouvez vous connecter pour accéder aux données. Vous pouvez utiliser le lien Réessayer dans l’alerte pour redémarrer le programmation d’actualisation.
- **Erreurs lors de l’utilisation de filtres utilisateur ou de l’emprunt d’identité**
    
    Consultez la [Base de connaissances de Tableau](https://kb.tableau.com/articles/issue/extract-refresh-unsuccessful-when-using-user-filters?lang=fr-fr).

S’il est impossible de résoudre le problème en modifiant la connexion de données, il sera nécessaire de le faire dans Tableau Desktop et de publier à nouveau le classeur.

**Astuce :** Les administrateurs peuvent modifier les connexions de données à tout moment sur la page Connexions de données, accessible depuis chaque site à partir de l’onglet Contenu et de l’onglet Connexions de données.