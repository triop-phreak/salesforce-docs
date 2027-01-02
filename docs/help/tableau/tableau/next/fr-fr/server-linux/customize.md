---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efa5a020318037d5edf22103b0ca4b54973fd1f10311e2ff2492d4503e8ae157
title: Personnaliser votre serveur
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/customize.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9c7a2d11d3554e6c2e43405673c8dc3691b7afb76078f643672fc6a1503bb92
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Passer au contenu principal](#main-content)

# Personnaliser votre serveur

Vous pouvez personnaliser les pages Web Tableau Server afin de les adapter à votre entreprise ou groupe. Vous pouvez effectuer ces personnalisations :

- Modifier le nom du serveur qui apparaît dans l’onglet Navigateur, les infobulles et les messages.
- Modifier les logos qui apparaissent dans l’environnement Web.
    
    Pour plus d’informations, consultez [tsm customize](https://help.tableau.com/v0.0/server-linux/fr-fr/cli_customize.htm).
- Définir la langue utilisée pour l’environnement Web et les paramètres régionaux utilisés pour les vues. Consultez [Langue et paramètres locaux pour Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-fr/lang_intro.htm).
- Installer des polices personnalisées sur Tableau Server et les ordinateurs clients qui se connectent à Tableau Server. Consultez [Utiliser des polices personnalisées dans Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-fr/customize_fonts.htm).
- Ajoutez une remarque personnalisée à la page de connexion du serveur. Le paramètre Connexion vous permet d’ajouter du texte. Vous avez aussi la possibilité d’ajouter une URL pour transformer le texte en lien. Cette remarque s’affiche également en cas d’erreur de connexion utilisateur.
    
    Les remarques personnalisées ne s’affichent pas sur Tableau Mobile. Si Tableau Server est configuré avec des [pools d’identités](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm), la remarque de personnalisation de la connexion s’affiche à la fois dans la page d’accueil de Tableau Server sous toutes les options de connexion ainsi que sur la page où les utilisateurs de votre pool initial (configuré avec TSM) saisissent leur nom d’utilisateur et leur mot de passe.
    
    Pour définir une remarque personnalisée, connectez-vous à un site sur Tableau Server. Dans le volet de navigation de gauche, sélectionnez Gérer tous les sites dans la liste déroulante des sites. Sélectionnez Paramètres et ajoutez un message à la personnalisation de la connexion.
    
    Pour plus d’informations, consultez [Paramètres du serveur (Général et Personnalisation)](https://help.tableau.com/v0.0/server-linux/fr-fr/maintenance_set.htm#SignInCustom).
- Ajoutez un message personnalisé à la bannière de bienvenue sur la page d’accueil pour que tous les utilisateurs du serveur puissent le voir. Le message personnalisé peut contenir jusqu’à 240 caractères de texte et de liens hypertexte ainsi qu’un saut de paragraphe. Les administrateurs peuvent également désactiver la bannière d’accueil par défaut de Tableau pour le serveur.
    
    Pour définir une bannière de bienvenue personnalisée, connectez-vous à un site sur Tableau Server. Dans le volet de navigation de gauche, sélectionnez Gérer tous les sites dans la liste déroulante des sites. Sélectionnez Paramètres, puis accédez à la page Personnalisation.

Les administrateurs et les chefs de projet peuvent également ajouter des images pour des projets dans la vue Pellicule. Pour plus d’informations, voir [Ajouter une image de projet](https://help.tableau.com/v0.0/server-linux/fr-fr/custom_projectimage.htm).

## Autres articles de cette section