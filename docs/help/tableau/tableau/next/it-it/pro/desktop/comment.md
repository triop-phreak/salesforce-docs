---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ec0664f86942d1891b58dc945725ec56faeb72b51790b26ed5f90c889b54359
title: Commenti sulle viste
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/comment.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ec9d6ebab57a1ff381e195ec01791b018756c5ce95fe05a989d09f1efed0693
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Commenti sulle viste

I commenti ti consentono di condividere una conversazione relativa alle individuazioni di dati con altri utenti di Tableau Server o Tableau Cloud.

**Suggerimento:** per mantenere i commenti quando ripubblichi una cartella di lavoro, accertarti di utilizzare gli stessi nomi della cartella di lavoro e delle viste.

## Aggiungere commenti

1. Nella barra degli strumenti sopra la vista fai clic sul pulsante Commenti.
    
    ![Barra degli strumenti con il cursore che passa sopra l’icona Aggiungi o Visualizza commenti.](/tableau/next/it-it/pro/desktop/it-it/Img/comment_toolbar_highlight.png)
2. Nel riquadro Commenti a destra immetti le tue note.
3. Se vuoi informare altri utenti del commento, includi una @menzione. La @menzione mostra un massimo di dieci utenti, in ordine alfabetico. Se hai problemi a individuare un utente, prova a cercare un nome utente anziché un nome visualizzato, ad esempio jjohnson anziché Jane Johnson.
    
    ![Campo per aggiungere il nome di una persona da menzionare in un commento.](/tableau/next/it-it/pro/desktop/it-it/Img/comment_mention.png)
4. Se hai filtrato la vista, fai clic sull’icona dello snapshot ![L’icona dello snapshot del commento è rappresentata da un grafico a barre con una graffetta nell’angolo.](/tableau/next/it-it/pro/desktop/it-it/Img/comment_snapshot_icon.png) per condividere un’immagine interattiva che evidenzia i dati che stai descrivendo.
    
    **Nota:** l’icona dello snapshot non viene visualizzata se una vista è stata [filtrata dall’utente](https://help.tableau.com/v0.0/pro/desktop/it-it/publish_userfilters.htm) proteggendo i dati protetti.
5. Fai clic su Post.
    
    ![Vista del riquadro di un thread di commenti tra due utenti sui punti dati in un grafico a barre.](/tableau/next/it-it/pro/desktop/it-it/Img/comments_pane.png)
6. Per filtrare una vista e visualizzare uno snapshot dei dati in dettaglio, passa il puntatore del mouse sulla miniatura e fai clic su Visualizza.
    
    ![Vista del riquadro di uno snapshot di un commento relativo a un grafico a barre.](/tableau/next/it-it/pro/desktop/it-it/Img/comments_pane_view_snapshot.png)
    
    La persona che hai menzionato riceverà una notifica sul tuo commento. Le notifiche possono essere inviate tramite e-mail, nel centro notifiche in-app di Tableau o nell’app Tableau per Slack se il sito è connesso a un’area di lavoro Slack. Per maggiori informazioni, consulta [Gestire le impostazioni dell’account](https://help.tableau.com/v0.0/pro/desktop/it-it/useracct.htm "#change-notification-settings") e [Ricevere notifiche, cercare e condividere utilizzando l’app Tableau per Slack](https://help.tableau.com/v0.0/pro/desktop/it-it/slack_tableau.htm).

## Elimina commenti

Se un commento è inutile o impreciso, puoi eliminarlo in modo semplice. Basta fare clic sulla X nell’angolo in alto a destra.

![Commenta con l’icona X per eliminare il commento evidenziato.](/tableau/next/it-it/pro/desktop/it-it/Img/comment_delete.png)

Puoi eliminare un commento se sei l’autore, il proprietario dei contenuti, un capo progetto con un ruolo del sito appropriato o un amministratore. Per informazioni sui ruoli del sito necessari per l’accesso completo al progetto, vedi [Amministrazione a livello di progetto](https://help.tableau.com/current/online/it-it/projects.htm#project-admin "Il collegamento apre l’articolo in una nuova scheda del browser.") nella Guida di Tableau Cloud.