---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 655b92adc060f20b21771ad30727ab4555c2d9312bfa9faee544aa56666679d6
title: "Snabbstart: uppdatera extrakt i ett schema"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/current/server/sv-se/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7c505829017f94c571eefcebee36c343044f5fa32ba10f3e132c8446fb3f7c5
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Hoppa till huvudinnehåll](#main-content)

# Snabbstart: uppdatera extrakt i ett schema

För publicerade arbetsböcker som ansluter till dataextrakt kan du konfigurera servern för att uppdatera extrakten enligt ett återkommande schema så att alla arbetsböcker som är anslutna till dem alltid visar de mest aktuella data.

Om du vill schemalägga uppdateringar måste du ha administratörs- eller dataägarbehörighet.

**Obs!** Ämnet gäller extrakt som publicerats på Tableau Server. För Tableau Cloud beror hur extrakt uppdateras på de underliggande data som de ansluter till. Läs mer i [Hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm).

## 1 Ställa in ett schema på servern

Logga in på servern, gå till sidan Scheman och klicka på **Nytt schema**.

![En lista över schemalagda extraktuppdateringar.](/tableau/current/sv-se/server/sv-se/Img/refresh_extracts1.png)

Tabell innehåller några uppdateringsscheman. Du skapar alla eventuella ytterligare scheman.

## 2 Aktivera schemalagda extraktuppdateringar och felmeddelanden per e-post

Som server- eller platsadministratör kan du aktivera scheman samt e-postmeddelanden när extraktuppdateringar misslyckas.

Välj Inställningar och gå till sidan Allmänt.

- Under E-postmeddelande väljer du Skicka e-post till ägare till datakällor och arbetsböcker när schemalagda uppdateringar misslyckas.
- Under Inbäddade inloggningsuppgifter markerar du båda kryssrutorna för att låta utgivare bädda in inloggningsuppgifter och schemalägga extraktuppdateringar.
    
    ![Allmänna inställningar med kryssrutor för e-postmeddelanden och inbäddade inloggningsuppgifter.](/tableau/current/sv-se/server/sv-se/Img/refresh_extracts2.png)

## 3 Publicera en arbetsbok med ett extrakt

Välj **Server** > **Publish Workbook** i Tableau Desktop. Logga in på servern om du inte redan är inloggad. I dialogrutan **Publicera arbetsboken till Tableau Server** klickar du på **Scheman och autentisering**. Välj schemat i listan under **Extraktschema**.

![Ett formulär för att publicera en arbetsbok till Tableau Server, med alternativ för att ställa in ett uppdateringsschema.](/tableau/current/sv-se/server/sv-se/Img/refresh_extracts3.png)

Om ursprungliga data kräver autentisering måste du också välja hur du vill att personer ska få åtkomst.

## 4 Övervaka uppdateringsprestanda

Du kan övervaka schemalagda aktiviteter genom att visa **Bakgrundsaktiviteter för extrakt** på sidan **Status**.

![En lista över serverstatusobjekt, inklusive bakgrundsuppgifter för extrakt.](/tableau/current/sv-se/server/sv-se/Img/refresh_extracts4.png)