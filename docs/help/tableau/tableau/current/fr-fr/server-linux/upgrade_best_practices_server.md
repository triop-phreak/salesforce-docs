---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 416e8f79582b7e09ea0abc249d201d75f6003f7a9617e41f61cd3903d2dd9ca3
title: Meilleures pratiques pour la mise à jour de votre ordinateur Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e11a9f48e408d6baf503b8f1c4d084c80ecc9e25b427c2d02281994ca3df2c40
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour la mise à jour de votre ordinateur Tableau Server

Cette rubrique décrit les étapes à suivre pour effectuer des mises à niveau de version mineures ou appliquer des correctifs sur un ordinateur exécutant Tableau Server.

**Important :** les mises à jour majeures du système d’exploitation ou du kernel système Linux (par exemple : RHEL 7.x vers RHEL 8.x) doivent être effectuées en utilisant les lignes directrices Bleu/Vert. **N’effectuez pas de mise à niveau de version majeure directement sur un ordinateur exécutant déjà Tableau Server.** Même si vous suivez les étapes ci-dessous, Tableau Server sera dans un état instable s’il parvient à démarrer.  
  
**Si vous effectuez une mise à niveau majeure de la version du système d’exploitation directement sur une machine qui exécute Tableau Server, votre installation Tableau Server ne sera plus prise en charge.**  
  
Pour plus d’informations sur les mises à niveau Bleu/Vert, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-blue-green.htm).

Pour effectuer une mise à jour de version mineure ou appliquer un correctif au système d’exploitation ou au kernel Linux d’un ordinateur exécutant Tableau Server :

1. Utilisez TSM pour arrêter Tableau Server :
    
    À l’invite de commande, tapez `tsm stop` et attendez que tous les services soient complètement arrêtés.
2. Arrêtez les services administratifs TSM en exécutant le script `stop-administrative-services`, par défaut :
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/stop-administrative-services`
3. Appliquez le correctif au système d’exploitation comme indiqué par votre équipe informatique ou le fournisseur du système d’exploitation pour tous les nœuds du cluster.
4. Si le correctif nécessite un redémarrage du système d’exploitation, assurez-vous que tous les hôtes du cluster Tableau Server terminent le redémarrage avant de redémarrer Tableau Server.
5. Pour démarrer Tableau Server avec TSM :
    
    À l’invite de commande, tapez `tsm start` et attendez que tous les services soient complètement démarrés.