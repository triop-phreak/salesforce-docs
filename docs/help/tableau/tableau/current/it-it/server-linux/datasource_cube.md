---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 924a872c14e8753b2d7038abc3223cf60a78ee1e73028491658e699372ed86a8
title: Origini dati cubo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73582922a46a5eb566e0731e2703abde38282490ba4c78448c5447e600125485
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Origini dati cubo

Le origini dati (multidimensionali) cubo presentano alcune caratteristiche che le rendono uniche in Tableau.

Le origini dati cubo non supportano connessioni pass-through. Ciò significa che quando un’origine dati cubo viene pubblicata, non è possibile stabilire una connessione da Tableau Server che utilizza l’origine dati. Significa anche che non è possibile creare una cartella di lavoro utilizzando l’origine dati in Tableau Server.

La pubblicazione di un’origine dati cubo su Tableau Server offre la possibilità di archiviare l’origine dati sul server. Per utilizzare l’origine dati devi scaricarla su Tableau Desktop e utilizzarla localmente. Per scaricare un’origine dati pubblicata, devi disporre di quanto segue:

- L’autorizzazione Scarica/Salva con nome per l’origine dati. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm#permissioncapabilities).
- Driver installati e porte aperte sul computer nel quale è in esecuzione Tableau Desktop.

Per informazioni sull’utilizzo delle origini dati cubo con Tableau Desktop, consulta [Origini dati cubo](https://help.tableau.com/current/pro/desktop/it-it/cubes.htm).