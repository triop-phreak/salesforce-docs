---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba1939599f6244b679e7f06440fed383fc0bcf50dc45582b676da96144175a52
title: Usare caratteri personalizzati in Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/it-it/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48a17b0a2e6d655805bc9dc5ca85450a7bfda0e47d6be5feac33d42502f0b98e
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Usare caratteri personalizzati in Tableau Server

Puoi usare caratteri personalizzati con Tableau Server. Quando esegui questa operazione, il modo più sicuro per garantire che gli utenti abbiano l’esperienza che desideri è quello di considerare quanto segue:

\-- I caratteri devono essere installati sul computer su cui è in esecuzione Tableau Server. Nei server Windows installa i caratteri per tutti gli utenti (seleziona Installa per tutti gli utenti). Dopo aver installato i caratteri, riavvia Tableau Server per utilizzare i nuovi caratteri.
- I caratteri devono essere installati su tutti i computer client che si connetteranno a Tableau Server. È necessario che i font siano installati localmente per consentire al browser di visualizzarli correttamente.
- Come procedura consigliata, utilizza caratteri "sicuri sul web" che siano installati per impostazione predefinita su tutti i principali browser. In questo modo aumenta la probabilità che i caratteri vengano visualizzati correttamente sui computer client.
- Browser diversi rendono gli stessi caratteri in modo diverso, quindi anche quando un browser client dispone del carattere personalizzato installato, questo potrebbe avere un aspetto diverso quando viene visualizzato su browser diversi. Questo può essere particolarmente evidente con commenti o titoli in cui la spaziatura specifica è utilizzata per un effetto intenzionale.

**Nota:** per maggiori informazioni sull’installazione dei caratteri in Windows, consulta [Microsoft Knowledgebase](https://support.microsoft.com/it-it/help/314960).