---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36e993e34994b69621ae04333a68d2f8824d93b44a3817a9581d3e6df0a1e505
title: Définir la langue des courriels d’invitation
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/email_language.md
canonical_url: https://help.tableau.com/current/online/fr-ca/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3891f9dc5a7a5ce50342ae0dfff7e739da3656164a50ea74c209693d986d991e
description: Set the default language for invitation emails.
---
[Passer au contenu principal](#main-content)

# Définir la langue des courriels d’invitation

Vous pouvez définir la langue par défaut des courriels d’invitation au site, également appelés notifications de bienvenue, qui sont envoyés aux nouveaux utilisateurs lorsque vous les ajoutez à votre site Tableau Cloud ou à votre locataire Tableau Cloud Manager (TCM). Définissez une seule langue pour les notifications de courriel d’invitation ou définissez une langue par utilisateur via l’API REST de Tableau ou l’API REST de TCM.

## Méthode 1 : configurer la langue par défaut au niveau du site (Tableau Cloud uniquement)

Le paramètre Langue des courriels au niveau du site attribue une langue prédéfinie à chaque notification de courriel d’invitation à un site. Les nouvelles notifications de courriel d’invitation utilisent la langue par défaut pour tous les utilisateurs qui n’ont pas configuré de langue individuelle (tous les nouveaux utilisateurs). Si aucune langue par défaut n’est définie, la notification de courriel d’invitation est envoyée en anglais (É.-U.).

1. Connectez-vous à [Tableau Cloud](https://online.tableau.com/) en tant qu’administrateur de site.
2. Dans le volet de navigation de gauche, accédez à Paramètres et faites défiler jusqu’à Langue des courriels.
3. Dans le menu déroulant Langue, sélectionnez la langue que vous souhaitez utiliser pour les notifications de courriel d’invitation au site.
4. Cliquez sur Enregistrer).

## Méthode 2 : configurer la langue de l’utilisateur

Cette méthode vous permet de configurer la langue par utilisateur, par exemple pour les membres d’une équipe régionale. Si aucune langue n’est définie pour un utilisateur, la notification de courriel d’invitation lui est envoyée en anglais (É.-U.).

### Tableau Cloud

En tant qu’administrateur de site, vous pouvez utiliser l’API REST de Tableau pour définir la langue d’un utilisateur en particulier. Une langue configurée de cette manière remplace le paramètre Langue des courriels au niveau du site pour les notifications de courriel d’invitation de cet utilisateur.

Pour plus d’informations, consultez les méthodes [Ajouter des utilisateurs au site](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) et[Metrte à jour les utilisateurs](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_users_and_groups.htm#update_user).

### Tableau Cloud Manager (TCM)

En tant qu’administrateur de nuage, vous pouvez utiliser l’API REST de TCM pour définir la langue d’un utilisateur en particulier sur le locataire et le site. La définition de la langue pour l’utilisateur TCM (administrateur de nuage) spécifie la langue utilisée pour les notifications de courriel d’invitation au niveau du locataire. La définition de la langue pour un utilisateur de site spécifie également la langue des notifications de courriel d’invitation au niveau du site et remplace le paramètre Langue des courriels au niveau du site s’il est déjà défini.

Pour plus d’informations, consultez les méthodes [Ajouter un utilisateur au locataire](https://help.tableau.com/current/api/cloud-manager/fr-ca/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) et [Mettre à jour un utilisateur du locataire](https://help.tableau.com/current/api/cloud-manager/fr-ca/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole).