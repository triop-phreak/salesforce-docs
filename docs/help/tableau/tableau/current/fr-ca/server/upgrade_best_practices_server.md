---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63d0276f287bc0c72d1d7e33c3e9999661abc3dfb8c923faf39df94d3e24f807
title: Meilleures pratiques concernant la mise à jour de votre ordinateur Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server/fr-ca/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff0b873642583377fd938fed71e4f23a936600cacf0fd14f574265b9acfa09a5
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques concernant la mise à jour de votre ordinateur Tableau Server

Cette rubrique explique le processus de mises à niveau vers une version mineure ou d’application de correctifs sur un ordinateur exécutant Tableau Server.

**Important :** Toute mise à niveau vers une version majeure du système d’exploitation ou ldu noyau du système Linux (par exemple, Windows 2019 à Windows 2022) doit être effectuée en utilisant les directives bleues/vertes. **N’effectuez pas de mise à niveau vers une version majeure directement sur une machine sur laquelle Tableau Server s’exécute déjà.** Même si vous procédez comme suit, Tableau Server se trouvera dans un état instable s’il démarre.  
  
**Une mise à niveau majeure de la version du système d’exploitation directement sur une machine hébergeant Tableau Server annule la prise en charge de votre installation Tableau Server.**  
  
Pour plus de détails sur ces mises à niveau bleues/vertes, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server/fr-ca/server-upgrade-blue-green.htm).

Pour effectuer une mise à jour vers une version mineure ou un correctif du système d’exploitation ou du noyau Linux d’un ordinateur exécutant Tableau Server :

1. Utilisez TSM pour arrêter Tableau Server :
    
    À l’invite de commande, tapez : `tsm stop` et attendez que tous les services soient totalement arrêtés.
2. Arrêtez les services administratifs de TSM en exécutant le script `stop-administrative-services`, par défaut :
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Appliquez le correctif au système d’exploitation selon les instructions de votre équipe informatique ou du fournisseur du système d’exploitation pour tous les nœuds du groupement.
4. Si le correctif nécessite une réinitialisation du système d’exploitation, assurez-vous que tous les hôtes du groupement Tableau Server se réinitialisent avant de redémarrer Tableau Server.
5. Démarrez Tableau Server avec TSM :
    
    À l’invite de commande, tapez : `tsm start` et attendez que tous les services aient redémarré complètement.