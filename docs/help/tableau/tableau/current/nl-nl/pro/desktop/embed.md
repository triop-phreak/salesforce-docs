---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 762a22bc842396a7d4aae03039b391e10731ff0e0c86d29a78edf4dc9872b136
title: Weergaven insluiten in webpagina’s
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/embed.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/embed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b69ef7426652970c71216f8bcb31114518e5af575c5e1b0caadb212e6fe37baf
description: Copy the embed code to embed Tableau views into webpages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaven insluiten in webpagina’s

> [!TIP]
> 
> De insluitcode voor Tableau Server 2022.3 en hoger en Tableau Cloud is gewijzigd om de Embedding API v3 te gebruiken. Dit onderwerp bevat basisinformatie over hoe u aan de slag kunt gaan met insluitingen. Zie de [hulpsectie van de Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/nl-nl/index.html) voor uitgebreide richtlijnen over het insluiten van Tableau-weergaven. Zie [Migreren vanuit de Embedding JSAPI v1 of v2 naar de Embedding API v3](https://github.com/tableau/embedding-api-v3-guide/blob/main/README.md) voor informatie over het overschakelen vanuit een oudere versie van de Embedding API.

U kunt interactieve Tableau-weergaven insluiten in webpagina's, blogs, wikipagina's, webtoepassingen en intranetportals. Ingesloten weergaven worden bijgewerkt wanneer de onderliggende data verandert of wanneer de bijbehorende werkmappen worden bijgewerkt in Tableau Server of Tableau Cloud.

Voor ingesloten weergaven gelden dezelfde licentie- en machtigingsbeperkingen als in Tableau Server en Tableau Cloud. Om een Tableau-weergave te kunnen bekijken die in een webpagina is ingesloten, moet de persoon die de weergave opent ook een account hebben op de Tableau-site waarvan de weergave is ingesloten. Zie [Verificatie en ingesloten weergaven](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_auth.html) voor meer informatie.

Een uitzondering op de accountbeperking komt voor als uw organisatie een kerngebaseerde licentie in Tableau Server gebruikt met een gastaccount. Hierdoor kunnen mensen Tableau-weergaven bekijken en gebruiken die in webpagina's zijn ingesloten, zonder dat ze zich bij de server hoeven aan te melden. Neem contact op met uw Tableau-beheerder om te controleren of de gastgebruiker is ingeschakeld voor uw Tableau-site.

**Opmerking:** uw Tableau-beheerder kan de sites waar insluiting is toegestaan, beperken of insluiting volledig uitschakelen. Als uw ingesloten weergave niet wordt geladen, neem dan contact op met uw beheerder om te controleren of de site waarop u de statistiek hebt ingesloten wel op de toelatingslijst voor insluitingen staat. Zie [Tableau Site-instellingen voor insluiten](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_site.html) voor meer informatie.

## De insluitcode kopiëren

De eenvoudigste manier om een weergave in te sluiten, is door de insluitcode van Tableau Server of Tableau Cloud te kopiëren. U kunt deze code openen via het dialoogvenster Delen in een weergave.

1. Klik met een weergave geopend op de knop Delen in de werkbalk.
    
    ![Weergavewerkbalk](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/shareview_menu.png)
2. Klik op Insluitcode kopiëren en plak de code vervolgens in uw webpagina. Om uw ingesloten weergave aan te passen, gebruikt u de opties die u in de [Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/nl-nl/index.html) vindt.
    
    ![Cope r](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/share_embed_code.png)

## De Embedding API gebruiken

Om de basis-insluitcode die u hebt gekopieerd uit het dialoogvenster Delen te wijzigen of om aangepaste ingesloten toepassingen te maken, gebruikt u de [Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/nl-nl/index.html). Met de API kunt u eenmalige aanmelding (SSO) inschakelen voor ingesloten inhoud en de toegang van gebruikers tot data met Tableau-verbonden apps aanpassen en beheren, werkbalkopties beheren, filters toepassen, acties voor gebeurtenissen activeren, ingesloten webauthoring inschakelen en meer.