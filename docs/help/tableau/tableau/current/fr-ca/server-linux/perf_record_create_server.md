---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f54503e2ee914ba04c8ca853434b1326de248d87031a38f6cb7574ee750b75c
title: Créer un enregistrement de performances
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34dad1e8aadd6fc05ec94326f854ee0bc8e2653ddf2b1f904588fbfb3e57bd2f
description: Enable and create a performance recording for a view on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Créer un enregistrement de performances

La fonction d’enregistrement des performances dans Tableau enregistre les informations de performances concernant des événements clés pendant que vous interagissez avec un classeur. Vous pouvez alors afficher les métriques de performances dans un classeur que Tableau crée pour analyser et résoudre les problèmes de performance associés à différents événements identifiés comme perturbateurs, notamment :

- Exécution de requête
- Compilation de requête
- Géocodage
- Connexion aux sources de données
- Calcul des dispositions
- Génération d’extrait
- Fusion de données
- Rendu serveur (Tableau Server uniquement)

L’équipe d’assistance Tableau peut vous demander de générer un classeur de performances pour vous aider à diagnostiquer des problèmes de performances.

Vous recherchez Tableau Server sur Windows? Consultez [Créer un enregistrement de performances](https://help.tableau.com/current/server/fr-ca/perf_record_create_server.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

## Activer l’enregistrement des performances pour un site

Par défaut, l’enregistrement des performances n’est pas activée pour un site. Un administrateur de serveur peut activer l’enregistrement des performances site par site.

1. Naviguez jusqu’au site pour lequel vous souhaitez activer l’enregistrement des performances.
2. Sélectionnez Paramètres :
    
    ![Page des métriques de performance du classeur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/server-workbook-perf-metrics-settings.png)
3. Sous Métriques de performance du classeur, sélectionnez Enregistrer les métriques de performances du classeur.
4. Sélectionnez Enregistrer.

## Démarrer l’enregistrement des performances d’une vue

1. Ouvrez la vue dont vous souhaitez enregistrer les performances.
    
    Lorsque vous ouvrez une vue, Tableau Server ajoute " :iid=<_n_\>" après l’URL. Ceci est un ID de session. Par exemple :
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. Ajoutez `:record_performance=yes&` à la fin de l’URL d’affichage, juste avant l’ID de la session. Par exemple :
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. Sélectionnez le bouton **Actualiser** de la barre d’outils.
4. Chargez la vue.

## Afficher un enregistrement des performances

Pendant l’enregistrement des performances, une nouvelle icône s’affiche dans la barre de menu :

![](/tableau/current/fr-ca/server-linux/fr-ca/Img/server_perf_recording.png)

Utilisez cette option pour afficher un enregistrement des performances :

1. Cliquez sur l’icône Consulter les données d’enregistrement des performances pour ouvrir un classeur des performances. Cet instantané des données de performance est pris à chaque minute. Vous pouvez réaliser d’autres instantanés pendant que vous travaillez sur la vue. Les données de performances sont cumulées.
2. Passez à une autre page ou supprimez `:record_performance=yes` de l’URL pour arrêter l’enregistrement.

## Utiliser un enregistrement des performances

Pour en savoir plus sur l’interprétation d’un enregistrement des performances, consultez [Interpréter un enregistrement de performances](https://help.tableau.com/current/server-linux/fr-ca/perf_record_interpret_server.htm).