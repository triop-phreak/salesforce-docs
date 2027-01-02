---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: baf510b6a07634f189cae79f095e78c761c29a2f69e73eeecd103535bc9150dc
title: Toegang tot ondersteuning inschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/enable_support_access.md
canonical_url: https://help.tableau.com/current/online/nl-nl/enable_support_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93f9450486a732066028a8c87ac218240b326fa35a88e51529273af2bcbe59f3
description: Enable or disable Tableau Support access to your Tableau Cloud site for troubleshooting.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Toegang tot ondersteuning inschakelen

Tableau Cloud\-beheerders kunnen goedgekeurde Tableau Support-technici toegang verlenen tot hun Tableau Cloud\-site om u te helpen bij het oplossen van problemen met een klantondersteuningscasus. Standaard is deze functie uitgeschakeld voor alle sites. Schakel de functie in om ondersteuningstoegang toe te staan.

1. Meld u in een webbrowser aan bij Tableau Cloud als sitebeheerder en ga naar de site waarvoor u toegang tot ondersteuning wilt inschakelen.
2. Klik in het navigatievenster op Instellingen.
3. Selecteer onder Toegang voor Tableau Support de optie **Tableau Support toegang geven tot uw site**.
4. Klik op Opslaan.

Als dit is ingeschakeld, krijgen Tableau Support-technici de rol van **Ondersteuningsgebruiker** toegewezen en wordt hen toegang tot uw site en de inhoud ervan verleend op beheerdersniveau. Tableau Support-technici gebruiken deze toegang om informatie te verzamelen om problemen te diagnosticeren en te reproduceren. Tableau Support-technici brengen geen wijzigingen aan op uw site, tenzij u hen daarvoor toestemming geeft.

Alleen Tableau Support-technici kunnen de rol van Ondersteuningsgebruiker toegewezen krijgen. U kunt deze rol niet toevoegen aan nieuwe of bestaande sitegebruikers. Gebruikers met de rol Ondersteuningsgebruiker tellen niet mee voor de gebruikerslimiet van de site. Om gebruikers te bekijken die de rol Ondersteuningsgebruiker op de site hebben, klikt u op het tabblad **Gebruikers**.

## Toegang tot ondersteuning uitschakelen

Wanneer u de toegang tot ondersteuning uitschakelt, worden gebruikers die op de site zijn aangemeld met de rol Ondersteuningsgebruiker automatisch afgemeld. Als u de toegang tot ondersteuning niet uitschakelt, wordt elke gebruiker met de rol Ondersteuningsgebruiker gevraagd om zich binnen een maximale periode van 16 dagen te verwijderen. Alle inhoud die eigendom is van de Ondersteuningsgebruiker, wordt opnieuw toegewezen aan de sitebeheerder met de langste staat van dienst.