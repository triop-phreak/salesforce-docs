---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72c06ef30f43912a8e38ac371b91587a7262cfaf7d4b911d7b6d5ebc2bb0d733
title: Meilleures pratiques concernant la mise à jour de votre ordinateur Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 223d2cf338dbfb1ee7e1dd4ea7c88a1ed53d2a8ece4d06ebb9c1cf7e74d9b99f
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques concernant la mise à jour de votre ordinateur Tableau Server

Cette rubrique explique le processus de mises à niveau vers une version mineure ou d’application de correctifs sur un ordinateur exécutant Tableau Server.

**Important :** Toute mise à niveau vers une version majeure du système d’exploitation ou ldu noyau du système Linux (par exemple, RHEL 7.x à RHEL 8.x) doit être effectuée en utilisant les directives bleues/vertes. **N’effectuez pas de mise à niveau vers une version majeure directement sur une machine sur laquelle Tableau Server s’exécute déjà.** Même si vous procédez comme suit, Tableau Server se trouvera dans un état instable s’il démarre.  
  
**Une mise à niveau majeure de la version du système d’exploitation directement sur une machine hébergeant Tableau Server annule la prise en charge de votre installation Tableau Server.**  
  
Pour plus de détails sur ces mises à niveau bleues/vertes, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-ca/server-upgrade-blue-green.htm).

Pour effectuer une mise à jour vers une version mineure ou un correctif du système d’exploitation ou du noyau Linux d’un ordinateur exécutant Tableau Server :

1. Utilisez TSM pour arrêter Tableau Server :
    
    À l’invite de commande, tapez : `tsm stop` et attendez que tous les services soient totalement arrêtés.
2. Arrêtez les services administratifs de TSM en exécutant le script `stop-administrative-services`, par défaut :
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/stop-administrative-services`
3. Appliquez le correctif au système d’exploitation selon les instructions de votre équipe informatique ou du fournisseur du système d’exploitation pour tous les nœuds du groupement.
4. Si le correctif nécessite une réinitialisation du système d’exploitation, assurez-vous que tous les hôtes du groupement Tableau Server se réinitialisent avant de redémarrer Tableau Server.
5. Démarrez Tableau Server avec TSM :
    
    À l’invite de commande, tapez : `tsm start` et attendez que tous les services aient redémarré complètement.