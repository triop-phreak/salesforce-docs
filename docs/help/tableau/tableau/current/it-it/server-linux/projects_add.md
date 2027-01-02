---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 128d5793433ca08b7da214176bf4b70252d4d3b5d341ae5a11052e9c81cf5555
title: Aggiungere i progetti e spostare il contenuto al loro interno
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 857246447cbcca8af807d15decca92df6a28bc42e21a41f488186cd705bce75f
description: Add top-level and nested projects and move content between them.
---
[Passa al contenuto principale](#main-content)

# Aggiungere i progetti e spostare il contenuto al loro interno

Il contenuto di Tableau (come cartelle di lavoro o origini dati) deve trovarsi in un progetto. A partire da Tableau Server 2022.3 e Tableau Cloud Ottobre 2022, se Data Management è concesso in licenza e Catalog è abilitato, i progetti possono includere anche risorse esterne (database e tabelle). Gli amministratori del server e del sito possono aggiungere o rimuovere progetti di alto livello in un sito e spostare il contenuto pubblicato da un progetto all’altro. I project leader con ruoli del sito appropriati possono aggiungere o rimuovere progetti figlio e spostare il contenuto tra progetti in cui dispongono di accesso come project leader.

In questo articolo sono illustrati i passaggi necessari per la creazione e lo spostamento dei progetti. Ti consigliamo di acquisire familiarità anche con i contenuti seguenti:

- Per informazioni sui progetti e su quando o perché utilizzarli, consulta [Utilizzare i progetti per gestire l’accesso ai contenuti](https://help.tableau.com/current/server-linux/it-it/projects.htm).
- Prima di creare gerarchie di progetto, prendi familiarità con le [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm#projectpermissions).
- Per vedere i ruoli del sito specifici che consentono l’accesso completo al project leader, consulta [Amministrazione a livello di progetto](https://help.tableau.com/current/server-linux/it-it/projects.htm#project-admin).

## Aggiungere un progetto di alto livello o figlio (nidificato)

1. Una volta effettuato l’accesso a Tableau Server come amministratore o responsabile di progetto, seleziona Esplora ed esegui una delle operazioni seguenti:
    
    - Seleziona Nuovo > Progetto per creare un nuovo progetto di primo livello (solo gli amministratori possono eseguire questa operazione).
    - Passa al progetto in cui desideri creare un sotto-progetto, aprilo, quindi seleziona Nuovo > Progetto. Se non hai la certezza di dove trovare il progetto figlio, seleziona Tutti i progetti dal menù a discesa accanto a Esplora oppure utilizza i filtri in alto a destra.
2. Immetti un nome e una descrizione per il progetto, quindi fai clic su Crea.
    
    ![Nuova finestra di dialogo del progetto con campi per il nome e la descrizione del progetto.](/tableau/current/it-it/server-linux/it-it/Img/projects_new1.png)
    
    È possibile includere la formattazione e i collegamenti ipertestuali nella descrizione del progetto. Seleziona **Mostra suggerimenti di formattazione** per la sintassi. Puoi anche [Aggiungere un’immagine di progetto](https://help.tableau.com/current/server-linux/it-it/custom_projectimage.htm).
    
    Quando inserisci la descrizione di un progetto, includi uno spazio tra le lettere maiuscole e le parentesi per visualizzare il contenuto al loro interno, ad esempio “PROGETTO (a)”. La mancanza di questo spazio causerà problemi di visualizzazione nella descrizione del progetto.
    
    **Nota:** per modificare successivamente una descrizione del progetto, selezionala per aprirla, fai clic sull’icona delle informazioni accanto al nome e quindi su **Modifica**.

## Utilizzare l'albero progetto per spostarsi nei progetti

Per impostazione predefinita, il riquadro Esplora visualizza un albero progetto per aiutarti a spostarti facilmente nei progetti. È possibile utilizzare l'albero progetto per trovare i sottoprogetti all'interno di una cartella di progetto. È anche possibile utilizzare l'albero progetto per cercare progetti.  

![L'albero progetto nel riquadro di esplorazione in Tableau Cloud.](/tableau/current/it-it/server-linux/it-it/Img/Cloud_ProjectTree.png)  

È possibile nascondere e visualizzare l'albero progetto facendo clic sulla relativa icona situata nel riquadro Esplora.  
  
![L'icona dell'albero progetto nel riquadro di esplorazione in Tableau Cloud.](/tableau/current/it-it/server-linux/it-it/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Nota:** per assicurarti che l'albero progetto sia visibile, mantieni una larghezza della finestra del browser di almeno 1441 px nella pagina Esplora. Una finestra più stretta (1440 px o meno) o una visualizzazione a risoluzione inferiore nasconderà l'albero progetto.

## Spostare una risorsa in un altro progetto

1. Nella sezione Esplora, trova la risorsa che desideri spostare. Puoi utilizzare i filtri in alto a destra per eseguire la ricerca oppure puoi navigare nella gerarchia del progetto.
2. Nel menu Azioni della cartella di lavoro (…) seleziona Sposta.
3. Seleziona il nuovo progetto per la cartella di lavoro, quindi fai clic su Sposta contenuto.
    
    ![](/tableau/current/it-it/server-linux/it-it/Img/projects_move_project.png)
    
    Lo spostamento di un progetto include lo spostamento di tutto il contenuto, inclusi i progetti figlio e le loro risorse.

### In che modo lo spostamento dei progetti influisce sulle autorizzazioni

Quando sposti un progetto, le autorizzazioni del project leader progetto si adattano al nuovo ambiente di progetto.

- Quando la gerarchia del progetto di destinazione è **Bloccata**, le autorizzazioni precedenti del project leader vengono rimosse e gli vengono concesse nuove autorizzazioni in base a quelle impostate al livello alto della gerarchia di destinazione.
- Quando la gerarchia del progetto di destinazione è **Personalizzabile**, vengono rimosse le autorizzazioni che prima erano implicitamente concesse ai project leader, vengono mantenute le autorizzazioni impostate esplicitamente per i project leader e le nuove autorizzazioni per i project leader vengono concesse in base a quelle impostate al livello alto della gerarchia di destinazione.

Quando si spostano progetti e risorse, le autorizzazioni possono esserne influenzate. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm#moveproject).

## Eliminare un progetto

Quando elimini un progetto, anche tutto il contenuto di Tableau nel progetto stesso viene eliminato. Se desideri eliminare un progetto ma non il relativo contenuto, spostalo in un altro progetto, quindi eliminalo.

Le risorse esterne, come database e tabelle, non vengono eliminate, ma vengono spostate nel Progetto predefinito per risorse esterne. In Tableau Server 2022.3 e versioni precedenti, le risorse sono disponibili in Risorse esterne.

**Importante**

- Non è possibile annullare l’eliminazione di un progetto.
- L’eliminazione di un progetto comporta l’eliminazione di tutto il contenuto di Tableau, inclusi i progetti figlio e il relativo contenuto, ma non delle risorse esterne.
- Non è possibile eliminare il progetto Predefinito o il Progetto predefinito per risorse esterne.

Per eliminare un progetto:

1. Nella sezione Esplora, trova il progetto che desideri rimuovere. Se non hai la certezza di dove trovare il progetto, seleziona Tutti i progetti dal menù a discesa accanto a Esplora oppure utilizza i filtri in alto a destra.
2. Nel menu Azioni del progetto (…) seleziona Elimina.
3. Conferma di voler eliminare il progetto.

## Requisiti per lo spostamento delle risorse

Lo spostamento di una risorsa corrisponde alla sua rimozione da un progetto e la pubblicazione in un altro. Per gli utenti non amministratori, le autorizzazioni necessarie nel progetto di origine sono diverse da quelle richieste nel progetto di destinazione.

### Ruolo del sito richiesto

Per spostare le risorse, gli utenti devono disporre di uno dei ruoli del sito seguenti:

- Amministratore del server (solo Tableau Server)
- Creator amministratore sito Creator o Explorer amministratore sito
- Creator o Explorer (autorizzato a pubblicare)

Gli utenti che dispongono di un ruolo di amministratore del server o di amministratore del sito non necessitano di ulteriori funzionalità.

### Autorizzazioni necessarie per il progetto in cui gli utenti spostano il contenuto

I non amministratori devono disporre della funzionalità di autorizzazione Pubblica per il progetto di destinazione.

### Autorizzazioni necessarie per il progetto _da cui_ gli utenti spostano il contenuto

Gli utenti che non sono amministratori devono

- Essere il proprietario del progetto, il responsabile di progetto o il proprietario del contenuto del progetto originale
    
    Oppure
- Avere la funzionalità di autorizzazione Sposta per il contenuto (o, per le origini dati, essere il proprietario dell’origine dati). Quando sposta un database con le relative tabelle, l’utente deve disporre della funzionalità Sposta sia per il database _che_ per le relative tabelle.

Per maggiori informazioni sullo spostamento delle risorse, consulta [Spostare il contenuto](https://help.tableau.com/current/server-linux/it-it/permissions.htm#MoveContent).