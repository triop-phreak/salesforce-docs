---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3201e004ad5a569771cb3abfeeff8181bb8fb41ff6da8c25ad9ce4574035fba3
title: Publicera med Data Connect
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/sv-se/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10f3537a71cce7dcf4e70df051d70f05fd4fb3d39ae639eb4c2c743dd54f3f50
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Publicera med Data Connect

Från och med september 2025 är Tableau Data Connect inte längre tillgängligt för nya driftsättningar. Vi rekommenderar att befintliga kunder migrerar sina Data Connect-driftsättningar till [Privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_migrate_from_bridge.htm) eller [Tableau Bridge](https://help.tableau.com/current/online/sv-se/data_fresh_sync_section.htm). Data Connect kommer att fasas ut i framtiden.

Data Connect är en produkt som hanteras av platsadministratörer. Men den kan i sin tur hantera frågor för alla användare på en Tableau Cloud-plats. Creator-användare som publicerar innehåll måste ha några saker i åtanke när de ansluter till privata nätverksdata med Data Connect. Dessa punkter beskrivs nedan. Explorer- och Viewer-användare kommer att använda Data Connect, men kommer till stor del att vara omedvetna om huruvida produkten används eller inte.

## Databasanslutning

Data Connect driftsätter Bridge-klienten som hanterar databasfrågor. Bridge-klienterna som används i Data Connect är enskilda driftsättningar av Tableau Bridge på Linux för behållare. Därför har Data Connect stöd för alla databasanslutningar och databasautentiseringsmönster som Tableau Bridge på Linux för behållare har stöd för. Mer information finns i [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

Data Connect har stöd för både live-och extraktdatakällor.

Data Connect har endast stöd för databasdrivrutiner som är byggda för Linux. Drivrutinerna måste inkluderas i basavbildningen som platsadministratörer konfigurerar under konfigurationen av Data Connect.

## Använda Data Connect för att fråga privata data

Creator-användare som behöver ansluta till privata nätverksdata med Data Connect [följer samma process för att ansluta till data](https://help.tableau.com/current/pro/desktop/sv-se/basicconnectoverview.htm) med Tableau Desktop och publicera dem i Tableau Cloud. Det finns ytterligare två steg som krävs för att hålla dessa data uppdaterade med Data Connect:

- När du konfigurerar Data Connect skapar platsadministratörer pooler. Pooler definierar databasdomänerna som kommer att använda Data Connect. Frågor till den databasdomänen skickas till Bridge-klienten i Data Connect.
- (Endast publicerade datakällor) Ägare av datakällor måste vidta ytterligare en åtgärd för varje datakälla efter att ha publicerat den i Tableau Cloud för att använda Data Connect.

Efter att en datakälla har publicerats kan du rotera inloggningsuppgifterna för den datakällan och uppdatera andra aspekter av anslutningsinformationen. Se [Uppdatera information om Bridge-anslutning](https://help.tableau.com/current/online/sv-se/to_sync_client_settings.htm).

- **Använda inbäddade datakällor**: Data Connect har stöd för frågor efter inbäddade datakällor. Det finns många fördelar med att använda publicerade datakällor för att skala centraliserade datakällor. Mer information finns i [Använda inbäddade datakällor](https://help.tableau.com/current/online/sv-se/to_bridge_eds.htm).
- **Skapa uppdateringsscheman**: Med Data Connect kan du schemalägga uppdateringar av extraktdata regelbundet. Mer information finns i [Konfigurera ett uppdateringsschema för ett privat nätverk](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm).
- **Hantera e-postaviseringar**: Om det har aktiverats av platsadministratören får du e-postaviseringar om uppdateringsfel för alla datakällor som du är ägare till. När uppdateringar av dina datakällor hanteras av Data Connect kommer typen av aviseringar som du får, när du får dem, och de aviseringar som du kan konfigurera skilja sig åt från Tableau Cloud-aviseringar. Se [Hantera e-postvarningar för Bridge.](https://help.tableau.com/current/online/sv-se/to_bridge_eds.htm)

## Felsöka fel från enskilda frågor

Enskilda jobb hanteras av Bridge-klienten i Data Connect. Vilka felsökningssteg som krävs för att fastställa den underliggande orsaken varierar beroende på användarscenariot.

Platsadministratörer har tillgång till data om alla uppdateringsjobb som hanteras av Data Connect. Mer information om åtkomst till dessa data finns i [Övervaka frågetillstånd i Data Connect](https://help.tableau.com/current/online/sv-se/data_connect_admin.htm#Monitori).

Datakällan för jobbprestanda i Admin Insights är särskilt användbar för att identifiera om problem ofta uppstår i samma databas eller samma Data Connect-agent.

Om en nod inte skulle fungera som den ska kan Bridge-klienterna och de frågor de kör misslyckas. Mer information om att felsöka nodtillstånd finns i [Felsöka tjänstinitiering och tillstånd](https://help.tableau.com/current/online/sv-se/data_connect_admin.htm#Troubles).

### Fel i livefrågor

Fel i livefrågor uppstår när en användare öppnar en instrumentpanel med en livedatakälla som är konfigurerad att använda Data Connect. De här felen indikerar att det finns ett problem med anslutningen till databasen. Mer information om vanliga felsökningssteg finns i [Identifiera orsakerna till problem med livefrågor](https://help.tableau.com/current/online/sv-se/to_bridge_troubleshoot.htm#livequery).

### Misslyckade extraktuppdateringar

Datakällans ägare får e-postaviseringar om en extraktuppdatering skulle misslyckas. Sådana e-postaviseringar kommer att innehålla felmeddelanden som kan underlätta felsökningen av problemet. Mer information om hur datakällsägare kan felsöka sina jobb finns i [Identifiera orsakerna till problem med schemalagda uppdateringar](https://help.tableau.com/current/online/sv-se/to_bridge_troubleshoot.htm#refresh).