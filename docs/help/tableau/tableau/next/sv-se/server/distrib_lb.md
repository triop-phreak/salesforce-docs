---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6651a3302b2145e361a000995f24857405946bae1c3333683759648bdf594169
title: Lägga till en belastningsutjämnare
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/distrib_lb.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/distrib_lb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58f257da0f0082c6e0b9d9c227f7ff237d8f4dd3c0379f6c4034904a25dfcf9a
description: Add a load balancer to distribute requests across multiple Tableau Server gateways.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till en belastningsutjämnare

Du kan öka tillförlitligheten för Tableau Server genom att köra gateways på flera noder och konfigurera en belastningsutjämnare för att fördela förfrågningar över dessa gateways. Till skillnad från lagringsplatsprocessen, sim kan vara antingen aktiv eller passiv, är alla gateway-processer aktiva. Om en gateway i ett kluster blir otillgänglig slutar belastningsutjämnaren att skicka förfrågningar till den. Den algoritm för belastningsutjämnaren du väljer avgör hur gateways dirigerar klientförfrågningar.

- **Kerberos**: Om du använder Kerberos-autentisering måste du konfigurera Tableau Server för belastningsutjämnaren innan du konfigurerar Tableau Server för Kerberos. Mer information finns i [Konfigurera Kerberos](https://help.tableau.com/v0.0/server/sv-se/config_kerberos.htm).
    
    Microsoft SSPI-autentisering stöds inte med en belastningsutjämnare.
- **Testade belastningsutjämnare**: Tableau Server-kluster med flera gateways har testats med Apache och F5.
    
    Om du använder en Apache-belastningsutjämnare och skapar anpassade administratörsvyer måste du ansluta direkt till Tableau Server-lagringsplatsen. Du kan inte ansluta genom belastningsutjämnaren.
- **Tableau Server-URL**: När en belastningsutjämnare är före ett Tableau Server-kluster tillhör URL:en som används av Tableau Server-användare belastningsutjämnaren, inte den initiala Tableau Server-noden.
- **Enkel slutpunkt för belastningsutjämnare**: Du måste konfigurera belastningsutjämnarna för en enskild URL-slutpunkt. Du kan inte konfigurera olika slutpunktsvärdar så att de riktas mot samma Tableau Server-driftsättning. Den enskilda externa URL:en definieras i `gateway.public.host` när du konfigurerar Tableau Server, enligt beskrivningen i [Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/v0.0/server/sv-se/proxy.htm).
- **Inställningar för betrodd värd**: Datorn som kör belastningsutjämnaren måste identifieras av Tableau Server som en betrodd värd, enligt beskrivningen i [Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/v0.0/server/sv-se/proxy.htm).

## Konfigurera Tableau Server så att det fungerar med en belastningsutjämnare

Inställningarna som används för att identifiera en belastningsutjämnare för Tableau Server är samma som används för att identifiera en omvänd proxyserver. Om Tableau Server-klustret kräver både en proxyserver och en belastningsutjämnare måste båda använda en enskild extern URL, som definieras i `gateway.public.host`, och alla proxyservrar och belastningsutjämnare måste specificeras i `gateway.trusted` och `gateway.trusted_hosts`. Läs mer i [Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/v0.0/server/sv-se/proxy.htm).