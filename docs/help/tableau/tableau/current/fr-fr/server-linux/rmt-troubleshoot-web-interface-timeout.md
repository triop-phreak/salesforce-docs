---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 294dc081a098765c77260b4cef30ca421f97616d05b24d1261a2f3e9acc0771b
title: Résoudre les problèmes de délai d’expiration de l’interface Web
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-troubleshoot-web-interface-timeout.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-troubleshoot-web-interface-timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 506eac1271fa75c56a284cde58955eba9ae4ce84cc825dc18b4291153e4f4f91
description: Troubleshoot web interface timeouts in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes de délai d’expiration de l’interface Web

Lorsque vous tentez d’accéder à l’interface Web de Tableau Resource Monitoring Tool, l’erreur suivante s’affiche :

![Message d’erreur indiquant qu’une erreur est survenue.](/tableau/current/fr-fr/server-linux/fr-fr/Img/rmt-web-interface-timeout.png)

Cette erreur peut survenir lorsque le temps de chargement est supérieur au seuil par défaut de 30 secondes. Le temps de chargement peut être affecté par les éléments suivants :

- Taille de la base de données PostgreSQL sous-jacente.
- Si RMT est connecté à des environnements Tableau Server qui poussent l’échelle actuelle acceptable pour RMT, les temps de chargement peuvent également être affectés.
- Conflit de ports. Assurez-vous que le port Resource Monitoring Tool ne se sert pas des ports utilisés par Tableau Server ou n’est pas en conflit avec eux.

Pour résoudre ce problème, vous pouvez soit modifier la période de conservation des données, soit modifier le seuil sur plus de 30 secondes.

**Pour modifier la période de conservation des données, procédez comme suit :**

1. Accédez à l’interface utilisateur de configuration décrite dans [cette rubrique](https://help.tableau.com/current/server-linux/fr-fr/rmt-config-configGui.htm).
2. Accédez à l’onglet Données.
    
    On distingue deux types de configuration des données :
    
    - Conservation des données définie sur 2 semaines par défaut. Comprend des données d’activité détaillées et les données affichées dans les graphiques.
    - Données de rapports définies sur une période de 10 ans par défaut. Comprend les données historiques agrégées et les données utilisées pour les rapports de rétrofacturation.
3. Tableau recommande de modifier la période de conservation des données sur 1 semaine.

Pour modifier le seuil d’expiration, procédez comme suit :

1. Connectez-vous à l’ordinateur sur lequel le Serveur RMT est installé.
2. Recherchez le fichier de configuration "master". Le fichier, lorsqu’il est installé à l’emplacement par défaut, se trouve ici :
    
    `/var/opt/tableau/tabrmt/master/config.json`
3. Ajoutez ou modifiez la clé : **db:timeoutSeconds**

Si vous avez besoin de réduire immédiatement la taille de la base de données PostgreSQL, utilisez l’utilitaire de ligne de commande rmtadmin pour supprimer des données. Pour plus d’informations, consultez [Utilitaire de ligne de commande rmtadmin](https://help.tableau.com/current/server-linux/fr-fr/rmt-admin-cmdline.htm##heading--delete-env-data).

## Qui peut le faire ?

Vous devez être un administrateur sur l’ordinateur et être un administrateur Resource Monitoring Tool pour effectuer des modifications de configuration et de base de données.