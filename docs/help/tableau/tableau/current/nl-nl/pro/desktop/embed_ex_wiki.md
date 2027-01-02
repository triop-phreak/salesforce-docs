---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1c097908768b4f88f13cf17a5ec61a831baadf2139363aadec0ca67b4e7a33f
title: Weergaven insluiten in wiki's
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a5fb2ca6d11754d2997a171af3a300abc7d3af4e08329c2c3a6b1fca5c65cd8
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
    
    ![Een Tableau-aanmeldingspagina met velden voor gebruikersnaam en wachtwoord.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/embedded14.png)