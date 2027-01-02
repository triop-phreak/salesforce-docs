---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f567adc8f8edaba55ba7a8aa38ab73f226ff71e7f65df260b62b6e8e77784b7a
title: Registermachtigingen verifiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/nl-nl/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebb890d79340e4ffddb002705a37cf07dcd089792bf02b9abf2685406dc80855
description: Verify and set registry permissions for the Run As service account.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Registermachtigingen verifiëren

Het account dat de Tableau Server service uitvoert heeft toestemming nodig om het register op de lokale computer te wijzigen.

In een cluster met meerdere knooppunten worden de registermachtigingen alleen verleend op het tsm-knooppunt in het cluster.

Wanneer u het ‘Uitvoeren als service’-account bijwerkt, configureert TSM de registermachtigingen op de Tableau-computer voor het account dat u opgeeft. Het is onwaarschijnlijk dat u deze machtigingen handmatig moet toepassen.

Controleer of aan het ‘Uitvoeren als service’-account machtigingen zijn verleend voor het registerdeel `HKEY_LOCAL_MACHINE\Software\Tableau`. Als het account dat u hebt opgegeven als het ‘Uitvoeren als service’-account lid is van de lokale beheergroep of van de beveiligingsgroep Domeinbeheerders, wordt het account niet weergegeven op de pagina Machtigingen.

## Machtigingen

TSM verleent leesrechten en de volgende speciale rechten aan deze delen:

- Querywaarde
- Ingestelde waarde
- Subsleutel maken
- Subsleutels opsommen
- Melden
- DAC schrijven
- Eigenaar van schrijven
- Leescontrole

Om machtigingen voor registermappen te bekijken of te bewerken:

1. Open de Register-editor door `regedit` in te voeren in Windows Uitvoeren en klik vervolgens op **OK**.
2. Ga in de Register-editor naar de map waarin u de machtigingen wilt bekijken of bewerken. Klik met de rechtermuisknop op de directory en vervolgens op **Eigenschappen...**
3. Selecteer in Machtigingen op het tabblad Beveiliging het ‘Uitvoeren als service’-account en klik vervolgens op **Geavanceerd**.  
    Als u uw ‘Uitvoeren als service’-account toevoegt, klikt u op **Toevoegen** en volg het Windows-proces voor het toevoegen van een gebruikersaccount aan het tabblad Beveiliging. Nadat u het account hebt toegevoegd, selecteert u het ‘Uitvoeren als service’-account en klikt u op **Geavanceerd**
4. Selecteer in Geavanceerde beveiligingsinstellingen op het tabblad Machtigingen het ‘Uitvoeren als service’-account en klik vervolgens op **Bewerken**.
5. Controleer in de machtigingsinvoer onder Basismachtigingen of **Lezen** en **Speciale machtigingen** zijn geselecteerd. Controleer dat **Deze machtigingen alleen toepassen op objecten en/of containers binnen deze container** niet is geselecteerd.
6. Om speciale machtigingen te bekijken of te bewerken, klikt u op **Geavanceerde machtigingen weergeven**.
7. Controleer onder Geavanceerde machtigingen of de machtigingen zijn geselecteerd die aan het begin van dit onderwerp worden genoemd. Controleer dat **Deze machtigingen alleen toepassen op objecten en/of containers binnen deze container** niet is geselecteerd.
8. Als u nieuwe machtigingen hebt ingesteld, klikt u op **OK** door de verschillende vensters om af te ronden. Als u de machtigingen hebt bekeken en niets hebt bewerkt, klikt u op **Annuleren** om alle vensters te sluiten.