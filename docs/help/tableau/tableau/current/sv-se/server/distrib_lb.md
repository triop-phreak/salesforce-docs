---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2867a2f5722ea65f8ed2c10ea78d0a9c71205d2ad404dadf5170659a5245ad9c
title: Lägga till en belastningsutjämnare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/distrib_lb.md
canonical_url: https://help.tableau.com/current/server/sv-se/distrib_lb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ded54d3eaa3efe5f3c8cf7949e8b30c27d787bba5fdd22bbbcfdad04f036929d
description: Add a load balancer to distribute requests across multiple Tableau Server gateways.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till en belastningsutjämnare

Du kan öka tillförlitligheten för Tableau Server genom att köra gateways på flera noder och konfigurera en belastningsutjämnare för att fördela förfrågningar över dessa gateways. Till skillnad från lagringsplatsprocessen, sim kan vara antingen aktiv eller passiv, är alla gateway-processer aktiva. Om en gateway i ett kluster blir otillgänglig slutar belastningsutjämnaren att skicka förfrågningar till den. Den algoritm för belastningsutjämnaren du väljer avgör hur gateways dirigerar klientförfrågningar.

- **Kerberos**: Om du använder Kerberos-autentisering måste du konfigurera Tableau Server för belastningsutjämnaren innan du konfigurerar Tableau Server för Kerberos. Mer information finns i [Konfigurera Kerberos](https://help.tableau.com/current/server/sv-se/config_kerberos.htm).
    
    Microsoft SSPI-autentisering stöds inte med en belastningsutjämnare.
- **Testade belastningsutjämnare**: Tableau Server-kluster med flera gateways har testats med Apache och F5.
    
    Om du använder en Apache-belastningsutjämnare och skapar anpassade administratörsvyer måste du ansluta direkt till Tableau Server-lagringsplatsen. Du kan inte ansluta genom belastningsutjämnaren.
- **Tableau Server-URL**: När en belastningsutjämnare är före ett Tableau Server-kluster tillhör URL:en som används av Tableau Server-användare belastningsutjämnaren, inte den initiala Tableau Server-noden.
- **Enkel slutpunkt för belastningsutjämnare**: Du måste konfigurera belastningsutjämnarna för en enskild URL-slutpunkt. Du kan inte konfigurera olika slutpunktsvärdar så att de riktas mot samma Tableau Server-driftsättning. Den enskilda externa URL:en definieras i `gateway.public.host` när du konfigurerar Tableau Server, enligt beskrivningen i [Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/current/server/sv-se/proxy.htm).
- **Inställningar för betrodd värd**: Datorn som kör belastningsutjämnaren måste identifieras av Tableau Server som en betrodd värd, enligt beskrivningen i [Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/current/server/sv-se/proxy.htm).

## Konfigurera Tableau Server så att det fungerar med en belastningsutjämnare

Inställningarna som används för att identifiera en belastningsutjämnare för Tableau Server är samma som används för att identifiera en omvänd proxyserver. Om Tableau Server-klustret kräver både en proxyserver och en belastningsutjämnare måste båda använda en enskild extern URL, som definieras i `gateway.public.host`, och alla proxyservrar och belastningsutjämnare måste specificeras i `gateway.trusted` och `gateway.trusted_hosts`. Läs mer i [Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/current/server/sv-se/proxy.htm).