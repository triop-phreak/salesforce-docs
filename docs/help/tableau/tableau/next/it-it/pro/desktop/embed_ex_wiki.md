---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 219cb7c6abb3250b1146197c827996f8e4ae71b540ef2b17b8e1754bf6ad15f7
title: Incorporare le viste in Wikis
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: efe0cf4ce2f16dc0d0a9f5d07b80622e9b612eba9c0cad97dc773cccfdce5d21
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
    
    ![Una pagina di accesso a Tableau con campi per nome utente e password.](/tableau/next/it-it/pro/desktop/it-it/Img/embedded14.png)