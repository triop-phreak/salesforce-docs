---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edb841d34c4c9795fa0cbc3be7ad704414a03e0b342984a7a6676b1057c61049
title: "Snabbstart: uppdatera extrakt i ett schema"
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60a5be08ff7ac9323a42aa5b611fd265a0f31ee30fc1c2e075cf279da5eeec19
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Hoppa till huvudinnehåll](#main-content)

# Snabbstart: uppdatera extrakt i ett schema

För publicerade arbetsböcker som ansluter till dataextrakt kan du konfigurera servern för att uppdatera extrakten enligt ett återkommande schema så att alla arbetsböcker som är anslutna till dem alltid visar de mest aktuella data.

Om du vill schemalägga uppdateringar måste du ha administratörs- eller dataägarbehörighet.

**Obs!** Ämnet gäller extrakt som publicerats på Tableau Server. För Tableau Cloud beror hur extrakt uppdateras på de underliggande data som de ansluter till. Läs mer i [Hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm).

## 1 Ställa in ett schema på servern

Logga in på servern, gå till sidan Scheman och klicka på **Nytt schema**.

![En lista över schemalagda extraktuppdateringar.](/tableau/next/sv-se/server/sv-se/Img/refresh_extracts1.png)

Tabell innehåller några uppdateringsscheman. Du skapar alla eventuella ytterligare scheman.

## 2 Aktivera schemalagda extraktuppdateringar och felmeddelanden per e-post

Som server- eller platsadministratör kan du aktivera scheman samt e-postmeddelanden när extraktuppdateringar misslyckas.

Välj Inställningar och gå till sidan Allmänt.

- Under E-postmeddelande väljer du Skicka e-post till ägare till datakällor och arbetsböcker när schemalagda uppdateringar misslyckas.
- Under Inbäddade inloggningsuppgifter markerar du båda kryssrutorna för att låta utgivare bädda in inloggningsuppgifter och schemalägga extraktuppdateringar.
    
    ![Allmänna inställningar med kryssrutor för e-postmeddelanden och inbäddade inloggningsuppgifter.](/tableau/next/sv-se/server/sv-se/Img/refresh_extracts2.png)

## 3 Publicera en arbetsbok med ett extrakt

Välj **Server** > **Publish Workbook** i Tableau Desktop. Logga in på servern om du inte redan är inloggad. I dialogrutan **Publicera arbetsboken till Tableau Server** klickar du på **Scheman och autentisering**. Välj schemat i listan under **Extraktschema**.

![Ett formulär för att publicera en arbetsbok till Tableau Server, med alternativ för att ställa in ett uppdateringsschema.](/tableau/next/sv-se/server/sv-se/Img/refresh_extracts3.png)

Om ursprungliga data kräver autentisering måste du också välja hur du vill att personer ska få åtkomst.

## 4 Övervaka uppdateringsprestanda

Du kan övervaka schemalagda aktiviteter genom att visa **Bakgrundsaktiviteter för extrakt** på sidan **Status**.

![En lista över serverstatusobjekt, inklusive bakgrundsuppgifter för extrakt.](/tableau/next/sv-se/server/sv-se/Img/refresh_extracts4.png)