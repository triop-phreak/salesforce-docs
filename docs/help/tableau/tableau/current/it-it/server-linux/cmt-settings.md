---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca7d2d738b008a3f0d55aab8296f47d09bbd6531f352703ed59f431f5e70f43f
title: Impostazioni di Tableau Content Migration Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cmt-settings.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cmt-settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a83b04f58d22e2701ee234ddf310771cbd42a67aaa2704050a544f2ecab710f
description: View and update Content Migration Tool settings, including logs and diagnostics.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Impostazioni di Tableau Content Migration Tool

Le impostazioni predefinite di Tableau Content Migration Tool funzionano nella maggior parte dei casi, ma puoi modificarle se necessario o se stai lavorando con l’assistenza di Tableau e ti viene chiesto di apportare modifiche.

Per visualizzare o aggiornare le impostazioni di Content Migration Tool:

1. Apri Content Migration Tool
2. Fai clic su Help > Settings. Verrà visualizzata la finestra di dialogo Impostazioni:
    
    ![Scheda Avanzato della finestra Impostazioni che mostra le opzioni avanzate per lo strumento di gestione dei contenuti.](/tableau/current/it-it/server-linux/it-it/Img/cmt-settings.png)  
    
    Diagnostics—Fai clic su Open Log Folder per aprire il percorso del log. Qui puoi visualizzare i log e comprimerli se devi inviarli a Tableau. Per maggiori informazioni, consulta [File di log Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/it-it/cmt-logfiles.htm).
    
    Seleziona Enable Network Tracing se stai lavorando con l’assistenza e ti viene chiesto di includere una traccia di rete nei log. Questo rimane attivato fino a quando non deselezioni l’opzione o riavvii Content Migration Tool.
    
    Security\-La chiave di crittografia viene generata automaticamente durante l’installazione. Se modifichi la chiave di crittografia, non potrai aprire eventuali piani di migrazione con password incorporate create con la chiave precedente. Se disponi di più installazioni di Tableau Content Migration Tool e desideri condividere piani di migrazione, assicurati che la chiave di crittografia utilizzata da ogni istanza dello strumento sia la stessa.
    
    Migration Scripts\- Per impostazione predefinita, viene visualizzato un avviso durante l’esecuzione di un piano di migrazione che include script di migrazione o eseguibili. Altri utenti possono modificare questi file, quindi verifica che siano sicuri prima di eseguire la migrazione. Attivando e disattivando questa impostazione, verrà aggiornata anche la preferenza relativa agli avvisi per lo strumento di esecuzione della console. Per maggiori informazioni, consulta [Utilizzo dello strumento di esecuzione della console di Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/it-it/cmt-deployment_console_runner.htm).
    
    Tuning\-In quasi tutti i casi puoi lasciare immutate queste impostazioni predefinite. Se stai lavorando con l’assistenza, potrebbe essere necessario modificare queste impostazioni.
    
    Temporary Files\-Seleziona una posizione per i file temporanei se desideri modificare le impostazioni predefinite. Questo è il luogo in cui il contenuto viene copiato durante una migrazione. Puoi modificare questa impostazione se la posizione predefinita non dispone di spazio sufficiente per contenere temporaneamente il contenuto migrato.
    
    Networking\-Selezionando Allow Legacy HTTPS Connections potrai connetterti alle installazioni di Tableau Server in esecuzione con configurazioni HTTPS precedenti (ad esempio, SSL v3). Tuttavia, questa azione è sconsigliata.

## Chi può farlo

In genere, le attività elencate in precedenza possono essere eseguite solo da un utente con accesso di amministratore sul computer in cui è installato Content Migration Tool.