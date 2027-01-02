---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac81e8a59f4030be7b88dd4c7e569cc8299b295b2574f755125696200198cdcf
title: Ange språk för mejlinbjudningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/email_language.md
canonical_url: https://help.tableau.com/current/online/sv-se/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74b9f9e1b4821ef74acc66fc119a88e7b1368aed2b7f6f16e85be4ca12ff9733
description: Set the default language for invitation emails.
---
[Hoppa till huvudinnehåll](#main-content)

# Ange språk för mejlinbjudningar

Du kan ställa in standardspråk för platsinbjudningar via mejl, så kallade välkomstmeddelanden, som skickas till nya användare när du lägger till dem på en Tableau Cloud-plats eller Tableau Cloud Manager-klient (TCM).Ange ett enda språk för aviseringar om mejlinbjudningar eller ange ett språk per användare via Tableau REST API eller TCM REST API.

## Metod 1: Konfigurera standardspråk på platsnivå (endast Tableau Cloud)

Med inställningen Mejlspråk på platsnivå kommer alla aviseringar om platsinbjudningar via mejl på ett förutsägbart språk.Nya aviseringar om platsinbjudningar använder standardspråket för alla användare som inte har ett enskilt språk konfigurerat (alla nya användare).Om inget standardspråk har angetts skickas aviseringar om användarens mejlinbjudning på engelska (USA).

1. Logga in på [Tableau Cloud](https://online.tableau.com/) som platsadministratör.
2. Gå till Inställningar i den vänstra navigeringsrutan och bläddra till Mejlspråk.
3. I listrutemenyn Språk väljer du det språk du vill använda för aviseringar om platsinbjudningar via mejl.
4. Klicka på Spara.

## Metod 2: Konfigurera språk för användaren

Med den här metoden kan du konfigurera språket för individuella användare, till exempel medlemmar i ett regionalt team.Om inget språk har angetts för användaren skickas aviseringar om användarens mejlinbjudning på engelska (USA).

### Tableau Cloud

Som platsadministratör kan du använda Tableau REST API för att ställa in språket för en viss användare.Ett språk som konfigurerats på det här sättet åsidosätter inställningen Mejlspråk på platsnivå för den användarens aviseringar om mejlinbjudningar.

Mer information finns i avsnitten om metoderna [Lägg till användare på en plats](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) eller [Uppdatera användare](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_users_and_groups.htm#update_user) (på engelska).

### Tableau Cloud Manager (TCM)

Som molnadministratör kan du använda TCM REST API för att ställa in språket för en viss användare på klienten och platsen.När du ställer in språket för TCM-användaren (molnadministratören) ställer du även in språket för avisering om mejlinbjudningar på klientnivå.När du ställer in språket för en platsanvändare ställer det även in språket för aviseringar om mejlinbjudningar på platsnivå, vilket åsidosätter den standardinställning för Mejlspråk på platsnivå som kan ha angetts.

Mer information finns i avsnitten om metoderna [Lägg till klientanvändare](https://help.tableau.com/current/api/cloud-manager/sv-se/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) och [Uppdatera klientanvändare](https://help.tableau.com/current/api/cloud-manager/sv-se/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole) (på engelska).