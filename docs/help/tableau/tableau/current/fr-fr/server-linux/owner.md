---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08c3a99af9a6447f90a9eff2821f81bb528c88a586e3d03cdbe1c7934fe73008
title: Gérer la propriété du contenu
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8cc647bd02d15518bec742dd6fcb31c018635cae48b95d59a0e2ae5c39a9e20
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[Passer au contenu principal](#main-content)

# Gérer la propriété du contenu

Lorsque vous publiez une source de données, un classeur ou un flux sur Tableau Server ou que vous créez un projet, vous en devenez le _propriétaire_. Un propriétaire de contenu, un responsable de projet doté d’un rôle sur le site approprié ou un administrateur peut modifier la propriété d’une ressource de contenu. Une fois que la propriété a été réaffectée, le propriétaire d’origine n’a plus de lien particulier avec l’élément en question et ses droits d’accès dépendent de ses autorisations pour le projet ou cet élément spécifique.

## Qui peut modifier la propriété ou devenir propriétaire, par type de contenu

Votre capacité à devenir propriétaire ou à modifier la propriété dépend de vos autorisations et de votre relation à la ressource de contenu, comme indiqué dans le tableau ci-dessous.

**Remarque :** l’accès complet de responsable du projet est uniquement disponible avec certains rôles sur le site. Pour plus d’informations, voir [Administration au niveau des projets](https://help.tableau.com/current/server-linux/fr-fr/projects.htm#project-admin).

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>Type de ressource de contenu</b></td><td><b>Qui peut modifier la propriété</b></td><td><b>Qui peut devenir propriétaire</b></td></tr><tr><td><p><strong>Projets de niveau supérieur</strong></p></td><td><ul><li>Administrateur de serveur<sup>1</sup></li><li>Administrateur de site</li></ul></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (peut publier)</li></ul></td></tr><tr><td><p><strong>Projets enfants (imbriqués)</strong></p></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li>Propriétaire du projet</li></ul></td><td><p>Tout administrateur ou propriétaire, <i>à l’exclusion de </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> et <span class="mc-variable Variables.siterole-basic variable">Viewer (Observateur)</span>.</p></td></tr><tr><td><strong>Classeurs et sources de données</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li>Propriétaire d’un classeur ou d’une source de données</li><li>Responsable ou propriétaire du projet contenant l’élément</li></ul></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (peut publier)</li></ul></td></tr><tr><td><strong>Métriques</strong> (L’ancienne fonctionnalité Métriques a été supprimée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/metrics_create.htm">Créer et dépanner des métriques (supprimé)</a>.)</td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li>Propriétaire de la métrique</li><li>Responsable ou propriétaire du projet contenant l’élément</li></ul></td><td><p>Tout administrateur ou utilisateur de site, <i>à l’exclusion de </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> et <span class="mc-variable Variables.siterole-basic variable">Viewer (Observateur)</span>.</p></td></tr><tr><td><strong>Flux</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li>Propriétaire de flux (2025.2 et versions ultérieures)</li></ul></td><td><ul><li><p>Administrateur de serveur</p></li><li><p>Administrateur de site</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>Remarque</b>&nbsp;: dans la version 2025.1 et les versions antérieures, les administrateurs de serveur et de site ne peuvent modifier le propriétaire que sur eux-mêmes.</p></td></tr><tr><td><strong>Rôles des données</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li>Propriétaire du type de données</li><li>Responsable ou propriétaire du projet contenant l’élément</li></ul></td><td><p>Tout administrateur ou utilisateur du site, à l’exclusion de <span class="mc-variable Variables.sku-explorer variable">Explorer</span> et <span class="mc-variable Variables.siterole-basic variable">Viewer (Observateur)</span>.</p></td></tr><tr><td><strong>Collections</strong></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li>Propriétaire de la collection</li></ul></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer (Observateur)</span></li></ul></td></tr><tr><td><strong>Connexions virtuelles</strong><sup>2</sup></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li>Propriétaire de la connexion virtuelle</li></ul></td><td><ul><li>Administrateur de serveur</li><li>Administrateur de site</li><li>Creator</li></ul></td></tr></tbody></table>

1 Le rôle sur le site Administrateur de serveur s’applique uniquement à Tableau Server, et non à Tableau Cloud.

2 Les connexions virtuelles nécessitent Data Management. Voir [À propos de Data Management](https://help.tableau.com/current/server-linux/fr-fr/dm_overview.htm) pour plus de détails. Notez que pour modifier une connexion virtuelle, vous devez disposer des informations d’identification pour la base de données.

## Considérations sur la modification de la propriété du contenu

- Avant de supprimer un utilisateur de Tableau Server, assurez-vous qu’il ne possède pas de ressource de contenu.
    - Si l’utilisateur possède un contenu, vous devez d’abord réaffecter la propriété de ces ressources avant de pouvoir supprimer l’utilisateur. Sinon, son rôle sur le site est défini sur Sans licence, mais il n’est pas supprimé et seul un administrateur peut effectuer certaines actions sur ce contenu. Réaffectez la propriété des classeurs ou des sources de données avec des informations d’identification intégrées avant de définir le rôle sur le site de l’utilisateur sur Sans licence ou de supprimer l’utilisateur.
    - Si vous modifiez la propriété d’un classeur, d’une source de données ou d'un flux incluant des informations d’identification intégrées pour vous connecter aux données sous-jacentes, ces informations seront supprimées et vous devrez vous réauthentifier.
    
    **Remarque :** cela ne s’applique pas aux informations d’identification intégrées qui utilisent un trousseau géré. Dans ces cas, les informations d’identification sont conservées même après le changement de propriété.
    
    Les connexions aux sources de données publiées sont authentifiées à l’aide du propriétaire d'origine du flux et autorisées en fonction de ses autorisations. Le nouveau propriétaire aura besoin des autorisations de lecture/écriture nécessaires sur cette source de données. Sinon, le flux échouera lors de la tentative de connexion ou d’écriture sur la source de données.
    
    - Il peut également être nécessaire de transférer la propriété des sources de données d’entrée ou de sortie d’un flux au nouveau propriétaire ou de mettre à jour ses autorisations pour la source de données.
    - Vous pouvez mettre à jour les données d’identification intégrées en modifiant les informations de connexion sur Tableau Server. Pour plus d’informations, consultez [Modifier les connexions](https://help.tableau.com/current/server-linux/fr-fr/connections_modify.htm). Pour les flux, vous pouvez ouvrir et modifier le flux dans la création Web Tableau Prep et republier le flux avec les nouvelles informations d’identification.
- Vous ne pouvez transférer la propriété que pour des flux publiés. Vous ne pouvez pas modifier la propriété de brouillons de flux.
- Si vous ne verrouillez pas les autorisations pour les projets, assurez-vous que les utilisateurs auxquels vous conférez la propriété du contenu connaissent vos recommandations en matière d’autorisations, ou que vous êtes responsable des autorisations en cas de changement de propriété. Dans les projets non verrouillés, par défaut, les propriétaires de contenu peuvent définir les autorisations pour ce contenu. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-fr/permissions.htm#LockProject).
- Bien qu’il soit possible de changer le propriétaire d’une métrique en un utilisateur doté d’un rôle sur le site Viewer ou Explorer, cette pratique n’est pas recommandée, car elle entraîne la suspension de l’actualisation de la métrique. Un rôle sur le site Creator ou Explorer (peut publier) est requis pour actualiser, remplacer ou supprimer une métrique.

## Modifier le propriétaire d’une ressource de contenu

1. Connectez-vous à l’environnement Web de Tableau Server et dans le menu de navigation, sélectionnez Explorer.
2. Accédez au contenu que vous souhaitez attribuer à quelqu’un d’autre.
    - Si vous souhaitez réaffecter plusieurs exemplaires du même type de contenu, par exemple plusieurs classeurs, sélectionnez le type de contenu dans le menu déroulant.
    - Si vous souhaitez réaffecter plusieurs éléments au sein du même projet, accédez au projet.
        
        Si vous n’êtes pas sûr de savoir où trouver un projet enfant, affichez les filtres et sélectionnez Afficher tous les projets.
    - Si vous souhaitez réaffecter plusieurs éléments de contenu appartenant au même propriétaire, trouvez l’utilisateur dans la page Utilisateurs.
3. Sélectionnez les éléments à réaffecter, puis sélectionnez Actions > **Modifier le propriétaire**.
    
    Les autres commandes de menu que vous voyez dépendront du type de contenu.
    
    ![](/tableau/current/fr-fr/server-linux/fr-fr/Img/owner_wkbks_change.png)
4. Saisissez le nom d’un utilisateur ou sélectionnez-en un dans la liste.
    
    ![Formulaire de modification du propriétaire des classeurs et flux sélectionnés.](/tableau/current/fr-fr/server-linux/fr-fr/Img/owner_change_256.png)
5. Sélectionnez **Modifier le propriétaire**.