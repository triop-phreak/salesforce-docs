---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28f3c0bade7423fec254464232a7bae85680df7549cb19f58be7886b0be91623
title: Notifier les utilisateurs des exécutions de flux réussies
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/prep_conductor_subscribe_to_flow.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_subscribe_to_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c4e2094641b8b3828b9bf789828aeb0320e8f143b00e781ad4eee5555723cbe
description: Configure email notifications for successful flow runs and subscriptions.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Notifier les utilisateurs des exécutions de flux réussies

_Pris en charge dans Tableau Prep Builder à partir de la version 2021.4.1 et dans Tableau Server et Tableau Cloud à partir de la version 2021.4. Gestion des données est requis pour utiliser cette fonction._

Les propriétaires de flux peuvent s’abonner eux-mêmes, ainsi que des utilisateurs individuels et des groupes à des notifications par courriel pour obtenir des renseignements sur les tâches planifiées en cas d’exécutions de flux réussies. Le courriel comprend des liens vers des données dans l’environnement Tableau, et dans Tableau Server, vous pouvez éventuellement inclure les détails du flux exécuté dans des fichiers Excel et CSV joints.

Les abonnements aux flux sont ajoutés aux tâches planifiées pour les flux. Vous pouvez ajouter des abonnements de flux lorsque vous créez une nouvelle tâche de flux ou à une tâche de flux existante. Des notifications par courriel sont envoyées lorsque la tâche planifiée est terminée avec succès.

## Configurer les paramètres de site pour les abonnements de flux

Par défaut, le paramètre de site Abonnement au flux pour l’envoi et la réception de notifications par courriel est activé.

![Le paramètre du site Abonnements aux flux affiche la case à cocher permettant d’envoyer et de recevoir des notifications par courriel, qui y est sélectionnée.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscribe_site.png)

- L’option Autoriser les utilisateurs à envoyer ou à recevoir des courriels incluant les données de sortie de flux permet au propriétaire du flux de recevoir et d’abonner les utilisateurs et les groupes aux notifications d’exécution de flux réussies. Depuis le courriel de notification, les utilisateurs peuvent accéder à la source de données complète ou afficher les détails du flux depuis Tableau.
- Tableau Server uniquement (non recommandé) : L’option Joindre des fichiers de sortie de flux au format .csv et .xlsx permet au propriétaire du flux de joindre des fichiers aux courriels de notification. Les destinataires des courriels doivent être ajoutés à Tableau Server. Par contre, les fichiers contiennent la source de données et peuvent être exposés en dehors du système Tableau. Cette option est disponible uniquement pour les environnements sur site.

## Publier le flux

Publiez la sortie du flux en tant que fichier, table de base de données ou source de données. Tenez compte des éléments suivants lors de l’enregistrement du flux :

