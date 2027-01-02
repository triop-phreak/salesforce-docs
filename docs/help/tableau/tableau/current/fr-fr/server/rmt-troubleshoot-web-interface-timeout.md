---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2af8465ffe4887ef3d9d0fb3848a51120d97a7a267573af88a6db41faf961ab3
title: Résoudre les problèmes de délai d’expiration de l’interface Web
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/rmt-troubleshoot-web-interface-timeout.md
canonical_url: https://help.tableau.com/current/server/fr-fr/rmt-troubleshoot-web-interface-timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5faea929f0d4875ece5b168654dd9214ecac98702a7b07ec49c962b38c697b21
description: Troubleshoot web interface timeouts in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes de délai d’expiration de l’interface Web

Lorsque vous tentez d’accéder à l’interface Web de Tableau Resource Monitoring Tool, l’erreur suivante s’affiche :

![Message d’erreur indiquant qu’une erreur est survenue.](/tableau/current/fr-fr/server/fr-fr/Img/rmt-web-interface-timeout.png)

Cette erreur peut survenir lorsque le temps de chargement est supérieur au seuil par défaut de 30 secondes. Le temps de chargement peut être affecté par les éléments suivants :

- Taille de la base de données PostgreSQL sous-jacente.
- Si RMT est connecté à des environnements Tableau Server qui poussent l’échelle actuelle acceptable pour RMT, les temps de chargement peuvent également être affectés.
- Conflit de ports. Assurez-vous que le port Resource Monitoring Tool ne se sert pas des ports utilisés par Tableau Server ou n’est pas en conflit avec eux.

Pour résoudre ce problème, vous pouvez soit modifier la période de conservation des données, soit modifier le seuil sur plus de 30 secondes.

**Pour modifier la période de conservation des données, procédez comme suit :**

1. Accédez à l’interface utilisateur de configuration décrite dans [cette rubrique](https://help.tableau.com/current/server/fr-fr/rmt-config-configGui.htm).
2. Accédez à l’onglet Données.
    
    On distingue deux types de configuration des données :
    
    - Conservation des données définie sur 2 semaines par défaut. Comprend des données d’activité détaillées et les données affichées dans les graphiques.
    - Données de rapports définies sur une période de 10 ans par défaut. Comprend les données historiques agrégées et les données utilisées pour les rapports de rétrofacturation.
3. Tableau recommande de modifier la période de conservation des données sur 1 semaine.

Pour modifier le seuil d’expiration, procédez comme suit :

1. Connectez-vous à l’ordinateur sur lequel le Serveur RMT est installé.
2. Recherchez le fichier de configuration "master". Le fichier, lorsqu’il est installé à l’emplacement par défaut, se trouve ici :
    
    `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config\config.json`
3. Ajoutez ou modifiez la clé : **db:timeoutSeconds**

Si vous avez besoin de réduire immédiatement la taille de la base de données PostgreSQL, utilisez l’utilitaire de ligne de commande rmtadmin pour supprimer des données. Pour plus d’informations, consultez [Utilitaire de ligne de commande rmtadmin](https://help.tableau.com/current/server/fr-fr/rmt-admin-cmdline.htm##heading--delete-env-data).

## Qui peut le faire ?

Vous devez être un administrateur sur l’ordinateur et être un administrateur Resource Monitoring Tool pour effectuer des modifications de configuration et de base de données.