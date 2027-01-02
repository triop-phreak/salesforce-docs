---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aafdeaacc285bab8ea32a683b58cb05d1415868639aa9158cc5c53957c98ef85
title: Actualiser des sources de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7b704a19ec93cb45d9475b4d7200cbcfbca26996d46e2d58b8845dba649a3fa
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Actualiser des sources de données

Si vous êtes connecté à une source de données ayant été modifiée, vous pouvez immédiatement mettre à jour Tableau Desktop en sélectionnant une source de données dans le menu Données, puis en sélectionnant Actualiser.

Toutes les connexions ne se comporteront pas de la même manière. On distingue trois types de connexion principaux : la connexion en direct, l’extrait et la source de données publiée. Le type de connexion est indiqué par l’icône en regard de votre source de données dans le volet Données.

### Connexion en direct

![Icône Source de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/Menu_Ds.png)

Une connexion en direct envoie des requêtes à la base de données et met à jour la vue en fonction des résultats. Toutefois, les champs spécifiques interrogés sont définis lors de la création initiale de la connexion. L’actualisation de la source de données mettra à jour les champs nouveaux ou modifiés. Pour plus d’informations, consultez [Connexion à vos données](https://help.tableau.com/current/public/desktop/fr-ca/basicconnectoverview.htm).

### Extrait

![Icône d’extrait de la source de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/Menu_Ds_Extract.png)

L’actualisation d’un extrait interroge la source de données d’où l’extrait a été créé et reconstruit l’extrait. Ce processus peut demander un certain temps, selon la taille de l’extrait.

### Source de données publiée

![Étincelles Tableau Cloud.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/Online_Tableau_Sparkle.png)

Lorsque vous êtes connecté à une source de données publiée, la source de données peut être une connexion en direct ou un extrait. La sélection de l’onglet Source de données indique si la source de données publiée est une connexion en direct ou un extrait. Si la source de données est un extrait, toutes les actualisations de l’extrait sont gérées par Tableau Server et ne peuvent être actualisées que par le serveur.

## Modifications apportées aux données sous-jacentes

Si vous supprimez un champ d’une source de données utilisée dans une feuille de calcul Tableau, puis que vous actualisez la source de données, un message d’avertissement s’affiche, indiquant que le champ va être supprimé de la vue et que la feuille de calcul ne s’affichera pas correctement en raison du champ manquant.

En cas de modification de données sous-jacentes (ajout de nouveaux champs ou de nouvelles lignes, modification des valeurs des données ou des noms des champs ou suppression de données), Tableau prend en compte ces modifications lors de la prochaine connexion à la source de données. Toutefois, comme Tableau Desktop interroge les données et ne les importe pas, vous pouvez immédiatement mettre à jour Tableau pour prendre en compte les modifications sans vous déconnecter, à condition que les modifications aient été au préalable enregistrées dans les données sous-jacentes.