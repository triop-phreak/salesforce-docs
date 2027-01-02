---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 099e994932ef98153f697b9600b68a98636dc980fcf4d9116678f45e1807d211
title: Informazioni sugli upgrade delle estrazioni da .tde a .hyper
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 766ecc6a6ac163cb39333a9d5ee86cf6f460ea255150c77295685f55e2c0e210
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[Passa al contenuto principale](#main-content)

# Upgrade delle estrazioni al formato .hyper

In Tableau versione 2018, abbiamo introdotto il formato `.hyper` per le estrazioni di Tableau in sostituzione del vecchio formato `.tde`.Il formato `.hyper` è il formato standard utilizzato da Tableau per creare le estrazioni dal 2018 e la maggior parte delle estrazioni è ora rappresentata da file con estensione `.hyper`.A partire dall’inizio del 2023, Tableau ha interrotto il supporto per il formato `.tde` in Tableau Cloud e Tableau Public.Per maggiori dettagli su questa deprecazione, consulta questo [post della community di Tableau](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL).

## Interruzione del supporto per i file .tde

A partire dal 2023, il formato `.tde` per le estrazioni di Tableau è stato deprecato.Questo formato è stato sostituito dal formato `.hyper` nel 2018, ma è rimasto valido per i file caricati fino a marzo 2023.

- Questa modifica è stata applicata a Tableau Cloud e Tableau Public a partire da marzo 2023.
- A partire dalla versione 2023.1.0 di Tableau Server, il caricamento di file in formato `.tde` è disabilitato.
- La 2024.2 è l’ultima versione di Tableau Desktop che supporta qualsiasi cartella di lavoro, origine dati o segnalibro basati su .tde.La versione 2024.3 e successive supportano solo il formato .hyper.

## Aggiornare manualmente l’estrazione in formato .tde utilizzando Tableau Desktop

Se gestisci le estrazioni in locale, puoi aggiornare manualmente la tua estrazione in formato `.tde` al formato `.hyper` utilizzando Tableau Desktop.

**Nota**: questa funzionalità è disponibile solo in Tableau Desktop versione 2024,2 e precedenti.

1. In Tableau Desktop, apri una cartella di lavoro che utilizza l’estrazione `.tde`.
2. Seleziona l’origine dati estratta dal menu Dati, quindi seleziona Estrai > Aggiorna.
3. Seleziona File > Salva per salvare la cartella di lavoro e completare l’aggiornamento dell’estrazione.