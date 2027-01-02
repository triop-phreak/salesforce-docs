---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c486e944a9cd9b8d3757dc6c7a86ea5a2ae02726f6619a842aa7bdffdfe58b6
title: Rekommendationer för distribuerad installation
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/distributed_install_recommendations.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/distributed_install_recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd86a4839cb5b7ad6aa702fdd33610c00ab37640e6a9e21d8e06315f31d096ea
description: Recommendations for how many processes to run on each node in a distributed install.
---
[Hoppa till huvudinnehåll](#main-content)

# Rekommendationer för distribuerad installation

När du lägger till noder till en Tableau Server\-installation måste du bestämma hur många processer som ska köras på respektive dator. Den här sidan innehåller allmänna rekommendationer som du kan använda som utgångspunkt.

Utöver dessa allmänna rekommendationer bör du även:

- Förstå hur din organisation använder Tableau Server och justera konfigurationen för ditt användningsfall, om du exempelvis vill optimera för användarsvar eller extraktuppdateringar.
- Identifiera de bästa platserna att justera processkonfigurationen på genom att utföra noggranna prestandatester.

Mer information om hur du kan skräddarsy en Tableau Server-installation utifrån din organisations behov finns i [Prestandajustering](https://help.tableau.com/current/server-linux/sv-se/perf_tuning.htm).

Mer information om kraven avseende distribuerade installationer och information om hur du kan konfigurera ytterligare noder finns i [Distribuerade och högtillgängliga Tableau Server-installationer](https://help.tableau.com/current/server-linux/sv-se/distrib_ha.htm).

## Rekommendationer för alla installationer

Även om de datorer som utgör ett Tableau Server-kluster inte behöver ha identisk maskinvara, måste de alla uppfylla samma minimisystemkrav. Rekommendationerna på den här sidan förutsätter att de datorer där du installerar Tableau Server har åtta kärnor eller fler.

Följande rekommendationer gäller för alla serverkonfigurationer:

- Kör bakgrundsprocesser på en dedikerad dator om du planerar att uppdatera extrakt ofta. Bakgrundsprocesser är i allmänhet de mest CPU-intensiva processerna, och de kan därför sakta ned andra processer på samma dator.
- Om du planerar att uppdatera extrakt ofta eller om du planerar att uppdatera stora extrakt, så öka antalet bakgrundsprocesser.
- Kör VizQL-processer på en annan dator än den som bakgrundsprocessorn bearbetar. Om du kör dem på samma dator finns det risk att extraktuppdateringarna påverkar användarvyerna.
- Den instans av Datamotor som är installerad på noden där Fillagring är installerat används för att fråga efter data som rör vyförfrågningar. Överväg att separera fillagringsprocessen från bakgrundsprocesserna, så att du minimerar risken för att bakgrundsprocessorns uppgifter påverkar användarvyerna.
- **Optimera med topologikonfigurationer:**
    
    - Att samlokalisera fillagring på samma nod som administrationsstyrenheten kan reducera den tid det tar att säkerhetskopiera Tableau Server genom att reducera eller eliminera behovet av att föra över data mellan noder under säkerhetskopieringen. Detta gäller särskilt om organisationen använder många extrakt.
    - Att samlokalisera lagringsplatsen (pgsql) med Administrationsstyrenhet-noden kan även bidra till att reducera tiden för säkerhetskopieringen men tidsbesparingarna är mindre betydande än för fillagringen.
    
    Administrationsstyrenheten finns vanligtvis på den initiala noden såvida du inte har haft en initial nod som inte fungerar och har flyttat styrenheten till en annan nod.

**Obs!** I en distribuerad installation med tre eller fler noder kan du ha högst två lagringsplatsinstanser (aktiv respektive passiv). Du kan även köra Tableau Server med en lagringsplats, men om du gör det så finns det ingen tillgänglig reservomkoppling för lagringsplatsen. Mer information finns i [Tableau Server-lagringsplats](https://help.tableau.com/current/server-linux/sv-se/server_process_repository.htm).