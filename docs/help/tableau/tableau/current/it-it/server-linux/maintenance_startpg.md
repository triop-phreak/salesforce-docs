---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 513a97b3268b7304f903bfbdadf49ea0cb84ab82a88e86a50b76a3d792996140
title: Impostare la pagina iniziale predefinita per tutti gli utenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6aefed5b567aa7b0a0077edcef5d33b8ef607b2c7dfc7d0ab81dd02244f3556c
description: Set the default start page for all users on a Tableau Cloud site.
---
[Passa al contenuto principale](#main-content)

# Impostare la pagina iniziale predefinita per tutti gli utenti

In una nuova distribuzione, quando gli utenti accedono all’ambienteTableau Server di creazione e modifica Web, vengono indirizzati alla schermata Home, la quale visualizza un banner di benvenuto in base al ruolo. Home visualizza anche le viste recenti, i preferiti e i contenuti più visti del sito. L’amministratore del server può modificare la pagina di destinazione predefinita degli utenti a livello di server e sito. Ad esempio, è possibile mostrare tutte le cartelle di lavoro così quando l’utente accede, visualizzerà le cartelle di lavoro a cui ha accesso.

### Impostare la pagina iniziale predefinita per tutti gli utenti

1. Visualizza la pagina o la vista filtrata che desideri impostare come predefinita quando gli utenti accedono al sito.
2. Seleziona la tua icona del profilo nell’area superiore destra della pagina.
3. Per impostare la pagina iniziale per:
    
    - Tutti gli utenti di un sito: fai clic su Imposta come pagina iniziale e Per gli utenti di questo sito.
    - Tutti gli utenti sul server: fai clic su Imposta come pagina iniziale e Per tutti gli utenti del server.
    
    ![Menu per l’impostazione della pagina iniziale per tutti gli utenti del server.](/tableau/current/it-it/server-linux/it-it/Img/maintenance_set_defaultpg.png)

## Pagine iniziali e gerarchia impostate dall’utente

Gli utenti possono impostare le loro pagine iniziali dall’icona del profilo e reimpostarle nelle impostazioni dell’account (consulta [Accedere al proprio profilo e alle impostazioni dell’account](https://help.tableau.com/current/pro/desktop/it-it/help.htm#useracct.htm).

Se un utente imposta la sua pagina iniziale, sostituirà qualsiasi pagina iniziale impostata da un amministratore del server. All’accesso successivo, l’utente sarà indirizzato alla pagina iniziale che ha impostato. Se un amministratore del server imposta le pagine iniziali sia per un server che per un sito, gli utenti saranno indirizzati alla pagina iniziale impostata da loro (se presente), poi la pagina iniziale del sito, quindi la pagina iniziale del server. Se né un utente, né un amministratore ha impostato una pagina iniziale, gli utenti saranno indirizzati alla pagina Home.