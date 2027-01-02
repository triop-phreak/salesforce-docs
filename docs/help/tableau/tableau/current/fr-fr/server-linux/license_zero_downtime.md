---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72f4e703ca8ad33bcb9a3156e4504090da7d61e0af71addeae0b260529f89846
title: Licences zéro temps d’arrêt
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0da3815a2d6fa8360137749f994898db1387c5d11a194a8451c12422c244deb2
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[Passer au contenu principal](#main-content)

# Licences zéro temps d’arrêt

Avec les licences zéro temps d’arrêt, qui ont été introduites dans Tableau Server version 2021.1, vous pouvez appliquer la plupart des modifications de licence à Tableau Server sans avoir besoin de redémarrer lorsque les dates de fin de licence, la capacité ou les fonctionnalités installées changent.

## Quand devez-vous redémarrer Tableau Server ?

Lorsque vous appliquez une mise à jour de licence qui ne nécessite pas de redémarrage, Tableau Server affiche le message suivant : Les détails de licence mis à jour sont appliqués à l’échelle du serveur. Cependant, certaines situations lors de l’application d’une mise à jour de licence vous obligent à redémarrer Tableau Server. Par exemple, si vous activez ou désactivez une clé produit qui réduit les fonctionnalités ou modifie les connexions de source de données autorisées, vous devrez redémarrer Tableau Server après avoir apporté vos modifications. Lorsqu’un redémarrage est nécessaire, Tableau Server affiche le message suivant : Redémarrez le serveur pour appliquer les détails de licence mis à jour. Le tableau suivant énumère les occurrences où les modifications de licence vous obligent à redémarrer Tableau Server.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Changement de licence</th><th>Redémarrage requis&nbsp;?</th></tr><tr><td>Prolongation d’une durée de licence</td><td>Non</td></tr><tr><td>Ajout ou réduction de la capacité de licence utilisateur</td><td>Non</td></tr><tr><td>Ajout de la capacité de licence de base</td><td>Non</td></tr><tr><td>Réduction de la capacité de licence de base</td><td>Oui</td></tr><tr><td>Ajout d’une licence <span class="mc-variable Variables.DM_sku variable">Data Management</span> ou <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Non</td></tr><tr><td>Suppression d’une licence <span class="mc-variable Variables.DM_sku variable">Data Management</span> ou <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Oui</td></tr><tr><td>Modification des sources de données autorisées</td><td>Oui</td></tr><tr><td>Clé produit expirée</td><td>Oui</td></tr></tbody></table>