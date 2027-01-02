---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97aa3c9e008dc8cc6a948ba4b846ba666a5e0dbf86a4cdd5db3175bee7906a3e
title: Gérer les tâches
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/task.md
canonical_url: https://help.tableau.com/current/online/fr-ca/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f87879e7533a23e258ff6fa7cc36c504d1547c618b8758045911b651de90a705
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Passer au contenu principal](#main-content)

# Gérer les tâches

Les administrateurs peuvent actualiser manuellement les extraits ou supprimer leurs programmations. Pour les flux Tableau Prep, les administrateurs peuvent exécuter manuellement des flux, puis modifier et supprimer des programmations.

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Sélectionnez une ou plusieurs actualisations d’extraits programmées.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Sélectionnez Modifier la programmation et sélectionnez une nouvelle programmation dans la liste.
    - Sélectionnez Exécuter maintenant pour lancer l’actualisation manuellement.
        
        **Remarque :** Si un extrait ne dispose d’une actualisation programmée, vous pouvez l’actualiser à la demande depuis la page Connexion aux données.
    - Sélectionnez Supprimer pour supprimer complètement la programmation pour les sources de données sélectionnées.

## Gérer des tâches de flux

Les administrateurs peuvent modifier la fréquence d’une programmation de flux, modifier la priorité, et modifier la programmation d’un flux ou exécuter manuellement le flux, le tout à partir de la page Tâches.

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Dans l’onglet Flux, sélectionnez un ou plusieurs flux que vous souhaitez gérer.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Cliquez sur Exécuter maintenant. pour exécuter les flux manuellement.
    - Cliquez sur Modifier la tâche pour modifier la tâche de flux.
    - Cliquez sur Modifier la programmation, sélectionnez une nouvelle programmation dans la liste, puis cliquez sur Modifier la fréquence.
    - Cliquez sur Supprimer pour supprimer complètement la programmation des flux sélectionnés.

## Voir également

[Notifier les propriétaires en cas d’échec de l’actualisation d’extrait](https://help.tableau.com/current/online/fr-ca/to_refresh_enable_emails.htm)