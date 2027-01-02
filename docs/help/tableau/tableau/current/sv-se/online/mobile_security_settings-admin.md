---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efab978d3ada6441aadf5908370088a963ee3fb632139f4dfcb0aa26e251d079
title: Säkerhetsinställningar för Tableau Mobile-appen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/online/sv-se/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9b48a2f2b0cc51c75f5a9d4b628191a39e996c72b79d496d71b163978307ce3
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[Hoppa till huvudinnehåll](#main-content)

# Säkerhetsinställningar för Tableau Mobile-appen

Justera säkerhetspolicyerna i Tableau Cloud för Tableau Mobile-appen. Dessa policyer hjälper till att hålla data säkra genom att kontrollera om mobila enheter har äventyrats och begränsa vissa interaktioner med Tableau Mobile-appen.

Policyerna gäller endast standardversionen av Tableau Mobile och inte MAM-versionerna av appen. Om en MAM-app har driftsatts ska du använda specifikt för Tableau Mobile, utöver ditt MAM-systems inställningar, för att göra appen säker.

## Säkerhetsinställningar

Säkerhetsinställningar för Tableau Mobile kan antingen konfigureras på sidan för Tableau Cloud eller med REST API. Se [Referens för mobilinställningar](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_mobile_settings.htm) i hjälpavsnittet för Tableau REST API för mer information om REST API.

För att öppna sidan med platsinställningar:

1. Logga in på platsen för Tableau Cloud som administratör.
2. Välj Inställningar i navigeringsrutan.
3. Välj fliken Mobil.

Från och med december 2022 är inställningar för som är relaterade till säkerhet för mobila enheter tillgängliga.

Dessa inställningar inkluderar detektering av följande tillstånd:

- Detektering av Jailbreak
    
    Den här inställningen är aktiverad som standard på Kritisk nivå och detekterar om appen körs på en enhet som har utsatts för jailbreak eller har rootåtkomst.
- Detektering av skadlig programvara (endast Android-enheter)
    
    Den här inställningen är aktiverad som standard på Kritisk nivå och detekterar om enheten har skadlig programvara.
    
    > [!IMPORTANT]
    > 
    > I september 2025 upphörde stödet för inställningen Identifiering av skadlig kod i Tableau Mobile. Inställningen Identifiering av skadlig kod togs bort från sidan med inställningar för Tableau Cloud i september 2025 och från sidan med inställningar för Tableau Server i Tableau Server version 2025.2.3. Även om inställningen Identifiering av skadlig kod konfigurerats i tidigare versioner av Tableau Server påverkar det inte Tableau Mobile-appen.
- Maximalt antal dagar offline utan policyuppdatering
    
    Den här inställningen är som standard aktiverad som Kritisk med ett standardiserat maximum på 14 dagar. Den fastställer om appen kan användas på en enhet som har varit offline (och därmed utan en policyuppdatering) längre än den konfigurerade maximala tidsperioden.
- Förhindra felsökning
    
    Den här inställningen är aktiverad som standard och kan inte inaktiveras. Den detekterar om enheten har ett felsökningsprogram anslutet till den.
- Skärmdelning och skärmbilder (endast Android-enheter)
    
    Den här inställningen är aktiverad som standard och fastställer om en användare av Tableau Mobile-appen kan dela skärmbilder eller använda skärmdelning via appen.

Du kan ändra allvarlighetsgraden för inställningen för detektering av Jailbreak:

- **Varna** : Upprätthåller policyn och om den misslyckas visas ett blockeringsmeddelande som kan avvisas.
- **Fel** : Upprätthåller policyn och om den misslyckas visas ett blockeringsmeddelande till problemet är löst.
- **Kritiskt** : Upprätthåller policyn och om den misslyckas visas ett blockeringsmeddelande och appen fastställer hur den ska hantera utloggningen/rensa sessionen med leverantörerna. Detta är standardvalet.