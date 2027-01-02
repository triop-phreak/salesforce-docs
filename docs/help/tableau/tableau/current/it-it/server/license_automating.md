---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb53166b1723fe77fc68168e0060421745a613c71efd6c55dc613c89d0415baa
title: Automatizzare le attività di gestione licenze
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/license_automating.md
canonical_url: https://help.tableau.com/current/server/it-it/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c564a7a06c7a6a142d9231a4c2b8908e77b8da411f01238aad83a93650d4a00
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Passa al contenuto principale](#main-content)

# Automatizzare le attività di gestione licenze

Diverse opzioni della riga di comando consentono di eseguire attività di gestione licenze comuni per Tableau Server tramite script automatici.

Se desideri eseguire queste attività di gestione licenze per Tableau Desktop tramite script automatici, consulta [Distribuire Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm).

## Opzioni strumento della riga di comando e automazione dello script migliore

Puoi utilizzare un’utilità denominata `tabinstallck.exe` per eseguire lo script per l’attivazione, l’aggiornamento e la disattivazione dei codici prodotto del server.`tabinstallck.exe` viene installato nella directory \\bin di Tableau Server nel nodo iniziale.Per impostazione predefinita, è:

`C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`

Puoi anche utilizzare `tsm licenses` per eseguire attività di gestione delle licenze come l’attivazione o la disattivazione di un codice prodotto di Tableau Server online oppure offline e l’ottenimento dei file associati per l’attivazione o la disattivazione offline.Tuttavia, Tableau Server deve essere già distribuito e configurato.Puoi automatizzare queste attività di gestione delle licenze utilizzando l’[API di Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/it-it/index.htm).Inoltre, `tabinstallck.exe` consente di creare script per il passaggio di gestione delle licenze di una nuova installazione di Tableau Server che non è completamente configurata.

Per utilizzare `tabinstallck.exe`, è necessario eseguire come amministratore i comandi o gli script nel nodo primario di Tableau Server.

**Nota**: `tabinstallck.exe` non supporta l’attivazione e la disattivazione offline.Per maggiori informazioni, consulta [Attivare Tableau Server offline](https://help.tableau.com/current/server/it-it/activate_off.htm).

## Operazioni sul codice prodotto con server proxy di inoltro

Se il computer su cui è in esecuzione Tableau Server è stato configurato per connettersi a Internet tramite un proxy di inoltro, segui la procedura descritta nell’argomento [Configurare le operazioni del codice prodotto con il proxy di inoltro](https://help.tableau.com/current/server/it-it/activate_proxy.htm) prima di tentare di attivare, aggiornare o disattivare i codici prodotto.

## Attivare

Attiva una Tableau Server licenza utilizzando l’opzione `-activate`:

start/wait tabinstallck.exe -activate <product\_key>

## Aggiornare

Aggiorna una Tableau Server licenza utilizzando l’opzione `-refresh`:

start/wait tabinstallck.exe -refresh <product\_key>

## Disattivare

Disattiva una Tableau Server licenza utilizzando l’opzione `-return`:

start/wait tabinstallck.exe -return <product\_key>

## Esempio

Un esempio di script per attivare Tableau Server potrebbe apparire come il seguente:

@echo off
start/wait tabinstallck.exe -activate <product\_key>
if %errorlevel% EQU 0 (ECHO SUCCESS) ELSE (ECHO FAILED)

## Gestione degli errori

Quando utilizzi `tabinstallck.exe` per automatizzare le attività di gestione licenze Tableau Server, le informazioni sullo stato vengono restituite come codice di uscita nella variabile di ambiente ERRORLEVEL.Se l’attivazione viene eseguita correttamente, il codice di uscita è `0` (zero).La tabella seguente elenca i codici di uscita dal processo di attivazione e il loro significato.Puoi anche reperire informazioni sugli errori nel file `tabinstallck.log`.Questo file di registro si trova nella cartella \\logs di Tableau Server per impostazione predefinita:

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`

La cartella ProgramData è nascosta per impostazione predefinita.

Nello script di esempio seguente viene illustrato come attivare Tableau Server e verificare gli errori specifici, ad esempio un codice prodotto non valido (536871018) e i problemi di gestione licenze generali (536871012).

@echo off
start/wait tabinstallck.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Codice di uscita</th><th>Messaggio</th><th>Valore</th></tr><tr><td><code>536871012</code></td><td><code>TABLEAU_ERROR_LICENSING_GENERAL</code></td><td>Si è verificato un errore sconosciuto durante l’operazione di concessione in licenza.</td></tr><tr><td><code>536871013</code></td><td><code>TABLEAU_ERROR_LICENSING_INTERNAL</code></td><td>Il prodotto non è in grado di avviarsi a causa di un errore di licenza interno.</td></tr><tr><td><code>536871014</code></td><td><code>TABLEAU_ERROR_LICENSING_SETUP</code></td><td>Il prodotto non è in grado di avviarsi a causa di un errore di licenza interno.</td></tr><tr><td><code>536871015</code></td><td><code>TABLEAU_ERROR_LICENSING_CONNECT</code></td><td>Si è verificato un errore nel contattare il server delle licenze di Tableau.</td></tr><tr><td><code>536871017</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_ASR</code></td><td>Si è verificato un errore durante l’attivazione dell’ASR.</td></tr><tr><td><code>536871016</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL</code></td><td>Attivazione non riuscita. Riprovare.</td></tr><tr><td><code>536871018</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY</code></td><td>Codice prodotto non valido.</td></tr><tr><td><code>536871019</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE</code></td><td>Impossibile completare l’attivazione offline.</td></tr><tr><td><code>536871020</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL</code></td><td>Il server delle licenze ha restituito un errore.Per maggiori informazioni, controlla il file di log di Tableau.</td></tr><tr><td><code>536871021</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_REHOSTS</code></td><td>Impossibile disattivare la licenza perché è stato raggiunto il limite di disattivazioni.</td></tr><tr><td><code>536871033</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS</code></td><td>Impossibile attivare la licenza perché è stato raggiunto il limite di attivazioni.</td></tr><tr><td><code>536871022</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL</code></td><td>Si è verificato un errore sconosciuto durante la disattivazione della licenza.Controlla il codice prodotto o contatta l’assistenza tecnica.</td></tr><tr><td><code>536871023</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND</code></td><td>Nessuna licenza trovata.</td></tr><tr><td><code>536871024</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED</code></td><td>Sono stati trovati solo codici prodotto scaduti.</td></tr><tr><td><code>536871025</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL</code></td><td>La versione di prova è terminata.</td></tr><tr><td><code>536871026</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION</code></td><td>Il codice prodotto è scaduto.</td></tr><tr><td><code>536871027</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE</code></td><td>La manutenzione è scaduta.</td></tr><tr><td><code>536871028</code></td><td><code>TABLEAU_ERROR_LICENSING_RESYNC_GENERAL</code></td><td>Impossibile sincronizzare i codici prodotto.</td></tr><tr><td><code>536871029</code></td><td><code>TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL</code></td><td>Si è verificato un errore durante la registrazione del prodotto.</td></tr><tr><td><code>536871030</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_INSTALL</code></td><td>Si è verificato un errore sconosciuto durante le operazioni di concessione in licenza.</td></tr><tr><td><code>536871031</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL</code></td><td>Si è verificato un errore sconosciuto durante le operazioni di concessione in licenza.</td></tr><tr><td><code>536871032</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_NOT_PRESENT</code></td><td>Il servizio di gestione licenze FLEXnet non è presente sul sistema.</td></tr></tbody></table>