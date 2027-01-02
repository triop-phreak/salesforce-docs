---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ae3fe2650d6860fe89298d1e51a13828b07ceb00b7911e5a866257d3ad7e06e
title: Permettre aux utilisateurs d’enregistrer l’historique des révisions
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/revision_history_maintain.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/revision_history_maintain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2913de94d82500eec37f05060164bbbc2d8c62b589f3adbb4a4d72c2d53f340
description: Allow users to save revision history and configure the number of revisions.
---
[Passer au contenu principal](#main-content)

# Permettre aux utilisateurs d’enregistrer l’historique des révisions

L’historique des révisions permet à vos utilisateurs de voir comment les classeurs et les sources de données (ressources de contenu) ont été modifiés au fil du temps. Chaque fois qu’un utilisateur enregistre (publie) une ressource de contenu, Tableau Server crée une nouvelle version qui devient la version actuelle. La version précédente devient alors la révision la plus récente dans la liste d’historique des révisions. L’historique des révisions permet aux utilisateurs d’expérimenter en toute confiance avec leur contenu, avec l’assurance que les versions plus anciennes sont disponibles.

## Remarques

- Cette information s’applique à Tableau Server et s’adresse aux administrateurs du serveur qui souhaitent autoriser les publicateurs à utiliser des révisions.
- Dans Tableau Cloud, l’historique des révisions des classeurs et de sources de données est activé sur tous les sites. Les utilisateurs peuvent enregistrer jusqu’à 10 révisions.
- Pour des informations sur l’utilisation des révisions de contenu elles-mêmes, y compris les problèmes potentiels, consultez [Utiliser des révisions de contenu](https://help.tableau.com/current/pro/desktop/fr-ca/qs_revision_history.htm "Ouvre une rubrique associée dans un nouvel onglet de navigateur.") dans la section Utilisateur/Analyste de l’aide de Tableau.

## Autorisations dont les utilisateurs ont besoin pour travailler avec l’historique des révisions

Pour accéder à l’historique des révisions, un utilisateur doit avoir le rôle sur le site Creator ou Explorer (peut publier), ainsi que les autorisations suivantes, selon le type de contenu :

- Projet : Afficher et Enregistrer
- Classeurs dans le projet : Afficher, Enregistrer et Télécharger le classeur/Enregistrer sous
- Flux dans le projet : Afficher, Enregistrer et Télécharger le flux/Publier en tant que
- Sources de données dans le projet : Afficher, Enregistrer et Télécharger la source de données

Pour les connexions virtuelles dans le projet, vous devez disposer d’un rôle sur le site Creator et des autorisations Afficher et Remplacer. (Les connexions virtuelles nécessitent la gestion des données. Pour en savoir plus, consultez [À propos de Gestion des données](https://help.tableau.com/current/server-linux/fr-ca/dm_overview.htm).)

## Activer l’historique des révisions et définir le nombre de révisions autorisé

L’historique des révisions est défini au niveau du site et est activé par défaut avec une limite de 25 révisions pour chaque ressource de contenu.

1. Connectez-vous à un site en tant qu’administrateur de serveur, puis sélectionnez Paramètres.
2. Sous Historique des révisions, sélectionnez Enregistrer un historique des révisions, et entrez le nombre maximum de révisions que vous souhaitez autoriser pour chaque ressource de contenu.
3. Cliquez sur Enregistrer.

Lorsque vous réduisez le nombre de révisions, les révisions les plus récentes sont enregistrées. Par exemple, si vous définissez une limite de 15, les 15 versions les plus récentes du classeur ou de la source de données sont conservées.

**Remarque :** La liste d’historique des révisions d’une ressource de contenu peut ne pas afficher les modifications apportées à la limite tant qu’un processus de nettoyage d’arrière-plan ne s’est pas exécuté sur le serveur.

## Supprimer toutes les révisions

Les administrateurs de serveur peuvent supprimer d’un site toutes les révisions précédentes des sources de données et classeurs publiés. La version la plus récente de chaque classeur et de chaque source de données publiée est toujours conservée.

1. Connectez-vous à un site en tant qu’administrateur de serveur, puis sélectionnez Paramètres.
2. Sous Historique des révisions, cliquez sur Supprimer l’historique des révisions.
3. Cliquez sur Enregistrer.

## Sécurité pour l’aperçu et la restauration des classeurs

Lorsque l’utilisateur sélectionne Restaurer ou Aperçu pour les révisions du classeur, les mots de passe des utilisateurs sont échangés entre le navigateur de l’utilisateur et le serveur. Tableau Server chiffre ces mots de passe à l’aide du chiffrement de clé publique/privée. Pour vous assurer que ces clés publiques sont fournies par Tableau Server, vous devez configurer le serveur de manière à ce qu’il utilise SSL (HTTPS). Pour plus d’informations, consultez [SSL (Secure Sockets Layer)](https://help.tableau.com/current/server-linux/fr-ca/ssl.htm) .

## Voir également

[Problèmes potentiels liés à l’historique des révisions](https://help.tableau.com/current/pro/desktop/fr-ca/qs_revision_history.htm#more-notes) dans la section Utilisateur/Analyste de l’aide de Tableau.