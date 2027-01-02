---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e645beee1c67cb5c7b4af714453bdb77e7c798b06a7046fe400f7591b73a3455
title: Ajouter, renommer, supprimer ou activer des sites
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/fr-fr/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d1cb9ae990230e5891ae1d3eefe992a9783972629b114d348d7101a0e755001
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Passer au contenu principal](#main-content)

# Ajouter, renommer, supprimer ou activer des sites

Dans Tableau Cloud Manager (TCM), les sites que vous gérez correspondent aux sites Tableau Cloud au sein de votre organisation. Par défaut, un client contient jusqu’à 3 sites, mais cette capacité augmente avec les différents types de licences : jusqu’à 10 sites avec une licence [Enterprise](https://help.tableau.com/current/online/fr-fr/to_tab_enterprise_features.htm) et un maximum de 50 avec une licence [Tableau+](https://help.tableau.com/current/online/fr-fr/to_tab_plus_features.htm).

**Remarque :** les clients du programme pilote multi-sites ne sont pas éligibles pour gérer plusieurs sites à l’aide de Tableau Cloud Manager. Pour plus d’informations sur la disponibilité des fonctionnalités, contactez votre représentant de compte Tableau.

La page Sites contient des données pour chaque site de votre locataire, y compris l’emplacement du site, le nombre d’utilisateurs et l’utilisation du stockage. TCM vous permet de gérer les sites et les utilisateurs, mais ne s’étend pas à la gouvernance du contenu et des paramètres du site. Ces fonctionnalités sont réservées aux utilisateurs dotés du rôle Administrateur de site, qui disposent de l’accès et des autorisations nécessaires au niveau du site.

Cette rubrique vous guide à travers les étapes permettant d’ajouter de nouveaux sites et de modifier les sites existants dans TCM.

## Ajouter des sites

En tant qu’administrateur Cloud, vous pouvez étendre les capacités de votre organisation dans Tableau Cloud en ajoutant de nouveaux sites. Tableau recommande de créer des sites lorsque vous devez gérer un ensemble unique d’utilisateurs et leur contenu séparément des autres. Envisagez de créer un site pour les scénarios suivants :

- **Séparation d’environnement :** pour distinguer les environnements de développement, de test et de production.
- **Isolement de projet :** pour les projets exigeant de la confidentialité ou indépendants des projets existants.
- **Exigences régionales :** en cas d’expansion dans de nouvelles régions ou pour se conformer à des lois spécifiques sur la résidence et la confidentialité des données.

Pour ajouter un site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Dans la page Sites, cliquez sur Nouveau site.
3. Renseignez les champs de la boîte de dialogue Nouveau site :
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/tcm_sites_new.png)
    
    1. **Nom du site :** un nom pour le site Tableau Cloud. Le nom du site peut être le nom de votre organisation ou celui d’une équipe spécifique, telle que Ventes ou Marketing. Un nom descriptif permet aux utilisateurs de comprendre rapidement l’objectif du site.
        
        - Doit être unique dans Tableau Cloud Manager (TCM) et dans le module Tableau Cloud hébergeant le locataire.
        - Ne peut contenir que des lettres Unicode, des chiffres et les caractères `!@$%*.?-_,'()&/:#`.
        - Ne doit pas dépasser 80 caractères.
    2. **URI du site :** l’identifiant de ressource uniforme (URI) que les utilisateurs saisissent pour se connecter au site.
        
        - Doit être unique pour tous les pods Tableau Cloud.
        - Peut uniquement contenir des lettres (`A-Z`, `a-z`), des chiffres (`0-9`), des traits d’union (`-`) ou des traits de soulignement (`_`).
        - Doit commencer et se terminer par une lettre ou un chiffre.
    3. **Emplacement du site :** zone géographique ou pod où le site Tableau Cloud est hébergé. Nous vous suggérons de sélectionner l’emplacement le plus proche de votre base d’utilisateurs.
    4. **Administrateur initial du site :** adresse e-mail de l’administrateur initial du site. Pour accéder aux analyses et aux paramètres du site, ajoutez-vous en tant qu’administrateur initial du site. D’autres administrateurs de site pourront être ajoutés ultérieurement.
4. Vérifiez les valeurs et cliquez sur Créer.

L’administrateur initial du site reçoit un e-mail contenant les étapes à suivre pour se connecter au site. Pour plus d’informations, voir [Se connecter à Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_signin.htm).

### Modifier l’authentification du site

L’authentification du site ne peut être configurée que par les administrateurs de site, directement au niveau du site. Si vous êtes un administrateur Cloud, vous devez également disposer des privilèges d’administrateur de site pour modifier les paramètres d’authentification. Pour plus d’informations, consultez [Configurer l’authentification pour les sites Tableau Cloud](https://help.tableau.com/current/online/fr-fr/cloud_manager_auth.htm#configure-site-auth).

### Impossible d’ajouter un nouveau site

Lorsque vous ajoutez un site à votre locataire, l’erreur suivante s’affiche :

_« Impossible de créer le site en raison de l’absence de capacité disponible. Modifiez les limites de site par défaut ou personnalisez les limites cloud, puis réessayez. »_

Ce problème peut se produire lorsque la capacité minimale disponible n’est pas suffisante pour créer le nouveau site. Chaque site sur le locataire nécessite une allocation minimale de capacité pour fonctionner. Pour résoudre ce problème, consultez le tableau pour connaître les limites de capacité minimum (qui sont définies par Tableau) et mettre davantage de capacité à disposition du nouveau site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Type de capacité</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite de capacité minimale</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extraits simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API Extrait</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abonnements simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API Publication&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flux simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations (si la licence utilise un modèle basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Synthèses Pulse (si la licence utilise un modèle basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Pour augmenter la capacité disponible, envisagez de déplacer la capacité depuis d’autres sites pour libérer davantage de capacité non allouée.

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/) en tant qu’administrateur cloud.
2. Dans le volet de navigation gauche, accédez à la page Capacités.
3. Dans la page Capacités, cliquez sur Personnaliser les limites du site.
4. Identifiez le site et le type de capacité qui ont une capacité que vous pouvez mettre à disposition.
5. Entrez une valeur ou sélectionnez le bouton fléché vers le bas à côté du type de capacité pour réduire la limite de capacité.
6. Une fois que vous avez terminé, cliquez sur Enregistrer.

Après avoir rendu une certaine capacité disponible en personnalisant les limites de capacité, ajoutez à nouveau le nouveau site. Pour plus d’informations sur l’ajout de sites dans TCM, consultez [Ajouter, renommer, supprimer ou activer des sites](#).

## Renommer des sites

Vous pouvez renommer des sites de manière à refléter les changements organisationnels. Renommer un site met à jour l’URI (Uniform Resource Identifier) du site, ce qui annule les références de site existantes.

**Important :** la modification d’un nom de site est un processus perturbateur qui affecte l’accès à tout le contenu du site. Après la modification, demandez aux administrateurs de site et aux utilisateurs de mettre à jour leurs favoris, leurs vues intégrées et leurs applications externes avec la nouvelle URI du site.

Commencez par renommer un site de test pour comprendre l’impact. Le test vérifie que vos liens et vos applications fonctionnent et vous donne le temps de préparer les utilisateurs avant de renommer les sites de production.

Pour renommer un site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Dans la page Sites, sélectionnez le site à renommer.
3. Cliquez sur le menu Actions ou l’icône des points de suspension (**...**) et sélectionnez Renommer.
4. Renseignez les champs de la boîte de dialogue Renommer le site :
    
    1. **Nouveau nom du site :** un nom pour le site Tableau Cloud.
        
        - Doit être unique dans Tableau Cloud Manager (TCM) et dans le module Tableau Cloud hébergeant le locataire.
        - Ne peut contenir que des lettres Unicode, des chiffres et les caractères `!@$%*.?-_,'()&/:#`.
        - Ne doit pas dépasser 80 caractères.
    2. **Nouvel URI du site :** le nouveau URI que les utilisateurs saisissent pour se connecter au site. Cet URI se met à jour automatiquement pour correspondre au nouveau nom du site, mais vous pouvez saisir une valeur personnalisée.
        
        - Doit être unique pour tous les pods Tableau Cloud.
        - Peut uniquement contenir des lettres (`A-Z`, `a-z`), des chiffres (`0-9`), des traits d’union (`-`) ou des traits de soulignement (`_`).
        - Doit commencer et se terminer par une lettre ou un chiffre.
5. Vérifiez les values et cliquez sur Renommer.

## Supprimer des sites

La suppression d’un site le désactive immédiatement et programme sa suppression après 30 jours. Pendant cette période, le site est inaccessible aux utilisateurs, mais vous pouvez le réactiver à tout moment dans le délai de 30 jours. Avant de procéder à la suppression, assurez-vous que les administrateurs du site ont informé les propriétaires de contenu de sauvegarder tous les classeurs et sources de données nécessaires. La suppression du site est irréversible au terme du délai de 30 jours et tout le contenu publié sera définitivement supprimé.

**Remarque :** dans le cas d’une suppression accidentelle d’un site, attendez jusqu’à 24 heures pour que l’opération soit terminée avant de tenter de réactiver le site.

Pour supprimer un site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Accédez à la page Sites et cochez la case en regard du site que vous souhaitez supprimer.
3. Cliquez sur l’icône de menu Actions ou l’icône des points de suspension (**...**) et sélectionnez Supprimer.
4. Dans la boîte de dialogue de confirmation, cliquez sur Supprimer. Une notification apparaît, indiquant que la suppression du site est programmée.

Une fois sa suppression est programmée, le site affiche le statut « Suppression en attente » et est retiré de la page Sites dans Cloud Manager lors de sa suppression. Pour afficher les jours restants avant la suppression, survolez l’icône d’information dans la colonne Statut.

![](/tableau/current/fr-fr/online/fr-fr/Img/tcm_sites_delete_info.png)

## Activer les sites

Les administrateurs Cloud peuvent activer un site dont la suppression est programmée dans un délai de 30 jours pour empêcher une suppression définitive et garantir une disponibilité continue.

Pour activer un site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Accédez à la page Sites et cochez la case en regard du site que vous souhaitez activer.
3. Cliquez sur l’icône de menu Actions ou des points de suspension (**...**) et sélectionnez Activer.
4. Dans la boîte de dialogue de confirmation, cliquez sur Activer.

Une fois activé, le site reflète un statut « Actif » et est à nouveau accessible aux utilisateurs. L’activation du site conserve tous les classeurs et sources de données existants sans aucune modification.

### Activation d’utilisateurs et rôles sur le site

Lors de l’activation d’un site, les utilisateurs récupèrent les rôles qu’ils occupaient avant la suppression planifiée du site. S’il n’y a pas suffisamment de licences disponibles, par exemple lorsque d’autres sites consomment des licences pendant l’état suspendu, les utilisateurs sont ajoutés jusqu’à ce que le nombre de licences disponibles soit épuisé. Tous les utilisateurs restants n’ont pas de licence sur le site.

Pour accorder une licence aux utilisateurs concernés, ajustez les limites de rôle sur le site sur tous les sites. Pour plus d’informations, consultez [Gérer les limites des rôles sur le site](https://help.tableau.com/current/online/fr-fr/cloud_manager_site_role_limit.htm).