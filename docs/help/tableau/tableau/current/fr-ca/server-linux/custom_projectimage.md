---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1455b6a6d26f61fa789a4a37febc017d39dabeedb7b63cb979b2893815ab47c1
title: Ajouter une image de projet
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbdcd75d3f0547bae15cb47d5250b615c87cad37d5c4ac913238b4e2d8d94fe1
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Ajouter une image de projet

Pour vous aider à distinguer les projets que vous gérez sur Tableau Server (et aider vos utilisateurs à les trouver), vous pouvez ajouter une image qui apparaît dans l’image miniature. Votre image doit répondre aux exigences suivantes :

- L’image doit être accessible à l’aide du protocole HTTPS. Le répertoire réseau partagé et les protocoles associés (UNC, SMB, AFP, NFS, etc.) ne sont pas pris en charge. Le protocole HTTP pour les images de projet n’est pas pris en charge par Google Chrome.
- Tous les utilisateurs qui accèdent au projet doivent disposer, au minimum, d’une autorisation en lecture seule sur l’image cible.
- L’image doit être au format Internet courant : .jpg, png ou gif.

![Page d’exploration personnalisée avec des projets classés en informatique, développement, solutions clients et statistiques.](/tableau/current/fr-ca/server-linux/fr-ca/Img/custom_projectimage.png)

## Définir une image de projet

1. Connectez-vous à un site sur Tableau Server. Dans la liste des Projets de niveau supérieur auxquels vous avez accès, sélectionnez le projet que vous souhaitez mettre à jour ou accédez-y. Dans cet exemple, nous allons ajouter une image dans le dossier Statistics du projet.
    
    Si vous ne savez pas où trouver un projet enfant, utilisez la liste déroulante Explorer et sélectionnez Tous les projets.
2. Cliquez sur l’icône Détails (i) pour ouvrir la boîte de dialogue Détails du projet, puis cliquez sur Modifier.
    
    ![Page Détails du projet affichant le propriétaire, la date de création et les options pour modifier, changer le propriétaire et supprimer un projet.](/tableau/current/fr-ca/server-linux/fr-ca/Img/custom_projectimage_2.png)
3. Dans le champ À propos de, vous pouvez saisir une description pour votre projet (facultatif), par exemple « Statistiques globales et américaines ». À la fin de la description du projet, ajoutez l’URL de votre image en utilisant la syntaxe suivante :
    
    `!http://www.example.com/image.png!`
    
    ![Page Détails du projet affichant des statistiques mondiales et américaines avec des options pour les détails du projet et son édition.](/tableau/current/fr-ca/server-linux/fr-ca/Img/custom_projectimage_3.png)
    
    Sélectionnez Afficher des conseils de mise en forme pour voir comment mettre en forme le texte de la description.
    
    **Remarque :** les images intégrées dans des descriptions de projet ne peuvent pas être redimensionnées ou positionnées. La taille recommandée est (300 x 184 pixels). Les images qui ne font pas 300 x 184 pixels peuvent être étirées, réduites ou rognées pour s’adapter à la largeur de l’image miniature. En outre, elles doivent être ajoutées à la fin de la description du projet et être encadrées de points d’exclamation! sinon elles ne seront pas affichées comme images miniatures.
4. Cliquez sur Enregistrer.
    
    ![Page d’exploration personnalisée avec des projets classés en informatique, développement, solutions clients et statistiques.](/tableau/current/fr-ca/server-linux/fr-ca/Img/custom_projectimage_4.png)