---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdd6ec44b9414906061cac3369468c6c825408141a7f3c1d4f6fc26d08e2a1f9
title: Synkronisera alla Active Directory-grupper enligt ett schema
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4dad3061ec52c8ffd107541e53114efd74679da20067db47385d6834a20f884
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[Hoppa till huvudinnehåll](#main-content)

# Synkronisera alla Active Directory-grupper enligt ett schema

När du har importerat Active Directory-grupper i Tableau Serverkan du se till att de förblir synkroniserade i Tableau Server genom att ställa in ett schema. Du kan även synkronisera alla Active Directory-grupper på servern på begäran, när som helst. Inställningen lägsta platsroll för gruppen tillämpas när användarna är synkroniserade.

**Obs!** Tableau Server konfigurerad med LDAP-identitetsregister motsvarar Active Directory när det gäller synkronisering av användare och grupper. Funktioner för Active Directory-synkronisering i Tableau Server fungerar smidigt med korrekt konfigurerade LDAP-lösningar.

Från och med version 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3 och 2023.1 kan du ange en maximal tidsgräns som begränsar hur lång tid en schemalagd gruppsynkronisering får pågå innan den avbryts. Standardvärdet är 4 timmar. Mer information finns i [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync).

## 1 Ställ in en lägsta platsroll för synkronisering

Klicka på Grupper på en plats. Välj en grupp och klicka sedan på Åtgärder\> Lägsta platsroll. Välj minsta platsroll och klicka sedan på Ändra platsroll. Server- och platsadministratörer kan ställa in lägsta platsroll för gruppanvändare som ska tillämpas under Active Directory-synkronisering. Om du inte anger en lägsta platsroll läggs nya användare till som olicensierade.

![En listrutemeny med alternativ för att ändra en platsroll för en grupp.](/tableau/current/sv-se/server-linux/sv-se/Img/qs_adsync_1.png)

Synkronisering kan höja en användares platsroll, men kommer aldrig att sänka en användares platsroll.

## 2 Ställ in schemat

Serveradministratörer kan aktivera synkronisering för alla Active Directory-grupper på fliken Allmänt på sidan Inställningar för servern. Aktivera synkronisering, välj frekvensinställningar och klicka sedan på Spara.

![Ett formulär med alternativ för att konfigurera Active Directory-synkronisering enligt ett regelbundet schema.](/tableau/current/sv-se/server-linux/sv-se/Img/qs_adsync_2.png)

Alla Active Directory-grupper på servern synkroniseras enligt samma schema.

## 3 Kör synkronisering vid begäran (valfritt)

Klicka på Synkronisera alla grupper på fliken Allmänt på sidan Inställningar om du vill synkronisera alla Active Directory-grupper på Tableau Server omedelbart. Klicka på den här knappen när som helst för att säkerställa att nya användare och ändringar återspeglas i alla Active Directory-grupper på servern.

![Ett formulär med inställningsalternativ för Active Directory-synkronisering, inklusive alternativet att synkronisera alla grupper.](/tableau/current/sv-se/server-linux/sv-se/Img/qs_adsync_3.png)

Klicka på Synkronisera alla grupper för att synkronisera alla Active Directory-grupper på servern utan ett schema.

## 4 Visa status för synkroniseringsuppgifter

Server- och platsadministratörer kan se resultatet av Active Directory-synkroniseringsjobb i den administrativa vyn **Bakgrundsaktiviteter för icke-extrakt**. Klicka på Statuspå servern eller på en plats. Klicka på Bakgrundsuppgifter för icke-extrakt under Analys och filtrera på aktiviteterna Ställ synkronisering av Active Directory-grupper i kö och Synkronisera Active Directory-grupp .

![Fönstret Serverstatus, som visar bakgrundsuppgifter som körs på servern.](/tableau/current/sv-se/server-linux/sv-se/Img/groups_adsync_viewtasks.png)

**Ställ synkronisering av Active Directory-grupper i kö** ställer uppgifterna för **Synkronisera Active Directory-grupp** i kö.