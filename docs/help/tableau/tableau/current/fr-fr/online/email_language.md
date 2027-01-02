---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 627cf1a0c30a8e91c191dc148d387dba1fed5eee6eb052c78971216f8fc6e84f
title: Définition de la langue des e-mails d’invitation
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/email_language.md
canonical_url: https://help.tableau.com/current/online/fr-fr/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fae373f9af2b6ad63000d911b60ed49440c039093017d0ff9d53de9987ce7e4b
description: Set the default language for invitation emails.
---
[Passer au contenu principal](#main-content)

# Définition de la langue des e-mails d’invitation

Vous pouvez définir la langue par défaut des e-mails d’invitation au site, également appelés notifications de bienvenue, envoyés aux nouveaux utilisateurs lorsque vous les ajoutez à votre site Tableau Cloud ou à votre locataire Tableau Cloud Manager (TCM).Définissez une langue unique pour les notifications d’invitation par e-mail ou définissez une langue par utilisateur via l’API REST de Tableau ou l’API REST TCM.

## Méthode 1 : Configurer la langue par défaut au niveau du site (Tableau Cloud uniquement)

Le paramètre Langue des e-mails au niveau du site attribue une langue prévisible à chaque notification par e-mail d’invitation à un site.Les notifications par e-mail de nouvelle invitation utilisent la langue par défaut pour tout utilisateur dont la langue individuelle n’est pas configurée (tous les nouveaux utilisateurs).Si aucune langue par défaut n’est définie, l’e-mail de notification d’invitation de l’utilisateur est envoyé en anglais (États-Unis).

1. Connectez-vous à [Tableau Cloud](https://online.tableau.com/) en tant qu’administrateur de site.
2. Dans le volet de navigation de gauche, accédez à Paramètres et faites défiler jusqu’à Langue de l’e-mail.
3. Dans le menu déroulant Langue, sélectionnez la langue que vous souhaitez utiliser pour les notifications par e-mail d’invitation au site.
4. Cliquez sur Enregistrer.

## Méthode 2 : Configurer la langue pour l’utilisateur

Cette méthode par utilisateur vous permet de configurer la langue pour des utilisateurs individuels, tels que les membres d’une équipe régionale.Si aucune langue n’est définie pour l’utilisateur, la notification par e-mail d’invitation de l’utilisateur est envoyée en anglais (États-Unis).

### Tableau Cloud

En tant qu’administrateur de site, vous pouvez utiliser l’API REST de Tableau pour définir la langue d’un utilisateur spécifique.Une langue configurée de cette manière prime sur le paramètre Langue de l’e-mail au niveau du site pour la notification par e-mail d’invitation de cet utilisateur.

Pour plus d’informations, consultez les méthodes [Ajouter un utilisateur au site](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) et [Mettre à jour l’utilisateur](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_users_and_groups.htm#update_user).

### Tableau Cloud Manager (TCM)

En tant qu’administrateur cloud, vous pouvez utiliser l’API REST TCM pour définir la langue d’un utilisateur spécifique sur le locataire et le site.La configuration de la langue de l’utilisateur TCM (administrateur cloud) détermine la langue de la notification d’invitation par e-mail au niveau du locataire.La définition de la langue d’un utilisateur de site définit également la langue de la notification par e-mail d’invitation au niveau du site et remplace le paramètre par défaut Langue des e-mails éventuellement défini au niveau du site.

Pour plus d’informations, consultez les méthodes [Ajouter un utilisateur locataire](https://help.tableau.com/current/api/cloud-manager/fr-fr/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) et [Mettre à jour l’utilisateur locataire](https://aide.tableau.com/actual/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/opération/modifyUserWithMultiRole).