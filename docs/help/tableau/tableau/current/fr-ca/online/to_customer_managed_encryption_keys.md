---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0800a74f3213a88b96aeda6b74d0b3fc5b5af4577d6125e9288d89e4dc6f2059
title: Clés de chiffrement gérées par le client
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_customer_managed_encryption_keys.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_customer_managed_encryption_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5d4c0bcf12aeb214d8120a857084ff882872d9f23ca67b1a9a76f2d0a0e87d4
description: Encrypt site data extracts with customer-managed encryption keys.
products:
  - Tableau Cloud
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Clés de chiffrement gérées par le client

Les clés de chiffrement gérées par le client vous offrent un niveau de sécurité supplémentaire en vous permettant de chiffrer les extraits de données de votre site avec une clé spécifique au site gérée par le client. L’instance du système de gestion de clés (KMS) de Salesforce stocke la clé de chiffrement propre au site par défaut pour toute personne qui active le chiffrement sur un site.

Pour utiliser un système de gestion de clés externe plutôt que celui de Salesforce, consultez [Utiliser un KMS externe pour les clés de chiffrement d’extraits](https://help.tableau.com/current/online/fr-ca/to_external_kms_extracts.htm).

## Processus de chiffrement

Le processus de chiffrement suit une hiérarchie de clés. D’abord, Tableau Cloud chiffre un extrait. Ensuite,Tableau Cloud KMS vérifie ses caches de clé à la recherche d’une clé de données appropriée. Si une clé est introuvable, une clé est générée par l’API KMS GenerateDataKey, à l’aide de l’autorisation accordée par la stratégie de clé associée à la clé. KMS utilise la CMK pour générer une clé de données et renvoie une copie en clair et une copie chiffrée à Tableau Cloud. Tableau Cloud utilise la copie en clair de la clé de données pour chiffrer les données et stocke la copie chiffrée de la clé ainsi que les données chiffrées.

## Activer le chiffrement

Après avoir activé le chiffrement, Tableau Cloud crée une tâche pour que chaque extrait de votre site soit chiffré. Ces tâches sont les moins prioritaires. Toute tâche d’extraction précédemment définie s’exécute avant la tâche d’extraction chiffrée. Lorsqu’il y a des ressources supplémentaires, ces tâches exécutent le chiffrement sur tous les extraits sans avoir besoin d’être actualisées.

##### Pour activer le chiffrement, procédez comme suit.

1. Connectez-vous à votre site Tableau Cloud.
2. Dans le volet de navigation de gauche, sélectionnez Paramètres.
3. Sélectionnez l’onglet Sécurité.
4. Dans la section Chiffrement d’extrait, sélectionnez Chiffrer des extraits.
5. Sélectionnez Utiliser le KMS Salesforce.
6. Lisez l’avertissement concernant l’activation du chiffrement, puis sélectionnez **Activer le chiffrement**.

**Remarque :** Une fois le chiffrement activé, vous ne pouvez plus le désactiver. Si, à un moment donné, vous n’avez plus accès à Tableau+, Tableau Enterprise ni à Advanced Management, vos extraits chiffrés continueront de fonctionner, mais vous ne pourrez plus gérer les clés.

## Générer et permuter une clé

Vous pouvez permuter une clé sur la programmation de votre entreprise pour plus de sécurité. La permutation d’une clé crée une clé basée sur la clé d’origine.

**Remarque :** si la fréquence d’actualisation est longue ou si l’extrait n’est pas actualisé, l’extrait est chiffré avec la dernière clé active au lieu de la nouvelle clé.

##### Pour permuter une clé, procédez comme suit.

1. Sélectionnez l’onglet **Sécurité**.
2. Sous **Chiffrement d’extrait**, sélectionnez **Générer une clé**.

## Désactiver le chiffrement

Une fois le chiffrement activé, vous ne pourrez plus le désactiver. Si, à un moment donné, vous n’avez plus accès à Tableau+, Tableau Enterprise ni à Advanced Management, vos extraits chiffrés continueront de fonctionner, mais vous ne pourrez plus gérer les clés.

## Supprimer une clé (extraits de données irrécupérables)

> [!IMPORTANT]
> 
> **Avertissement :** si vous supprimez une clé, il n’y a aucun moyen de retrouver l’accès aux extraits de données.

Ne supprimez la clé qu’en cas de grave incident de sécurité. Vous ne pouvez pas accéder à vos extraits de données une fois la clé supprimée. Tous les extraits de données liés à la clé supprimée deviennent définitivement indisponibles.

##### Pour supprimer une clé, procédez comme suit.

1. Sélectionnez l’onglet **Sécurité**.
2. Sous **Chiffrement** **d’extrait**, dans **Actions**, sélectionnez **Supprimer une clé...**.
3. Dans le champ de texte, entrez **Supprimer la clé**.
    
    > [!IMPORTANT]
    > 
    > **Attention :** vous ne pouvez pas accéder à vos extraits de données après avoir supprimé la clé. Ne supprimez la clé qu’en cas de grave incident de sécurité.
4. Sélectionnez **Supprimer une clé** ou **Annuler**.

## Fichiers journaux d’audit

Vous pouvez télécharger des fichiers journaux d’audit pour examiner les opérations effectuées sur vos clés, notamment la création, la permutation, la suppression, le déchiffrement et le téléchargement des fichiers journaux. Le fichier journal d’audit inclut également l’information suivante.

- Date et heure
- Type d’événement
- Réussite ou échec
- Identité authentifiée du service d’appel
- Utilisateur
- Nom de la clé

## Foire aux questions (FAQ)

Question :

Que se passe-t-il si je ne renouvelle pas ma licence Advanced Management?

Réponse :

Si vous ne renouvelez pas votre licence Advanced Management, la fonctionnalité Clés de chiffrement gérées par le client passe automatiquement à l’état désactivé.

Question :

Qu’advient-il des données de ma clé si je cesse d’être un client Tableau Cloud?

Réponse :

Selon la stratégie de données de Tableau Cloud, les données de votre clé ne pourront être supprimées qu’au bout de 90 jours.

Question :

Que se passe-t-il si je me déplace dans une autre zone géographique Tableau Cloud?

Réponse :

Les données de votre clé se trouvent dans l’instance Salesforce (KMS) qu’on retrouve dans la même zone géographique que votre module Tableau Cloud. Si vous souhaitez vous déplacer dans une autre zone géographique, vous devez désactiver la fonctionnalité et exécuter d’abord vos extraits.