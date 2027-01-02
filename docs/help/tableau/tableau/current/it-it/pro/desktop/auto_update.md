---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 405b4ce8bc95f699d3ee8461b468d3f3a5b55b7337b94b47c66d8b9f6472cff0
title: Attivare o disattivare gli aggiornamenti del prodotto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 149561f894e9712c0e82992802aedb4d2edac9208afaafa6c681f3e516b0ca30
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Attivare o disattivare gli aggiornamenti del prodotto

Per garantire sempre le caratteristiche più aggiornate, le soluzioni di sicurezza e i problemi corretti, Tableau Desktop include una funzione di aggiornamento del prodotto.All’avvio di Tableau Desktop, gli aggiornamenti del prodotto ti chiedono di scaricare una versione di manutenzione aggiornata di Tableau Desktop, se esistente.L’aggiornamento viene scaricato immediatamente e viene installato quando esci da Tableau.

Inoltre, puoi scegliere di posticipare o saltare l’aggiornamento.In tal caso, puoi sempre verificare la disponibilità degli aggiornamenti del prodotto in qualsiasi momento selezionando Aiuto > Controlla disponibilità aggiornamenti prodotto.

Per maggiori informazioni su come attivare o disattivare gli aggiornamenti del prodotto, vedi l’articolo [Controllare gli aggiornamenti del prodotto](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_product_updates_admin.htm) nella Guida alla Tableau Prep distribuzione di Tableau Desktop e Tableau Prep.

Nota quanto segue:

- I programmi di installazione degli aggiornamenti del prodotto vengono scaricati nella cartella Download/TableauAutoUpdate.Se la cartella Download non esiste, i programmi di installazione vengono scaricati nella cartella TEMP/TableauAutoUpdate.
- Gli aggiornamenti non vengono scaricati e installati nel computer se la Manutenzione del prodotto è scaduta.Per maggiori informazioni, consulta [Rinnova le tue licenze con Tableau](https://www.tableau.com/it-it/support/product-renewal-faqs).
- Non ti verrà richiesto di aggiornare il prodotto.Ci sono diversi motivi per cui potrebbe essere così.Per informazioni dettagliate, consulta la sezione **Risolvere i problemi relativi agli aggiornamenti di manutenzione** nell’articolo [Risoluzione dei problemi relativi all’installazione di Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_troubleshoot.htm) nella Guida alla distribuzione di Tableau Desktop e Tableau Prep.

## Disattiva gli aggiornamenti del prodotto

Gli aggiornamenti del prodotto sono attivati per impostazione predefinita.Puoi disattivare gli aggiornamenti del prodotto dal Menu aiuto o in Windows, eseguendo il programma di installazione.

### Utilizza il Menu aiuto

Seleziona Aiuto \> Impostazioni e prestazioni > Abilita aggiornamenti automatici del prodotto e deseleziona la casella di controllo.

### Esegui il programma di installazione (solo Windows)

Per disattivare gli aggiornamenti del prodotto su Windows, esegui il programma di installazione di Tableau Desktop e quindi fai clic su Personalizza.Nella finestra di dialogo Configurazione personalizzata,

1. Deseleziona la casella di controllo Verifica disponibilità aggiornamenti prodotto.
2. Fai clic su Installa.

Per attivare nuovamente gli aggiornamenti del prodotto, esegui il programma di installazione, fai clic su Personalizza e seleziona la casella di controllo.

## Controllo degli aggiornamenti del prodotto da parte degli amministratori

Come amministratore, puoi attivare o disattivare gli aggiornamenti del prodotto per i tuoi utenti.Inoltre, puoi determinare la versione di Tableau Desktop alla quale verranno aggiornati i tuoi utenti.Anziché far aggiornare gli utenti alla versione di loro scelta (o lasciare di non aggiornare), puoi assicurarti che gli utenti si aggiornino alla versione scelta da te.Per maggiori informazioni, vedi l’articolo [Controllare gli aggiornamenti del prodotto](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_product_updates_admin.htm) nella Guida alla distribuzione di Tableau Desktop e Tableau Prep.