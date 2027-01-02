---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89fb319737bc9a4637334fb096056681b36176f1bb7b5ff337ac946539ddc829
title: Felsöka SAML
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml_trouble.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8357bf8f932c7b100501e24391e488f28c34e7e70a82ef52f2d08c4998256b6e
description: Troubleshoot SAML authentication issues in Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka SAML

Det här ämnet innehåller information om hur du löser problem som kan uppstå när SAML-autentisering konfigureras.

## Obligatoriska bekräftelser och metadata mappas inte korrekt

De flesta problem uppstår eftersom metadata som importeras från IdP eller bekräftelsenamn som anges inte matchar motsvarande IdP-attribut.Börja felsöka SAML-problem genom att kontrollera att informationen som visas i steg 1–5 i Tableau Cloud eller för sidan Autentisering i steg 1–4 i TCM matchar SAML-konfigurationsinställningarna för IdP.

Tableau Cloud eller TCM kräver IdP-kontrollen som innehåller användarnamnet.Utöver att kontrollera steg 2–5 i Tableau Cloud eller steg 2–4 i TCM ska du se till att användarnas användarnamn stämmer överens hos Tableau Cloud och identitetsprovidern.

## Identitetsprovidern visar inte inloggningssidan

En användare anger sitt användarnamn på inloggningssidan för Tableau Cloud eller TCM. Tableau omdirigerar begäran till identitetsprovidern (IdP), men IdP returnerar inte SAML-inloggningssidan.Orsakerna till att IdP inte kan returnera inloggningssidan kan vara följande:

- Service-URL:en för enkel inloggning är ogiltig.
    
    Kontrollera att fältet för service-URL:en för enkel inloggning visar rätt URL när du importerar IdP-metadata.
- IdP känner inte igen den autentiseringsbegäran som mottagits.
    
    Till exempel kan enhets-ID:t för Tableau Cloud eller TCM vara felaktigt.Detta kan inträffa om SAML-konfigurationsinställningarna på sidan Autentisering är skadade eller har ändrats av misstag.

Åtgärda detta genom att upprepa steg 1–2 av SAML-konfigurationen:

1. Logga in på ditt IdP-konto och exportera IdP-metadata.
2. Gör något av följande:
    
    - Logga in i Tableau Cloud, gå till Inställningar > sidan Autentisering, klicka på menyn Åtgärder bredvid autentiseringskonfigurationen och välj Redigera.Återimportera och ladda upp metadata på sidan Redigera konfiguration i steg 2.
    - Logga in i TCM, gå till Inställningar > sidan Autentisering och klicka på listrutan Konfiguration (obligatoriskt) under SAML-autentiseringstypen.Återimportera och ladda upp metadata i steg 2.

## Inget händer efter inloggning på IdP

Om en användare tillhandahåller felaktiga referenser på IdP-inloggningssidan eller om användaren inte har behörighet att använda SAML, ger vissa IdP:er inte tillbaka kontrollen till Tableau när autentiseringen misslyckas.

På sidan Användare i Tableau Cloud kan du se om en användare är auktoriserad för SAML-autentisering.

![](/tableau/current/sv-se/online/sv-se/Img/saml_site_troubleshoot1.png)

## Fältet Fullständigt namn visar användarnas e-postadresser

För SAML-platser fylls fältet Fullständigt namn automatiskt i med e-postadressen om bekräftelserna för för- och efternamn eller fullständigt namn inte anges i steg 3.Kartattribut för SAML-inställningarna på sidan Autentisering.

## Det går inte att autentisera användare när enkel inloggning används

SAML-autentisering sker utanför Tableau, så det kan vara svårt att felsöka autentiseringsproblem.Inloggningsförsök loggas dock av Tableau Cloud.Du kan skapa en ögonblicksbild av loggfiler och använda dem när du ska felsöka problem.

Om en användare har problem med att autentiseras på Tableau Cloud bör du granska loggfilen för att säkerställa att attributvärdena för -användarnamn som returneras av identitetsprovidern stämmer överens med användarnas -användarnamn.

För att ladda ner loggfilen:

1. Logga in i Tableau Cloud eller TCM.
2. Gå till Inställningar > sidan Autentisering och gör något av följande:
    
    - I Tableau Cloud, klicka på menyn Åtgärder bredvid autentiseringskonfigurationen och välj Redigera.I steg 7.Testa konfiguration, under Felsök SAML, klickar du på knappen Ladda ner logg.
    - I TCM, klicka på listrutan Konfiguration (obligatoriskt) under SAML-autentiseringstypen.I steg 6.Testa konfiguration, under Felsök SAML, klickar du på knappen Ladda ner logg.

## Logga in via kommandoradsverktyg

SAML används inte för autentisering när du loggar in i Tableau Cloud med hjälp av [tabcmd](https://help.tableau.com/current/online/sv-se/tabcmd.htm), även om Tableau Cloud är konfigurerad att använda SAML.Det här verktyget kräver personliga åtkomsttoken.