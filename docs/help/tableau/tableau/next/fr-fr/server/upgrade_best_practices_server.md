---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00ef7dab589ee5e897c773f8070b0634b68375de7125856c94bbe2191cb9be40
title: Meilleures pratiques pour la mise à jour de votre ordinateur Tableau Server
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e780fc4819acd63f572d046fc2b402e86e7ac6d24203e89c0b5c756ec79aaec7
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour la mise à jour de votre ordinateur Tableau Server

Cette rubrique décrit les étapes à suivre pour effectuer des mises à niveau de version mineures ou appliquer des correctifs sur un ordinateur exécutant Tableau Server.

**Important :** les mises à jour majeures du système d’exploitation ou du kernel système Linux (par exemple : Windows 2019 à Windows 2022) doivent être effectuées en utilisant les lignes directrices Bleu/Vert. **N’effectuez pas de mise à niveau de version majeure directement sur un ordinateur exécutant déjà Tableau Server.** Même si vous suivez les étapes ci-dessous, Tableau Server sera dans un état instable s’il parvient à démarrer.  
  
**Si vous effectuez une mise à niveau majeure de la version du système d’exploitation directement sur une machine qui exécute Tableau Server, votre installation Tableau Server ne sera plus prise en charge.**  
  
Pour plus d’informations sur les mises à niveau Bleu/Vert, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/v0.0/server/fr-fr/server-upgrade-blue-green.htm).

Pour effectuer une mise à jour de version mineure ou appliquer un correctif au système d’exploitation ou au kernel Linux d’un ordinateur exécutant Tableau Server :

1. Utilisez TSM pour arrêter Tableau Server :
    
    À l’invite de commande, tapez `tsm stop` et attendez que tous les services soient complètement arrêtés.
2. Arrêtez les services administratifs TSM en exécutant le script `stop-administrative-services`, par défaut :
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Appliquez le correctif au système d’exploitation comme indiqué par votre équipe informatique ou le fournisseur du système d’exploitation pour tous les nœuds du cluster.
4. Si le correctif nécessite un redémarrage du système d’exploitation, assurez-vous que tous les hôtes du cluster Tableau Server terminent le redémarrage avant de redémarrer Tableau Server.
5. Pour démarrer Tableau Server avec TSM :
    
    À l’invite de commande, tapez `tsm start` et attendez que tous les services soient complètement démarrés.