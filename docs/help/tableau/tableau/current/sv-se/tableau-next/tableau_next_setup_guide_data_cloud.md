---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15361f93187c2c21c6875eeb439603b0b1add7b5f2c8e3a8b2f05a0d392c4229
title: "Steg 6: Anslut till, omvandla och harmonisera data i Data Cloud"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e45e387bbf684de28758663250a10e490152e50c87d272f6ddeda9055badd59
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 6: Anslut till, omvandla och harmonisera data i Data Cloud

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Vem utför det här steget?** Alla användare med behörigheten Data Cloud-arkitekt.

**Om det här steget:** Tableau Next förlitar sig på data i Data Cloud. Innan du kan använda alla funktioner i Tableau Next behöver du data att arbeta med. De här stegen behöver dock inte utföras som en del av konfigurationen.

**Obs!** Data Cloud är en komplex och kraftfull produkt. Eftersom Data Cloud och Tableau Next inte fungerar utan data i Data Cloud visas de allmänna stegen för att lägga till data i Data Cloud. Informationen på den här sidan är bara övergripande och räcker inte för att genomföra implementeringen. Den mer detaljerade dokumentationen innehåller fullständig information och alla steg.

### Hämta data till Data Cloud

**Varför:** För att komma igång med Data Cloud ansluter du en datakälla. Under datainhämtningen hämtas data till Data Cloud i ursprunglig form och lagras i ett datasjöobjekt (DLO).

Så här går det till

1. [Planera Data Cloud-strategin](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm) (på engelska).
2. [Anslut data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) (på engelska).

Läs mer: [Förstå Salesforce- och Data Cloud-termer](https://help.tableau.com/current/online/sv-se/tableau_next_sf_datacloud_terms.htm)

### Konfigurera datamodellobjekt (DMO)

**Varför:** Skapa, visa och hantera datamodellobjekt. Datamodellobjekt är grundläggande i Data Cloud. Bekanta dig med de definitioner, begrepp och resurser som rör datamodellobjekt innan du skapar eller arbetar med dem.

Så här går det till

1. [Förbered och modellera data](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm) (på engelska).
2. [Skapa, visa och hantera datamodellobjekt](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm) (på engelska).

## Skapa en semantisk modell

**Varför:** Tableau-semantik är ett nytt Data Cloud-lager där du definierar, styr och skickar frågor om alla affärsmätvärden. Tableau-semantik ligger ovanpå Data Cloud-datakällorna och driver alla förbrukningsåtgärder som hämtar data från Data Cloud. Funktionen används på alla datakällor som du ansluter till eller hämtar till Data Cloud och fungerar som den enda ”sanningskällan” för alla förbrukningslager.

Så här går det till

1. Klicka på **Ny modell** på fliken Semantiskt lager i Data Cloud.
2. Välj **Börja med en ny modell** och klicka sedan på **Nästa**.
3. Välj dataobjekt för den semantiska modellen.
4. Avmarkera alla fält som du inte vill inkludera i den semantiska modellen.
5. Klicka på **Nästa** och ange sedan modellinformationen.
6. Ge modellen ett beskrivande namn samt ett API-namn och ange en beskrivning om du vill. Du kan inte ändra API-namnet när modellen väl har skapats.
7. Klicka på **Skapa**.
8. När modellen har skapats kan du lägga till dataobjekt och ändra definitionerna.

Läs mer: [Skapa en semantisk modell i Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## Aktivera beredskap för en analysagent (på engelska)

**Varför:** Valfritt, men krävs för Concierge. Utför den här uppgiften för att kontrollera modellens beredskap och markera den som mogen och redo att användas av analysagenten.

Så här går det till

1. Välj relevant semantisk modell på fliken Semantiskt lager i Data Cloud genom att klicka på dess namn.
2. I den semantiska modellbyggaren klickar du på urklippsikonen ![En urklippsikon.](/tableau/current/sv-se/tableau-next/sv-se/Img/TabNext_Analytics_Agent_Readiness.png). Skärmen Beredskap för analysagent öppnas.
3. Läs varje punkt på checklistan. Utifrån din egen bedömning markerar du rutan för varje objekt för att bekräfta att den semantiska modellen uppfyller de rekommenderade kraven.
4. Först när alla rutor har markerats aktiveras knappen Aktivera.
5. I den semantiska modellbyggaren visas ett verktygstips som talar om att en analysagent har tillåtelse att besvara frågor baserat på den här semantiska modellen.

Läs mer: [Aktivera beredskap för en analysagent](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm) (på engelska)

## Du är klar!

Grattis! Du har hämtat data till Data Cloud, konfigurerat ett datamodellobjekt och skapat en semantisk modell för att sätta data i rätt sammanhang.

_Fortsätt till_ [Steg 7: Bygg ut Tableau Next](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_build.htm)

## Resurser

- [Ansluta data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) (på engelska) i Data Cloud
- Video: [Snabbstartsguide för Data Cloud](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..) (på engelska)
- Trailhead: [Konfigurera Data Cloud för systemadministratörer](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins) (på engelska)
- [Komma igång med Data Cloud (på engelska)](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Begränsningar och riktlinjer för Data Cloud (på engelska)](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [Navigera i konfigurationen](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour) (på engelska)
- Arbetsblad: [Checklista och överväganden för Data Cloud](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (pdf) (på engelska)

- [Data Cloud: Kopplingar och integreringar](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (fullständig lista över inbyggda kopplingar, kopplingstjänster, integreringar och företagsdata) (på engelska)
- [Konfigurera och underhålla Data Cloud (på engelska)](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)