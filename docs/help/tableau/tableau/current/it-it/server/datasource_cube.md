---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a384500fca879e8cb85f19b6bd5ab4f7004003ea95fff04b8ae1787ee9dc90e
title: Origini dati cubo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/datasource_cube.md
canonical_url: https://help.tableau.com/current/server/it-it/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74ea70ccac42576b88a38813f641d6994dfed685530162feaba9a3beb946fa92
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Origini dati cubo

Le origini dati (multidimensionali) cubo presentano alcune caratteristiche che le rendono uniche in Tableau.

Le origini dati cubo non supportano connessioni pass-through. Ciò significa che quando un’origine dati cubo viene pubblicata, non è possibile stabilire una connessione da Tableau Server che utilizza l’origine dati. Significa anche che non è possibile creare una cartella di lavoro utilizzando l’origine dati in Tableau Server.

La pubblicazione di un’origine dati cubo su Tableau Server offre la possibilità di archiviare l’origine dati sul server. Per utilizzare l’origine dati devi scaricarla su Tableau Desktop e utilizzarla localmente. Per scaricare un’origine dati pubblicata, devi disporre di quanto segue:

- L’autorizzazione Scarica/Salva con nome per l’origine dati. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server/it-it/permissions.htm#permissioncapabilities).
- Driver installati e porte aperte sul computer nel quale è in esecuzione Tableau Desktop.

Per informazioni sull’utilizzo delle origini dati cubo con Tableau Desktop, consulta [Origini dati cubo](https://help.tableau.com/current/pro/desktop/it-it/cubes.htm).