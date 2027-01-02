---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 390ae1294cb0076db7010c67775d7269eb48f28e4a6683404fe97d7840ae2fab
title: Risolvere i problemi dei WDC
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a634699ad2e50c93e1174558c874e7020a5e3c2ce1028db29e96fdda1d13567
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Risolvere i problemi dei WDC

I connettori dati Web (WDC) sono pagine Web che forniscono una connessione dati accessibile tramite HTTP per origini dati che non hanno già un connettore in Tableau. In questo argomento sono descritti i potenziali problemi che potresti riscontrare con i WDC.

## L’aggiornamento dell’estrazione WDC non riesce con l’errore "Processo di rendering terminato - arresto anomalo del processo di rendering (codice di uscita=-2147483645)"

È consigliabile utilizzare un account servizio Esegui come che non sia in alcun gruppo di amministratori per il computer in cui è in esecuzione Tableau Server. Questa è una procedura consigliata per motivi di sicurezza, ma può anche influire sui problemi di connessione con origini dati e WDC. Il problema specifico con gli errori di aggiornamento dell’estrazione WDC è un tipo di problema di connessione che può verificarsi se l’account servizio Esegui come è un membro di un gruppo di amministratori sul computer Tableau Server. Per risolvere questo problema, aggiorna l’account servizio Esegui come in modo che non disponga di privilegi di amministratore per il computer.

Per maggiori informazioni su questo problema, consulta la [Knowledge Base di Tableau](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=it-it).

Per informazioni sulle procedure consigliate durante la creazione o l’aggiornamento di un account servizio Esegui come, consulta [Creazione dell’account servizio Esegui come](https://help.tableau.com/v0.0/server/it-it/runas_acct.htm#best).