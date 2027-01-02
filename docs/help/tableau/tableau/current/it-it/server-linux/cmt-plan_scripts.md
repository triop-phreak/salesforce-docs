---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 600ea8d17cf846dc017842c1d9c8ff14abba1003d409d6e942cf239f6572ab16
title: "Piani di migrazione: script di migrazione"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cmt-plan_scripts.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cmt-plan_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd84212c2c86a76115ffe3d2f7986ecb31af8d12b79ab708ffabb975b10fd7f4
description: Add pre- and post-migration scripts to a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Piani di migrazione: script di migrazione

Il passaggio successivo nella creazione di un piano di migrazione in Tableau Content Migration Tool prevede di creare eventuali script che desideri eseguire con il piano prima o dopo la migrazione.

## Fase 1: pre-migrazione

La sezione Run Pre Migration della schermata è dedicata agli script che verranno eseguiti prima della migrazione.

![Impostazioni per abilitare l’esecuzione della pre-migrazione.](/tableau/current/it-it/server-linux/it-it/Img/cmt-plan-script-pre.png)

Ogni campo ha un’icona di aiuto da cui è possibile ottenere informazioni passandoci sopra il cursore. Per iniziare con gli script di pre-migrazione, seleziona Enable, che attiverà i campi sottostanti.

#### Working Directory

Questa è la directory di lavoro per lo script. La directory predefinita è la stessa cartella del piano di migrazione. Fai clic sul pulsante Sfoglia per selezionare un’altra cartella. Il pulsante Reset ripristina la cartella corrente del piano di migrazione come directory di lavoro.

#### Run

Questo menu a discesa consente di scegliere se eseguire uno script personalizzato o un eseguibile con parametri.

#### Command Executable

Se hai selezionato Executable with Parameters dal menu Run , viene visualizzato questo campo. Questo è il percorso del file dell’eseguibile del comando da eseguire prima della migrazione. Aggiungilo direttamente o utilizza il pulsante Sfoglia per trovare l’eseguibile. Questo è un campo obbligatorio.

#### Command Parameters

Se hai selezionato Executable with Parameters dal menu a discesa Esegui, verrà visualizzato questo campo. Inserisci qui i parametri della riga di comando da utilizzare con l’eseguibile del comando.

#### Script

Se hai selezionato Custom script dal menu Esegui, inserisci qui lo script di pre-migrazione. Sarà eseguito come file \*.cmd. Questo è un campo obbligatorio.

## Fase 2: post-migrazione

La metà Run Post Migration della schermata è dedicata agli script che verranno eseguiti dopo la migrazione.

![Interfaccia per la configurazione di script post-migrazione con campi per eseguibili e parametri.](/tableau/current/it-it/server-linux/it-it/Img/cmt-plan-script-post.png)

Ogni campo ha un’icona di aiuto da cui è possibile ottenere informazioni passandoci sopra il cursore. Per iniziare con gli script di post-migrazione, seleziona Enable, che attiverà i campi sottostanti.

#### Working Directory

Questa è la directory di lavoro per lo script. La directory predefinita è la stessa cartella del piano di migrazione. Fai clic sul pulsante Sfoglia per selezionare un’altra cartella. Il pulsante Reset ripristina la cartella corrente del piano di migrazione come directory di lavoro.

#### Run

Questo menu a discesa consente di scegliere se eseguire uno script personalizzato o un eseguibile con parametri.

#### Command Executable

Se hai selezionato Executable with Parameters dal menu Run , viene visualizzato questo campo. Questo è il percorso del file dell’eseguibile del comando da eseguire prima della migrazione. Aggiungilo direttamente o utilizza il pulsante Sfoglia per trovare l’eseguibile. Questo è un campo obbligatorio.

#### Parametri comando

Se hai selezionato Executable with Parameters dal menu Run , viene visualizzato questo campo. Inserisci qui i parametri della riga di comando da utilizzare con l’eseguibile del comando.

#### Script

Se hai selezionato Custom script dal menu Run , inserisci qui lo script di post-migrazione. Sarà eseguito come file \*.cmd. Questo è un campo obbligatorio.

## Fase 3: procedere al passaggio successivo

Al termine, fai clic su Next.

![Icona Next.](/tableau/current/it-it/server-linux/it-it/Img/cmt-icon-next.png)

## Chi può farlo

Utente del sito Tableau con un ruolo Explorer o superiore. Per eseguire la migrazione del contenuto, devi disporre delle funzionalità **Visualizza** e **Scarica/Salva una copia** per le cartelle di lavoro nel sito di origine e delle funzionalità **Visualizza** e **Pubblica** per i progetti di destinazione nel sito di destinazione. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm).