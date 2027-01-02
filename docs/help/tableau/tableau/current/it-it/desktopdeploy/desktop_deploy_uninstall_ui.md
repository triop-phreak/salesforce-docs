---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1287054ffd8ec707b43f9c2d86fbd0de2ce1be1f10d8fbc4118ee748f5ef6099
title: Utilizzare il programma di disinstallazione dell’interfaccia utente
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 062c749c9cba719cb0069126c6915a39c12190c27843994253b3328684619d41
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Utilizzare il programma di disinstallazione dell’interfaccia utente

Nel tuo computer puoi avere più installazioni di Tableau Desktop e Tableau Prep Builder. Se desideri rimuovere le versioni precedenti o eseguire un’installazione pulita con le impostazioni predefinite, puoi rimuovere completamente i prodotti, comprese le preferenze, lo stato dell’applicazione salvato e i file di esempio.

**Windows**

1. Vai a Pannello di controllo > Programmi > Programmi e funzionalità.
2. Nell’elenco dei programmi, fai clic con il pulsante destro del mouse sul prodotto Tableau e seleziona Disinstalla/Cambia.
3. Nel menu Modify Setup (Modifica impostazione) seleziona Disinstalla.
4. Passa a C:/Program Files/Tableau.
5. Elimina la cartella Tableau <versione\> per la versione del prodotto Tableau che hai disinstallato.

**Mac**

1. Nella cartella Applicazioni, elimina l’applicazione Tableau.
2. Nella cartella Documenti, elimina Repository personale di Tableau. Assicurati di preservare tutti i file creati dall’utente. In alternativa all’eliminazione di Repository personale di Tableau, puoi rinominare la cartella. Ad esempio: _Backup di Repository personale di Tableau_.
3. Da Preferenze nella cartella Libreria, elimina tutti i file i cui nomi iniziano con com.tableau.
4. In Stato dell’applicazione salvato nella cartella Libreria, elimina tutte le cartelle i cui nomi iniziano con com.tableau.

Nel Mac alcune cartelle sono nascoste.

- Per mostrare le cartelle nascoste, premi Comando+Maiusc+Punto.
- Per navigare nelle cartelle nascoste:
    1. ​​Nel Finder, seleziona Vai > Vai alla cartella... (Comando+Maiusc+G).
    2. Nella finestra di dialogo, digita il nome della cartella, come ~/Library/Preferences.

> Il ~ è una scorciatoia per la directory Home dell’utente corrente, che si trova in /Users/ <_nome utente_\>. Se Tableau Desktop o Tableau Prep viene utilizzato da più utenti nel computer interessato, ripeti le fasi da 2 a 4 per ciascun utente.