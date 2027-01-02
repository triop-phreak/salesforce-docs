---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 885022fc75f223e2198c7acae1c9bc47cbe17d59e312293435cb0313da267904
title: Vue lente
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68feac53f54c4fdec9522560298d004a285f2f148aa8f4ed7ef501c9bb32dae7
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Incidents de vue lente

Les incidents _Vue lente_ sont déclenchés lorsque le chargement d’une demande de vue prend trop de temps.

Par défaut, un incident Vue lente déclenche un avertissement si le chargement d’une demande de visualisation prend au moins 1 minute.

## Configurer les seuils d’incidents de vue lente

Pour définir les seuils des incidents de vues lentes, dans le menu **Administrateur**, sélectionnez **Configuration**, et allez dans l’onglet **Incidents**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clé</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td><b>Gravité</b></td><td>Obligatoire</td><td><p>Voir <a href="https://help.tableau.com/current/server/fr-ca/rmt-incidents-index-incidents.htm#incident-severity-levels">Niveau de gravité de l’incident</a>.</p></td></tr><tr><td><b>Durée</b></td><td>Obligatoire</td><td>Durée minimale pour qu’une requête soit considérée comme lente. Les valeurs sont exprimées en secondes.</td></tr><tr><td><b>Utilisateurs de Tableau</b></td><td>Obligatoire</td><td><p>Ce seuil peut être appliqué soit à des utilisateurs spécifiques lorsqu’ils émettent des demandes de consultation, soit à tous les utilisateurs. La valeur par défaut est <b>Tous les utilisateurs</b>.</p></td></tr><tr><td><b>Contenu</b></td><td>Obligatoire</td><td><p>Le contenu comprend des classeurs et des vues. Ce seuil peut être appliqué à une seule vue ou à toutes les vues. Si un classeur est spécifié, le seuil sera appliqué à toutes les vues de ce classeur. Pour spécifier une vue, utilisez l’URL de partage. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/pro/desktop/fr-ca/embed_structure.htm">Structure des URL de vue</a>.<br>Vous pouvez également exclure certaines vues ou certains classeurs en spécifiant des exceptions.</p><p>La valeur par défaut est <b>Toutes les vues</b>.</p></td></tr></tbody></table>

Un seul incident est créé par demande de vue. Resource Monitoring Tool évalue tous les déclencheurs d’incident, et si plusieurs déclencheurs correspondent à une demande de vue spécifique, les déclencheurs sont classés par ordre de priorité et de spécificité. Le déclencheur de classement le plus élevé est utilisé pour créer l’incident.

Par exemple, un déclencheur avec une gravité critique est classé plus haut qu’une gravité d’avertissement.