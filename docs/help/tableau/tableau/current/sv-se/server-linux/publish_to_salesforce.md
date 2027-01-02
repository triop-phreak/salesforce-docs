---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a09071cabc3779a82f0a8348b5fcfbcdaebc7ebd0f7b8ad1a3cec5569ebbcd6
title: Publicera vyer till Salesforce
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fc66aa9e3ac3b664910116eafc4ea28247a851d259bd2d4f271f1b743c5a8e6
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Publicera vyer till Salesforce

Vyer kan föras över från Tableau Cloud eller Tableau Server direkt till ett Salesforce-ekosystem genom att de publiceras till en CRM Analytics-app eller Salesforce Lightning-sida.

Du hittar mer information i [Publicera Tableau-innehåll till CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5) i hjälpen för Salesforce.

## Förutsättningar

Se en komplett lista över [förutsättningar](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5) i Salesforce hjälpsektion, inklusive nödvändiga licenser, kontoinställningar och behörigheter.

## Publicera en vy till Salesforce

Välj en eller flera vyer, inklusive instrumentpaneler, blad och berättelser. Välj sedan en destination från en lista med CRM Analytics-appar som du har åtkomst till att redigera eller hantera.

1. Välj den vy som ska publiceras till Salesforce.

**Obs!** Du kan välja maximalt 25 vyer samtidigt för att publicera till Salesforce.

3. Välj Publicera till Salesforce för Åtgärder.
4. Välj inloggningsuppgifterna till Salesforce som du vill använda för publicering.
5. Välj destinationsappen du vill publicera till. Du kan endast se appar som du kan redigera eller hantera som den inloggade Salesforce-användaren.
  
![Dialogrutan Publicera till Salesforce visar listan över appar som kan väljas.](/tableau/current/sv-se/server-linux/sv-se/Img/publish-to-salesforce-dialog.png)  
9. Klicka på Publicera.

## Vem kan se den publicerade vyn i Salesforce?

När en vy publiceras till Salesforce kan alla med åtkomst till den valda CRM Analytics-appen eller Lightning-sidan se att innehållet finns. Dock kan bara de som är inloggade med befintliga Tableau-behörigheter se vyn.