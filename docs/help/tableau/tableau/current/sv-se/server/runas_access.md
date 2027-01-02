---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad07020066af24fea5dd5a40e5413a8b2f1a3b24d942f11fa0f8b8cb6bd9d582
title: Dataåtkomst med Kör som tjänst-kontot
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/runas_access.md
canonical_url: https://help.tableau.com/current/server/sv-se/runas_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af5ea501de280829e8fa4665f012ac8b7c88b6978b68e08bef68674eeb4b7e59
description: Understand data access with the Run As service account under Windows Authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# Dataåtkomst med Kör som tjänst-kontot

När Windows-autentisering är konfigurerad kräver Kör som tjänst-kontot läs- och frågebehörigheter till databaserna som Tableau Server har åtkomst till. Kör som tjänst-kontobehörigheter ger åtkomst till samma databaser som Tableau Server-användare med rollerna _Skapare_ eller _Utforskare_ (_Kan publicera_) har åtkomst till. Användare med dessa roller har åtkomst till och kan se databaserna med samma åtkomstnivå som Kör som tjänst-kontot när de ansluter till databaserna med Windows-autentiseringsalternativet på Tableau Server.

En användare med rollen Skapare kan t.ex. se alla databaser som Kör som tjänst-kontot har åtkomst till.

Om Skapar-användaren anger databasvärdnamnet och väljer Windows-autentisering när en ny datakälla skapas från en webbläsare, kommer användaren att kunna se de databaser som Kör som tjänst-kontot har fått behörighet för.

Visningsåtkomst till databastillgångar är inte begränsad till användare som ansluter till Tableau Server med en webbläsare. Avancerade användare, som har samma roller som nämnts ovan och som har kunskap om databasservernamn, kan även skapa arbetsböcker med Tableau Desktop som kan se de databaser som Kör som tjänst-kontot har fått behörighet för.

Funktionaliteten som beskrivs här är universell för alla datakällor som Kör som tjänst-kontot har åtkomst till, oavsett hur användare autentiserar med Tableau Server. Även om användare t.ex. autentiserar till Tableau Server med Kerberos eller SAML kommer deras åtkomst till alla Kör som-konfigurerade datakällor att vara densamma. Användare med rollerna Skapare eller Utforskare (kan publicera) har åtkomst till alla data som Kör som tjänst-kontot är behörigt för.

## Rekommendationer

Huruvida användaråtkomst till databaser i dessa scenarier är acceptabelt är upp till din organisation att bedöma. Generellt sett utgör en minskning av användningen och omfattningen av Kör som tjänst-kontot även en lägre sannolikhet för oavsiktlig användaråtkomst till databasinnehåll. Men att minska användningen och omfattningen av Kör som tjänst-kontot kan även kräva mer autentiseringshantering för dig och dina användare.

Utvärdera följande rekommendationer mot bakgrund av företagets behov och dataåtkomstpolicyer.

- Se för det första till att du har förtroende för alla användare som har rollerna Creator eller Explorer (kan publicera). Du kommer att vara beroende av att dessa användare genomför dessa åtgärder i Tableau med integritet.
- Om du inte kan lita på alla dina användare som har publiceringsrättigheter för datakällor som Kör som tjänst-kontot har åtkomst till, bör du överväga att bädda in dessa datakällors autentiseringsuppgifter.
- Om datakällan inte har konfigurerats för automatiska extraktuppdateringar, dvs att datakällan är primärt nåbar som en liveanslutning, så kan du möjligtvis använda Kerberos-delegering. Information om krav finns i [Aktivera Kerberos-delegering](https://help.tableau.com/current/server/sv-se/kerberos_delegation.htm).