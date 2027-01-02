---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5a2b7b91afbe257c7dfd666fa2bfe2a598cf8f846aaa71f5a16df3dcae6ec38
title: Rensa efter uppgradering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1a26f24ad29e76572a06c42dfdd75aaf320139fa65b9ec57a4db82f312d6853
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Rensa efter uppgradering

Som vi diskuterade i avsnittet om [Så här fungerar Tableau Server-uppgraderingar](https://help.tableau.com/v0.0/server/sv-se/server-upgrade-how-upgrade-works.htm) installerar uppgraderingsprocessen för Tableau Server en ny version sida vid sida med din befintliga version. När uppgraderingen är slutförd och verifierad kan du ta bort den äldre versionen av Tableau Server för att frigöra diskutrymme. Detta steg är valfritt.

## Avinstallera tidigare version

Så här avinstallerar du en version av Tableau Server:

1. Öppna kontrollpanelen, klicka på Avinstallera ett program och hitta den version du vill avinstallera.
    
    Se till att du väljer rätt version att avinstallera:
    
    - Om du avinstallerar tidigare versioner av Tableau Server påverkar det inte den version som körs utan tar endast bort onödiga filer från de tidigare versionerna.
    - Avinstallera **inte** den aktuella versionen som körs. Om du avinstallerar den aktuella versionen av Tableau Server som körs stoppas servern och serverspecifika filer och mappar tas bort, men vissa element kan lämnas kvar: Om du avinstallerar skapas ingen säkerhetskopia av dina lagringsplatsdata.
2. Med Tableau Server-versionen markerad, klickar du på Avinstallera.

## Ta bort ”Tableau Server”-mappar från `\packages`\-katalogen

Efter en uppgradering kommer du att se flera versioner av Tableau Server-mappar i mappen \\packages. När uppgraderingen är klar kan du ta bort mapparna som är relaterade till den äldre versionen du uppgraderade från. Du kan identifiera dessa med versionskoden i mappnamnet. Till exempel `scripts.<version_code>`. Mer information om versionskoder finns i [Visa serverversion](https://help.tableau.com/v0.0/server/sv-se/version_server_view.htm).