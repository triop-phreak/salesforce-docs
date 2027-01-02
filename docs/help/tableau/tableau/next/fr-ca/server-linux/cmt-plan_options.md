---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e4288cba3212511127df928c3b35119dfeaa0191c646c9b6151f34959690703
title: "Plans de migration : Options de plan"
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72aa5e1c5508982e31598240400f5db0e2c3ef96e2be719cb1a8ded9eb0d18f1
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Plans de migration : Options de plan

La dernière étape de la création d’un plan de migration dans le Tableau Content Migration Tool est de configurer les options du plan.

## Étape 1 : Configurer les options

![Paramètres des options de plan, notamment les actualisations d’extraits, la gestion des erreurs et la création automatique de programmations](/tableau/next/fr-ca/server-linux/fr-ca/Img/cmt-plan-options02.png)

Le champ Plan Name est le nom du plan tel qu’il apparaîtra dans Content Migration Tool. Nous vous recommandons d’utiliser un nom convivial pour le nom de votre plan.

Voici les options disponibles :

- Refresh Extracts After Migration: Si cette option est sélectionnée, les extraits de données seront actualisés immédiatement après la migration si Content Migration Tool détecte qu’ils ont été modifiés pendant la migration. Cliquez sur le lien Filter pour exclure des extraits spécifiques. Pour plus d’informations, consultez [Exclure les actualisations d’extraits](#exclude-extract-refreshes) ci-dessous.
- Automatically create Extract Refresh Schedules that do not Exist : Crée automatiquement des programmations d’extrait de destination qui n’existent pas. Si cette option n’est pas cochée, les programmations source qui n’existent pas sur le serveur de destination ne seront pas copiées.
- Continue Migration if Workbook or Data Source FailsSi cette case est cochée, les erreurs de migration d’un classeur ou d’une source de données n’entraîneront pas l’arrêt de la migration. Les erreurs seront enregistrées et la migration se poursuivra. Les erreurs pendant le contrôle de version arrêtent toujours la migration.
- Poursuivre la migration si le mappage des autorisations ou de la propriété échoue : si cette case est cochée, les erreurs de copie des autorisations ou de la propriété n’entraîneront pas l’arrêt de la migration. Les erreurs seront enregistrées et la migration se poursuivra.

### Exclure les actualisations d’extraits

En cliquant sur Filtre à côté de Actualiser les extraits après la migration, vous pouvez choisir les classeurs ou les sources de données publiées qui ne seront pas actualisées automatiquement. Utilisez les boutons fléchés pour sélectionner les éléments que vous souhaitez exclure, puis cliquez sur OK.

![Contrôle de version pour archiver les classeurs et les sources de données publiées, ainsi que leur emplacement d’archivage.](/tableau/next/fr-ca/server-linux/fr-ca/Img/cmt-plan-options-exclude-extract-refresh.png)

## Étape 2 : Contrôle de version

Ces options vous permettent d’éviter de perdre les classeurs existants dans le site de destination qui pourraient être remplacés par les classeurs migrés.

![Contrôle de version pour archiver les classeurs et les sources de données publiées, ainsi que leur emplacement d’archivage.](/tableau/next/fr-ca/server-linux/fr-ca/Img/cmt-plan-options-version-control.png)

Sélectionnez Enable pour enregistrer les versions précédentes de votre contenu. Vous pouvez choisir d’archiver des classeurs et/ou des sources de données publiés. Une fois le contrôle de version activé, vous devez sélectionner un projet dans le menu Archive To qui répertorie tous les projets de votre site de destination. Nous vous recommandons de créer un projet d’archive distinct pour stocker votre contenu versionné. Cliquez sur le bouton Actualiser pour afficher tous les projets qui ont été ajoutés ou modifiés sur le site.

## Étape 3 : Enregistrer le plan

Une fois que vous avez sélectionné vos options de plan, cliquez sur Save Plan pour enregistrer votre plan pour une utilisation future. Le plan sera enregistré dans le dossier `Documents\Tableau Content Migration Tool Plans` sur votre ordinateur local.

## Étape 4 : Passer à l’étape suivante

Une fois prêt, cliquez sur Verify & Run pour terminer la phase de planification et vous préparer à exécuter votre plan.

## Qui peut le faire?

Utilisateur du site Tableau avec un rôle Explorer ou supérieur. Pour migrer du contenu, vous devez disposer des Fonctionnalité **Afficher** et **Télécharger/Enregistrer une copie** sur le site source, et des droits de fonctionnalités **Afficher** et **Publier** pour les projets cibles sur le site de destination. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/v0.0/server-linux/fr-ca/permissions.htm).