---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1993cc592e2eb058afbd20c051428c6a9a87691c20f6fed434d0365ee22c9492
title: Incorporare le viste in Wikis
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a243757c31545253b6c031ca190b9193f973eb7fd26fd9905604af5c200e2379
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Incorporare le viste in Wikis

È possibile incorporare facilmente una vista in un wiki o in un’altra pagina Web semplicemente posizionandola all’interno di un tag `<iframe>`.

1. Passa alla pagina wiki in cui vuoi incorporare una vista.
2. Modifica la pagina e aggiungi un `<iframe>` in cui l’origine è l’URL che si ottiene quando fai clic su Condividi su una vista, quindi fai clic su Copia collegamento. Ad esempio:
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. Salva le modifiche.
    
    Se utilizzi Tableau Server e sia il programma che il wiki sono configurati per utilizzare Active Directory per l’autenticazione automatica degli utenti, questi visualizzeranno immediatamente la vista. In caso contrario, agli utenti verrà chiesto di effettuare l’accesso prima di poter visualizzare la vista.
    
    ![Una pagina di accesso a Tableau con campi per nome utente e password.](/tableau/current/it-it/pro/desktop/it-it/Img/embedded14.png)