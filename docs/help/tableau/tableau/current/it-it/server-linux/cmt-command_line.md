---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e8335cf9b47317019f90060c56b8886b39d659bd0a0191a0172894b36207b9f
title: Uso dell’interfaccia della riga di comando di Content Migration Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cmt-command_line.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9f447841dc1a2f16e934c4e84e9796263ed777584ecd218a73c69d2c662308d
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Uso dell’interfaccia della riga di comando di Tableau Content Migration Tool

Tableau Content Migration Tool include un’interfaccia della riga di comando, `tabcmt.cmd`, che si trova nella cartella di installazione. La cartella di installazione predefinita è `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool` (Windows a 32 bit) o `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool` (Windows a 64 bit).

**Nota:** l’utilità `tabcmt.cmd` non è uguale allo strumento di esecuzione della console Content Migration Tool, `tabcmt-runner.exe`. Lo strumento di esecuzione della console è un’utilità a riga di comando separata usata per eseguire le migrazioni dalla riga di comando. Per informazioni sull’utilizzo dello strumento di esecuzione della console Content Migration Tool, consulta [Utilizzo dello strumento di esecuzione della console di Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/it-it/cmt-deployment_console_runner.htm).

Ecco i comandi che possono essere utilizzati con la riga di comando `tabcmt`:

- [migrate](#migrate)
- [help](#help)
- [update](#update)
- [version](#version)

## migrate

Apre un file del piano di migrazione nella fase di migrazione nella GUI:

tabcmt migrate <plan file>

## help

Il comando mostra la guida generale relativa all’interfaccia della riga di comando e i comandi disponibili.

### Esempi

Mostra tutti i comandi disponibili:

tabcmt help

Mostra la guida e le informazioni di utilizzo per un comando specifico.

tabcmt help <command>

## license

Deprecato a luglio 2022.

Questo comando è applicabile solo alle licenze legacy. Gestisce il nome completo dell’utente corrente.

### Esempi

Mostra le informazioni attuali sulla licenza:

tabcmt license

Rimuovi/disattiva la licenza corrente:

edt license remove

Imposta/attiva una chiave seriale o una chiave di licenza offline:

tabcmt license <key>

Imposta/attiva utilizzando un file di licenza:

tabcmt license <file path> \[--passphrase=<password>\]

## update

Gestisce le opzioni per gli aggiornamenti delle applicazioni.

### Esempi

Mostra le impostazioni di aggiornamento correnti:

tabcmt update

Abilita o disabilita le notifiche automatiche di aggiornamento:

tabcmt update --disabled=<true|false>

Imposta l’URL da cui rilevare/scaricare gli aggiornamenti:

tabcmt update --url=<url>

Abilita o disabilita la visualizzazione degli aggiornamenti beta. Impostato su false per mostrare solo gli aggiornamenti delle versioni stabili.

tabcmt update --beta=<true|false>

## version

Il comando mostra le informazioni sulla versione corrente dell’applicazione.

tabcmt version

## Chi può farlo

Per utilizzare l’interfaccia della riga di comando, devi disporre di tutti gli elementi seguenti:

- Autorizzazioni di amministratore sul computer con lo Content Migration Tool.
- Account utente del sito Tableau con un ruolo Explorer o superiore.
- Autorizzazioni Vista e Scarica cartella di lavoro/Salva una copia nel sito di origine.
- Diritti di pubblicazione per il sito di destinazione.