- (Sur site uniquement) Lors de la publication, vous pouvez enregistrer la sortie sous forme de fichier ou de table de base de données et choisir de joindre un type de fichier .csv ou .xlsx au courriel.
- Lors de la publication et de l’enregistrement de la sortie en tant que source de données publiée, la notification par courriel fournit un lien vers le flux dans Tableau. Les fichiers ne peuvent pas être joints au courriel.
- Lorsque vous choisissez d’enregistrer en tant que sortie de fichier, vous devez utiliser un partage réseau et l’emplacement de sortie et d’entrée doit être inclus dans une liste d’autorisations. Pour plus d’informations, consultez [Étape 4 : Liste autorisée des emplacements d’entrée et de sortie](https://help.tableau.com/current/server/fr-ca/prep_conductor_configure_network_shares.htm).
- Les abonnements à des flux sont pris en charge sous Windows et Linux. Les restrictions suivantes s’appliquent aux abonnements aux flux sous Linux :
    
    - Les fichiers de sortie doivent être envoyés à un serveur Windows.
    - Pour les flux qui sortent vers un fichier, utilisez le format UNC pour le chemin : \\\\ serveur\\chemin\\nom\_fichier . N’utilisez pas de lettre de lecteur local.
    - Le chemin monté doit être répertorié comme sûr.
- Lorsque vous joignez des fichiers à un courriel, la limite de fichiers est d’environ 25 Mo pour Tableau Cloud. Lorsque vous utilisez Tableau Server sur site, vous configurez la taille des fichiers joints.

## Ajouter un abonnement à un flux

1. En tant que propriétaire du flux, sélectionnez un flux publié dans Tableau Server ou Tableau Cloud auquel vous souhaitez ajouter des abonnements pour les notifications par courriel.
2. Vous pouvez ajouter des abonnements à une tâche nouvelle ou existante :
    - Si vous ajoutez un abonnement à une nouvelle tâche :
        1. Cliquez sur Tâches planifiées > Nouvelle tâche.
        2. Dans la boîte de dialogue Nouvelle tâche, sélectionnez une programmation pour exécuter le flux dans la liste déroulante Sélectionner une programmation.
        3. Activer Envoyer un courriel une fois que vous avez terminé

- Si vous ajoutez un abonnement à une tâche existante :
    1. Cliquez sur Abonnements > S’abonner.
    2. Dans la boîte de dialogue Ajouter un abonnement aux flux, sélectionnez une programmation dans la liste déroulante Fréquence.

4. Dans le champ Envoyer à, commencez à saisir le nom de l’utilisateur ou du groupe pour remplir le champ. Sélectionnez les utilisateurs et groupes auxquels envoyer une notification.
    
    Les utilisateurs et les groupes doivent être ajoutés à l’environnement Tableau par l’administrateur.
5. (Facultatif) Pour être inclus dans la notification, cochez la case Envoyer à moi.
6. (Facultatif) Dans le champ Objet, personnalisez la ligne d’objet par défaut du courriel pour la notification d’exécution du flux.
7. (Facultatif) Ajoutez des renseignements sur le flux exécuté dans la zone de texte Message du courriel.
8. Cliquez sur Inclure les données de sortie et sélectionnez le type de sortie que vous souhaitez inclure dans le courriel.

- Dans Tableau Server, si vous avez publié votre flux sous forme de fichier ou de table de base de données, vous pouvez choisir de joindre des fichiers .csv ou .xlsx contenant la source de données au courriel. Cette opération est déconseillée car les données peuvent être exposées en dehors du système Tableau.
![La case à cocher permet d’inclure la source de données sous forme de pièce jointe lorsque la sortie de flux est publiée en tant que fichier ou dans une table de base de données.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscribe_text_out.png)- Si vous avez publié votre flux en tant que source de données, vous pouvez choisir d’inclure le lien vers la source de données. L’ajout de pièces jointes à un courriel n’est pas pris en charge.
![La case à cocher permet d’inclure le lien vers la source de données lorsque la sortie de flux est publiée en tant que source de données.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscribe_pub_data.png)

10. Si vous ajoutez un abonnement à une tâche existante, cliquez sur S’abonner.

## Se désinscrire d’un abonnement à un flux

Pour vous désabonner des notifications du courriel, procédez comme suit.

1. Cliquez sur Se désabonner au bas d’un courriel d’abonnement.
2. En tant que propriétaire de flux, connectez-vous à Tableau Server ou Tableau Cloud. En haut de la page, cliquez sur l’icône Notifications.
3. Développez le menu …, puis sélectionnez Supprimer la notification.

Pour vous désabonner et supprimer l’abonnement en tant que propriétaire du flux, procédez comme suit.

1. Cliquez sur Abonnements.
2. Ouvrez le flux publié dans Tableau Server ou Tableau Cloud.
3. Dans la liste des abonnements aux flux, cliquez sur la case de sélection du flux dont vous souhaitez vous désabonner.
4. Sélectionnez Actions > Se désabonner.

![Le menu Action de l’onglet Abonnements affichant l’option Se désabonner.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscribe_unsbscribe.png)

## Afficher les abonnements

Vous pouvez afficher vos abonnements de flux actuels dans Tableau Server ou Tableau Cloud.

- Dans l’onglet Abonnements de la page Présentation du flux, vous pouvez voir la liste des abonnements actuels.
- Dans l’onglet Abonnements de la page Tâches, vous pouvez voir la liste des abonnements ainsi que les abonnements aux classeurs.

## Reprendre des abonnements à des flux suspendus

Parfois, les abonnements échouent en raison d’un problème avec le flux. En cas d’échec d’un abonnement plus de cinq fois, vous recevrez une notification par courriel vous indiquant que votre tâche de flux planifiée a été suspendue.

Dans la page Présentation du flux, vous pouvez voir quand une tâche de flux planifiée échoue.

![La page Présentation du flux qui affiche les détails d’une exécution de flux, y compris l’étape de sortie, le nom de la sortie, l’état, la programmation et les erreurs.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscribe_overview.png)

Il existe plusieurs façons de reprendre une tâche de flux suspendue. Si vous êtes propriétaire du flux :

- Dans la zone Mon contenu des pages Web Tableau, une icône apparaît dans la colonne Dernière mise à jour pour indiquer que l’abonnement est suspendu. Sélectionnez ... > Reprendre les tâches planifiées pour reprendre.
    
    ![Les options de menu permettent de reprendre une tâche de flux suspendue avec l’option « Reprendre les tâches planifiées » en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscription_resume.png)
- Dans la page Tâches planifiées, une icône apparaît dans la colonne de dernière mise à jour pour indiquer que l’abonnement est suspendu. Sélectionnez le flux, puis cliquez sur Actions > Reprendre.![Le menu Action de l’onglet Tâches planifiées affichant l’option Reprendre.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscribe_resume_task.png)

## Accéder aux données de flux à partir d’un courriel de notification

Selon la manière dont la notification de flux a été configurée, vous pouvez accéder à la source de données et aux pièces jointes de fichier à partir du courriel de notification.

- Cliquez sur Afficher le flux pour ouvrir le flux dans Tableau Server ou Tableau Cloud.
- Cliquez sur le fichier joint pour afficher les données de flux.

![Une notification par courriel qui confirme que le flux a été exécuté correctement. Le courriel fournit des détails sur le flux, sa source de données et l’expéditeur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_subscribe_email.png)

### Qui peut le faire?

- Les propriétaires de flux peuvent créer des abonnements aux notifications de flux pour les flux qu’ils possèdent.
- Pour recevoir des notifications, les utilisateurs et les groupes doivent être ajoutés à l’environnement Tableau par l’administrateur.

Pour plus d’informations, consultez les articles suivants :

- Windows : [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server/fr-ca/users_site_roles.htm) et [Autorisations et propriété du contenu](https://help.tableau.com/current/server/fr-ca/permissions.htm)
- Linux : [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm) et [Autorisations et propriété du contenu](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm)