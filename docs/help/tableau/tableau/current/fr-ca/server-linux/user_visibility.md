---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80974be41da8060cad01404a9ef090063edee1290b830213bbe663b393c298d8
title: Gérer la visibilité des utilisateurs
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/user_visibility.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/user_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92baa02f528d55574cfa94bafd4bac78e964f6ea5eed3191e2076642f912bca7
description: Hide user and group names for users with Viewer and Explorer site roles on Tableau Cloud and Tableau Server.
---
[Passer au contenu principal](#main-content)

# Gérer la visibilité des utilisateurs du site

Par défaut, tous les utilisateurs du site peuvent voir les alias, la propriété du projet et les commentaires des autres utilisateurs lorsque les autorisations le permettent. Le paramètre Visibilité des utilisateurs permet aux administrateurs de déterminer si les utilisateurs dotés des rôles sur le site Viewer et Explorer voient les autres utilisateurs et groupes sur le site, une option qui peut être utile pour les sites utilisés par de multiples clients. Pour en savoir plus sur les rôles sur le site, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm).

## Limiter la visibilité des utilisateurs

Définir l’option Visibilité des utilisateurs sur **Limité** a une incidence sur certains outils de collaboration et masque les informations utilisateur dans Tableau Cloud et Tableau Server. La visibilité limitée des utilisateurs désactive la fonctionnalité pour les utilisateurs dotés du rôles Viewer et Explorer (à l’exception du rôle Administrateur de site - Explorer) ou supprime les informations utilisateur d’autres zones. Notez que les utilisateurs dotés du rôle Creator et les administrateurs continuent à voir les informations utilisateur lorsque la visibilité des utilisateurs est définie sur Limité.

Pour limiter la visibilité des utilisateurs pour les utilisateurs dotés des rôles Explorer et Viewer (à l’exception du rôle Administrateur de site - Explorer) :

- Accédez à la page Paramètres du site
- Sélectionnez Limité dans le paramètre Visibilité des utilisateurs

Vous trouverez ci-après la liste des zones du site affectées lorsque la visibilité des utilisateurs est définie sur Limité. Sauf mention que la fonctionnalité est désactivée pour tous les utilisateurs, seuls les utilisateurs non-administrateurs dotés des rôles Explorer et Viewer sont concernés.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Zone</td><td style="font-weight: bold;">Incidence</td></tr><tr><td>Recherche</td><td>Les informations des utilisateurs ne s’affichent pas</td></tr><tr><td>Propriétaires de contenu</td><td>Informations utilisateur non affichées (les utilisateurs dotés du rôle Explorer ou Viewer ne peuvent pas se voir eux-mêmes, mais peuvent voir leur contenu dans Mon contenu)</td></tr><tr><td>Photos du profil</td><td>Les informations des utilisateurs ne s’affichent pas</td></tr><tr><td>Abonnements</td><td><p>Les informations des utilisateurs ne s’affichent pas</p><p>&nbsp;</p></td></tr><tr><td>Recommandations</td><td>Utilisateurs similaires non affichés (tous les utilisateurs)</td></tr><tr><td>Ajouter/modifier des balises</td><td>Les utilisateurs dotés du rôle Explorer ou Viewer peuvent voir les balises mais ne peuvent pas les supprimer ni les modifier</td></tr><tr><td>«&nbsp;Qui a consulté cette vue? »</td><td>Désactivé</td></tr><tr><td>Analyses d’utilisation de la fonctionnalité « Parlez aux données&nbsp;»</td><td>Désactivé</td></tr><tr><td>Boîte de dialogue Autorisations</td><td>Désactivé</td></tr><tr><td>Partage nommé</td><td>Désactivé (tous les utilisateurs)</td></tr><tr><td>Alertes</td><td><p>Désactivé (tous les utilisateurs)</p><p>Les alertes existantes sont suspendues</p></td></tr><tr><td>Commentaires</td><td>Désactivé (tous les utilisateurs)</td></tr><tr><td>Vues publiques personnalisées</td><td><p>Désactivé (tous les utilisateurs)</p><p>Les vues publiques personnalisées existantes apparaissent comme privées</p></td></tr><tr><td>Demande d’accès</td><td>Désactivé (tous les utilisateurs)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><p>Publication des classeurs désactivée dans Desktop</p><p>Les informations de l’utilisateur ne s’affichent pas sur les filtres utilisateur</p></td></tr><tr><td>Tableau&nbsp;Pulse</td><td>Le bouton permettant de voir et de gérer les abonnés n'apparaît pas sur les métriques</td></tr><tr><td>Tableau Catalog (avec <span class="mc-variable Variables.DM_sku variable">Gestion des données</span>)</td><td><p>Les informations des utilisateurs ne s’affichent pas</p></td></tr></tbody></table>

Lorsque la visibilité des utilisateurs est limitée, les appels de l’API REST et de l’API Metadata de Tableau Server se comportent comme décrit dans le tableau ci-dessus. Il reste possible d’effectuer des appels d’API qui référencent un identifiant utilisateur connu.

Les utilisateurs d’un site peuvent interagir avec les vues et les modifier, par exemple appliquer des filtres. Si cet utilisateur partage sa vue modifiée avec d’autres, ou si l’utilisateur crée un contenu à partir de cette vue modifiée (par exemple une métrique ou une vue privée personnalisée), alors le nom de cet utilisateur apparaît dans l’URL. Assurez-vous que l’URL de cette vue modifiée n’est distribuée qu’aux utilisateurs autorisés à voir le nom de cette personne.

**Remarque :** si un utilisateur est membre de plusieurs sites, la saisie d’une adresse de courriel dans la page de connexion de Tableau Cloud renvoie les noms de tous les sites dont l’utilisateur est membre.

### Meilleures pratiques pour limiter la visibilité des utilisateurs

Les administrateurs peuvent également vérifier que les informations sur les utilisateurs et les groupes ne sont pas visibles des manières suivantes :

- Configurez les autorisations de manière à fournir un contenu uniquement aux parties concernées. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm).
    - La visibilité limitée des utilisateurs masque les informations utilisateur de la recherche, mais peut renvoyer le contenu que l’utilisateur a publié, y compris en cas de recherche par nom du propriétaire, si la personne effectuant la recherche est autorisée à consulter ce contenu.
    - Si un utilisateur publie un classeur avec un titre en double dans le même projet, un avertissement indiquant qu’il existe déjà un classeur avec ce titre peut s’afficher.
- Appliquez la sécurité au niveau des lignes si nécessaire.
- Vérifiez que les métadonnées des tableaux de bord ne contiennent pas d’informations utilisateur.
- Vérifiez que les calculs accessibles aux utilisateurs ne contiennent pas de métadonnées utilisateur (par exemple, des filtres utilisateur).

## Restaurer la visibilité complète des utilisateurs

Lorsque les administrateurs rétablissent la visibilité des utilisateurs en mode complet, les fonctions désactivées pour tous les utilisateurs par la visibilité limitée des utilisateurs (comme les commentaires et les alertes) restent désactivées. Les administrateurs peuvent réactiver ces fonctions par le biais de la page des paramètres du site.

Les paramètres de fonctions précédents ne sont pas conservés lorsque la Visibilité des utilisateurs est définie sur Complet, et les fonctions concernées ne sont pas automatiquement activées.