---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 103a185633207cf520a1d26eb7a604e0af696659a45d597940efa17b029d8847
title: Ajouter, renommer, supprimer ou activer des sites
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/fr-ca/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a78c89c02dc5fc5fdf55e8fd1e799693ccbb9cb2134187aa6cc190fce10432e3
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Passer au contenu principal](#main-content)

# Ajouter, renommer, supprimer ou activer des sites

Dans Tableau Cloud Manager (TCM), les sites que vous gérez correspondent aux sites Tableau Cloud de votre entreprise. Par défaut, un locataire contient jusqu’à 3 sites, mais ce nombre augmente selon les différents types de licences, pouvant aller jusqu’à 10 sites avec une licence [Enterprise](https://help.tableau.com/current/online/fr-ca/to_tab_enterprise_features.htm) et jusqu’à un maximum de 50 sites avec une licence [Tableau+](https://help.tableau.com/current/online/fr-ca/to_tab_plus_features.htm).

**Remarque :** Les clients du programme pilote multisite ne peuvent pas gérer plusieurs sites à l’aide de Tableau Cloud Manager. Pour plus d’informations sur les fonctionnalités disponibles, contactez le représentant de votre compte Tableau.

La page Sites contient des données pour chaque site de votre locataire, notamment l’emplacement du site, le nombre d’utilisateurs et l’utilisation du stockage. TCM vous permet de gérer les sites et les utilisateurs, mais il ne s’étend pas à la gouvernance du contenu et des paramètres du site. Ces fonctionnalités sont réservées aux utilisateurs ayant le rôle d’administrateur de site et qui disposent de l’accès et des autorisations nécessaires au niveau du site.

Cette rubrique vous présente les étapes à suivre pour ajouter de nouveaux sites et modifier les sites existants dans TCM.

## Ajouter des sites

En tant qu’administrateur de nuage, vous pouvez étendre les fonctionnalités de votre entreprise dans Tableau Cloud en ajoutant de nouveaux sites. Tableau recommande de créer des sites lorsque vous devez gérer un ensemble unique d’utilisateurs et leur contenu séparément des autres. Pensez à créer un site dans les cas suivants :

- **Séparation des environnements :** Établir la différence entre les environnements de développement, de test et de production.
- **Séparation des projets :** Pour les projets qui requièrent la confidentialité ou qui sont indépendants des projets existants.
- **Exigences régionales :** En cas d’expansion à de nouvelles régions ou pour respecter des législations spécifiques sur l’hébergement de données et la protection de la vie privée.

Pour ajouter un site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Sur la page Sites, cliquez sur Nouveau site.
3. Remplissez les champs de la boîte de dialogue Nouveau site :
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/tcm_sites_new.png)
    
    1. **Nom du site :** Un nom pour le site Tableau Cloud. Le nom du site peut être celui de votre entreprise ou d’une équipe spécifique, comme Ventes ou Marketing. Un nom descriptif permet aux utilisateurs de comprendre rapidement l’objectif du site.
        
        - Doit être unique dans Tableau Cloud Manager (TCM) et dans le pod Tableau Cloud hébergeant le locataire.
        - Ne peut contenir que des lettres, des chiffres et des caractères Unicode `!@$%*.?-_,'()&/:#`.
        - Ne doit pas dépasser 80 caractères.
    2. **URI du site :** L’identifiant de ressource uniforme (URI) que les utilisateurs saisissent pour se connecter au site.
        
        - Doit être unique parmi l’ensemble des pods Tableau Cloud.
        - Ne peut contenir que des lettres (`A-Z`, `a-z`), des chiffres (`0-9`), des traits d’union (`-`) ou des traits de soulignement (`_`).
        - Doit commencer et se terminer par une lettre ou un chiffre.
    3. **Emplacement du site :** Région ou espace où le site Tableau Cloud est hébergé. Nous vous conseiller de choisir l’emplacement le plus proche de votre base d’utilisateurs.
    4. **Administrateur de site initial :** Adresse de courriel de l’administrateur de site initial. Pour accéder aux analyses et aux paramètres du site, ajoutez-vous en tant qu’administrateur de site initial. D’autres administrateurs de site pourront être ajoutés ultérieurement.
4. Vérifiez les valeurs et cliquez sur Créer.

L’administrateur de site initial reçoit un courriel contenant les étapes à suivre pour se connecter au site. Pour plus d’informations, consultez [Se connecter à Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_signin.htm).

### Modifier l’authentification du site

Seuls les administrateurs de site peuvent configurer l’authentification du site. Cette opération se fait directement au niveau du site. Si vous êtes un administrateur de nuage, vous devez également posséder des droits d’administrateur de site pour modifier les paramètres d’authentification. Pour plus d’informations, consultez [Configurer l’authentification pour les sites Tableau Cloud](https://help.tableau.com/current/online/fr-ca/cloud_manager_auth.htm#configure-site-auth).

### Impossible d’ajouter un nouveau site

Lorsque vous ajoutez un site à votre locataire, l’erreur suivante s’affiche :

_« Le site n’a pas pu être créé faute de capacité disponible. Modifiez les limites de site par défaut ou personnalisez les limites du nuage, puis réessayez. »_

Ce problème peut se produire lorsque la capacité minimale disponible n’est pas suffisante pour créer le nouveau site. Chaque site sur le locataire nécessite une allocation minimale de capacité pour fonctionner. Pour résoudre ce problème, consultez le tableau des limites minimales de capacité (définies par Tableau) et libérez davantage de capacité pour le nouveau site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Type de capacité</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite de capacité minimale</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des extraits</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API d’extrait</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des abonnements</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publication&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des flux</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de services de données&nbsp;VizQL</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations (si le modèle de licence est basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Synthèses Pulse (si le modèle de licence est basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Pour augmenter la capacité disponible, envisagez de déplacer la capacité d’autres sites pour accroître davantage la capacité non allouée.

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/fr/ca) en tant qu’administrateur nuagique.
2. Dans le volet de navigation de gauche, accédez à la page Capacités.
3. Dans la page Capacités, cliquez sur le bouton Personnaliser les limites de site.
4. Identifiez quels sites et quels types de capacité ont de la capacité que vous pouvez libérer.
5. Entrez une valeur ou sélectionnez le bouton fléché vers le bas à côté du type de capacité pour réduire la limite de capacité.
6. Lorsque vous avez terminé, cliquez sur Enregistrer.

Une fois que vous avez libéré de la capacité en personnalisant ses limites, procédez à nouveau à l’ajout du nouveau site. Pour plus d’informations sur l’ajout des sites, consultez [Ajouter, renommer, supprimer ou activer des sites](#).

## Renommer des sites

Vous pouvez renommer des sites pour refléter des changements organisationnels. Renommer un site met à jour l’identificateur de ressources uniformes (URI) du site, qui invalide les références de site existantes.

**Important :** La modification d’un nom de site est un processus perturbateur qui affecte l’accès à tout le contenu du site. Après la modification, demandez aux administrateurs de site et aux utilisateurs de mettre à jour leurs favoris, leurs vues intégrées et leurs applications externes avec le nouvel URI du site.

Commencez par renommer un site de test pour comprendre l’impact de cette opération. Effectuer un test vous permet de vérifier le bon fonctionnement de vos liens et de vos applications, et vous donne le temps de préparer les utilisateurs avant de renommer des sites de production.

Pour renommer un site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Dans la page Sites, sélectionnez le site que vous souhaitez renommer.
3. Cliquez sur le menu Actions ou sur l’icône des points de suspension (**…**) et sélectionnez Renommer.
4. Remplissez les champs de la boîte de dialogue Renommer le site :
    
    1. **Nouveau nom du site :** le nouveau nom du site Tableau Cloud.
        
        - Doit être unique dans Tableau Cloud Manager (TCM) et dans le pod Tableau Cloud hébergeant le locataire.
        - Ne peut contenir que des lettres, des chiffres et des caractères Unicode `!@$%*.?-_,'()&/:#`.
        - Ne doit pas dépasser 80 caractères.
    2. **Nouvel URI du site :** le nouvel URI que les utilisateurs saisissent pour se connecter au site. Cet URI est automatiquement mis à jour afin de correspondre au nouveau nom du site, mais vous pouvez entrer une valeur personnalisée.
        
        - Doit être unique parmi l’ensemble des pods Tableau Cloud.
        - Ne peut contenir que des lettres (`A-Z`, `a-z`), des chiffres (`0-9`), des traits d’union (`-`) ou des traits de soulignement (`_`).
        - Doit commencer et se terminer par une lettre ou un chiffre.
5. Vérifiez les valeurs et cliquez sur renommer.

## Supprimer des sites

La suppression d’un site le désactive immédiatement et programme sa suppression au bout de 30 jours. Pendant cette période, le site est inaccessible aux utilisateurs, mais vous pouvez le réactiver à tout moment avant la fin des 30 jours. Avant toute suppression, assurez-vous que les administrateurs de site ont informé les propriétaires de contenu de sauvegarder tous les classeurs et sources de données nécessaires. La suppression du site est irréversible après le délai de 30 jours et tout le contenu publié sera définitivement supprimé.

**Remarque :** Si vous supprimez accidentellement un site, attendez 24 heures après l’opération avant d’essayer de réactiver le site.

Pour supprimer un site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Accédez à la page Sites et cochez la case à côté du site que vous voulez supprimer.
3. Cliquez sur le menu Actions ou sur l’icône de points de suspension (**...**) et sélectionnez Supprimer.
4. Dans la boîte de dialogue de confirmation, cliquez sur Supprimer. Une notification apparaît indiquant que la suppression du site est programmée.

Lorsque la suppression d’un site est programmée, le site affiche le statut « Suppression en attente » et disparaît de la page Sites de Cloud Manager au moment la suppression. Pour connaître le nombre de jours restants avant la suppression, survolez l’icône d’information dans la colonne Statut.

![](/tableau/current/fr-ca/online/fr-ca/Img/tcm_sites_delete_info.png)

## Activer les sites

Les administrateurs de nuage peuvent activer un site dont la suppression est programmée dans un délai de 30 jours afin d’empêcher une suppression définitive et s’assurer que le site continuera d’être accessible.

Pour activer un site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Accédez à la page Sites et cochez la case à côté du site que vous voulez activer.
3. Cliquez sur le menu Actions ou sur l’icône de points de suspension (**...**) et sélectionnez Activer.
4. Dans la boîte de dialogue de confirmation, cliquez sur Activer.

Une fois activé, le site affiche un statut « Actif » et est à nouveau accessible aux utilisateurs. L’activation du site conserve l’ensemble des classeurs et sources de données existants sans aucune modification.

### Activation des utilisateurs et rôles sur le site

Lors de l’activation d’un site, les rôles que détenaient les utilisateurs avant que ce site ne soit programmé pour suppression sont rétablis. S’il n’y a pas suffisamment de licences disponibles, par exemple si d’autres sites utilisent des licences alors qu’elles sont en cours de suspension, les utilisateurs seront ajoutés jusqu’à l’épuisement du nombre de licences disponibles. Les utilisateurs restants seront des utilisateurs sans licence sur le site.

Pour accorder une licence aux utilisateurs concernés, ajustez les limites de rôle sur les sites. Pour plus d’informations, consultez [Gérer les limites de rôle sur le site](https://help.tableau.com/current/online/fr-ca/cloud_manager_site_role_limit.htm).