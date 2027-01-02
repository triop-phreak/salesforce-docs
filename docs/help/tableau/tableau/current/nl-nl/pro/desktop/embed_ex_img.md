---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee1c5c9d5a84efd1d87aa369669a4f589d7ec721fc5d5faa64dd6625724b5ba3
title: Afbeeldingen van Tableau Server-weergaven insluiten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54b7321c7ed0125e7ac7fb094258b2d43257b3ae4abcff2ff51792a9b92ce1ab
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Afbeeldingen van Tableau Server-weergaven insluiten

Naast het insluiten van een weergave in een tag `<script>` of `<iframe>` kunt u de weergave ook als afbeelding insluiten. Wanneer u een afbeelding insluit, is de weergave niet interactief. De afbeelding wordt echter wel bijgewerkt telkens wanneer de pagina volledig opnieuw wordt geladen, zodat de nieuwste data wordt weergegeven.

**Opmerking:** deze aanpak werkt alleen als gebruikers die toegang hebben tot de ingesloten afbeelding een actieve webbrowsersessie met Tableau Server open hebben en automatisch zijn aangemeld via Active Directory.

1. Navigeer naar de pagina waar u de afbeelding wilt insluiten.
2. Bewerk de pagina, voeg een tag `<img>` toe waarbij de bron de URL is die u krijgt wanneer u in een weergave op Delen klikt en klik vervolgens op Link kopiëren. Bijvoorbeeld:
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">