---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3d0309d94aa8d8bd3abc494dfcf18378def519cb044a3e1c29365f0b70de461
title: Weergaven insluiten in wiki's
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d39718aded706ab66fcbf86fc91dc5f02949830ef685934f12b3f22a0523305
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaven insluiten in wiki's

U kunt een weergave eenvoudig in een wiki of andere webpagina insluiten door de weergave eenvoudigweg in een tag `<iframe>` te stoppen.

1. Navigeer naar de wikipagina waarin u een weergave wilt insluiten.
2. Bewerk de pagina, voeg een `<iframe>` toe waarbij de bron de URL is die u krijgt wanneer u in een weergave op Delen klikt en klik vervolgens op Link kopiëren. Bijvoorbeeld:
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. Sla uw wijzigingen op.
    
    Als u Tableau Server gebruikt en zowel Tableau Server als de wiki zijn geconfigureerd om Active Directory te gebruiken voor automatische verificatie van gebruikers, zien de gebruikers de weergave direct. Anders moeten gebruikers zich aanmelden voordat ze de weergave kunnen bekijken.
    
    ![Een Tableau-aanmeldingspagina met velden voor gebruikersnaam en wachtwoord.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/embedded14.png)