---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a60dcfd666f526b33747405310c1b8dcaaa57912c6f064caa4a1759ef25ce19
title: "Upgrade del server: verificare lo stato delle licenze"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server/it-it/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f05268859bad921c6c9f0e54b91da825b528ca4bae9d611cbfcfda8dab044cee
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade del server: verificare lo stato delle licenze

Prima di eseguire l’upgrade di Tableau Server, esamina i codici prodotto attualmente installati e confrontali con i codici prodotto, la scadenza della manutenzione e le date di scadenza della licenza elencati nel Portale clienti di Tableau.

È importante che tutte le date di scadenza e di fine associate ai codici prodotto siano aggiornate prima dell’upgrade.

**Fase 1: visualizzare le informazioni sulla scadenza della licenza**.

Esegui questo comando per visualizzare tutte le licenze installate nell’installazione di Tableau Server:

tsm licenses list

Il comando [Elenco licenze tsm](https://help.tableau.com/current/server/it-it/cli_licenses_tsm.htm#TSMLicenseList) restituisce tutte le licenze, ognuna con diversi campi. Per l’upgrade, devi prendere nota di due campi:

- Per ogni licenza su abbonamento, prendi nota della data nel campo LIC EXP. LIC EXP mostra la data di scadenza della licenza, in cui Tableau Server smetterà di funzionare.
- Per ogni codice perpetuo legacy, prendi nota del campo MAINT EXP. MAINT EXP visualizza la data di scadenza del contratto di manutenzione per l’installazione di Tableau Server.

Fase 2: confrontare le date di scadenza delle licenze in TSM con le licenze nel [Portale clienti di Tableau](http://customer.tableausoftware.com/).

**Fase 3: aggiornare le licenze, se necessario**.

Se la data di manutenzione di TSM non è aggiornata o se la data di scadenza è imminente o non corrisponde alla data indicata nel Portale clienti di Tableau, aggiorna la licenza.

Per aggiornare la licenza:

1. Se il computer in cui è in esecuzione Tableau Server è stato configurato per connettersi a Internet tramite un proxy di inoltro, segui la procedura descritta nell’argomento [Configurare le operazioni del codice prodotto con il proxy di inoltro](https://help.tableau.com/current/server/it-it/activate_proxy.htm) prima di continuare.
2. Apri TSM in un browser:
    
    http://<tsm-computer-name>:8850
3. Fai clic su **Configurazione**, scegli Licenze e quindi fai clic su Aggiorna tutto:
    
    ![Pagina di configurazione delle licenze che visualizza un elenco delle licenze di Tableau Server e le relative date di scadenza.](/tableau/current/it-it/server/it-it/Img/licensing.png)

Se in questo modo la manutenzione o la data di scadenza non viene aggiornata, ma il Portale clienti di Tableau mostra date di fine più aggiornate, contatta l’[assistenza tecnica di Tableau](http://www.tableau.com/it-it/support/request).

La riattivazione del codice prodotto fa parte del processo di upgrade.

Passa a [Upgrade del server: verificare gli account](https://help.tableau.com/current/server/it-it/server-upgrade-prepare-verify-accounts.htm).