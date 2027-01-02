---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4ce4d75d31c42d7e42664ab47df2c97f3edc7e5221279105a14d89fadc6b078
title: Kommentera på vyer
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/comment.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25966b35f8cb406f2651b58a3fc05b0a94b2180e120aa32e577b8380145480f0
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Kommentera på vyer

Med kommentarer kan du dela en konversation om dataidentifieringar med andra Tableau Server- eller Tableau Cloud-användare.

**Tips:** Om du vill behålla kommentarer när du publicerar om en arbetsbok måste du använda samma arbetsbok och visningsnamn.

## Lägga till kommentarer

1. Klicka på kommentarsknappen i verktygsfältet ovanför en vy.
    
    ![Verktygsfält med markören över ikonen för att lägga till eller visa kommentarer.](/tableau/next/sv-se/pro/desktop/sv-se/Img/comment_toolbar_highlight.png)
2. Skriv dina kommentarer i rutan Kommentarer till höger.
3. Om du vill meddela andra om kommentaren inkluderar du ett @-omnämnande. Sökningen av @omnämnanden visar högst tio användare i bokstavsordning. Om du har svårt att hitta någon kan du försöka söka efter ett användarnamn i stället för ett visningsnamn, till exempel jjohnson i stället för Jane Johnson.
    
    ![Ett fält för att lägga till namnet på en person som ska nämnas i en kommentar.](/tableau/next/sv-se/pro/desktop/sv-se/Img/comment_mention.png)
4. Om du har filtrerat vyn klickar du på ikonen för ögonblicksbild ![Ikon för ögonblicksbild av kommentar som visar ett stapeldiagram med ett gem i hörnet.](/tableau/next/sv-se/pro/desktop/sv-se/Img/comment_snapshot_icon.png) för att dela en interaktiv bild som framhäver de data du beskriver.
    
    **Obs!** Ikonen för ögonblicksbild visas inte om en vy är [användarfiltrerad](https://help.tableau.com/v0.0/pro/desktop/sv-se/publish_userfilters.htm) och skyddar säkra data.
5. Klicka på Posta.
    
    ![Ruta med en kommentarstråd mellan två användare om datapunkter i ett stapeldiagram.](/tableau/next/sv-se/pro/desktop/sv-se/Img/comments_pane.png)
6. Om du vill filtrera en vy och se en ögonblicksbild av data i detalj, håll muspekaren över miniatyrbilden och klicka på Visa.
    
    ![Ruta med ögonblicksbild av kommentar om ett stapeldiagram.](/tableau/next/sv-se/pro/desktop/sv-se/Img/comments_pane_view_snapshot.png)
    
    Personen du nämnde får ett meddelande om din kommentar. Meddelanden kan komma med e-post, i Tableaus meddelandecenter inuti appar eller i Tableau för Slack-appen om platsen är ansluten till en Slack-arbetsyta. Du hittar mer information i [Hantera kontoinställningar](https://help.tableau.com/v0.0/pro/desktop/sv-se/useracct.htm "#change-notification-settings") och [Ta emot meddelanden, söka och dela med Tableau-appen för Slack](https://help.tableau.com/v0.0/pro/desktop/sv-se/slack_tableau.htm).

## Ta bort kommentarer

Om en kommentar är överflödig eller felaktig kan du snabbt ta bort den. Klicka bara på krysset (X) i det övre högra hörnet.

![Kommentar med X-ikon för att ta bort den framhävda kommentaren.](/tableau/next/sv-se/pro/desktop/sv-se/Img/comment_delete.png)

Du kan ta bort en kommentar om du har skapat den, är innehållsägare, är projektledare med en lämplig platsroll eller är administratör. Information om vilka platsroller som krävs för fullständig åtkomst till projektledare finns i [Administration på projektnivå](https://help.tableau.com/current/online/sv-se/projects.htm#project-admin "Länken öppnar artikeln i en ny webbläsarflik.") i Tableau Cloud-hjälpen.