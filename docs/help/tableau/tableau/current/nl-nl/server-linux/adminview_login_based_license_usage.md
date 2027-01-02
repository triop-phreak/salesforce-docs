---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c190d89ba4a458d4977adf8991b0fa3b84719e0c120f030a6dd4867d93666e7
title: Licentiegebruik op basis van inloggen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_login_based_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_login_based_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e7cd030ee3745e7f5f7badaba12a4c4f2df95fca9c7ea2ccbc143d9c504109e
description: Use the Login-based License Usage view to monitor Creator seat activation when LBLM is enabled.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Licentiegebruik op basis van inloggen

**Opmerking:** deze weergave is alleen beschikbaar voor sitebeheerders en serverbeheerders wanneer licentiebeheer op basis van inloggen is ingeschakeld op Tableau Server. Zie [Beheerweergaven](https://help.tableau.com/current/server-linux/nl-nl/adminview.htm) voor informatie over hoe u naar beheerweergaven navigeert.

In de weergave Licentiegebruik op basis van inloggen kunnen serverbeheerders het licentieactiveringsgebruik op basis van inloggen voor Tableau Cloud of Tableau Server bekijken. Met de weergave Licentiegebruik op basis van inloggen kunt u licenties efficiënt beheren en bepalen of u meer of minder licenties nodig hebt. Deze weergave kan u helpen de volgende vragen te beantwoorden:

- Wie in mijn bedrijf gebruikt er een licentie voor Tableau Desktop of Tableau Prep Builder?
- Is er een Creator-rol gedeeld of overgedragen?
- Heeft er een activeringsactiviteit plaatsgevonden op een computer waar dit niet zou moeten gebeuren?
- Op welke host wordt de activering gebruikt?
- Welke rol is er aan de gebruiker toegewezen?
- Op welk Tableau-product wordt de licentie gebruikt?
- Op welke Tableau-versie wordt de licentie gebruikt?
- Is de Creator-rol geactiveerd via Tableau Desktop of Tableau Prep Builder?
- Is de Creator-seat geactiveerd?
- Hoeveel Creator-seats zijn er in gebruik?
- Hoeveel Creator-seats zijn er niet in gebruik?
- Wanneer is een Creator-seat voor het laatst gebruikt?

![Voorbeeld van gebruiksrapport voor licentiebeheer op basis van inloggen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/lblm_usage_report.png)

Naast het gebruik van de beheerweergave Licentiegebruik op basis van inloggen, hebt u ook toegang tot data voor licentiegebruik op basis van inloggen ([`identity_ based_activation_reporting`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_reporting_anchor), [`identity_based_activation_user_role_change`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_user_role_change_anchor) en [`identity_based_activation_admin_view`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_admin_view_anchor)) in de 'werkgroep' PostgreSQL-database van de Tableau Server-opslagplaats. Voordat u toegang krijgt tot deze data, moet u [toegang tot de Tableau Server-opslagplaats inschakelen](https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

### Filters

Op het rapportscherm kunt u het tijdvenster wijzigen om weer te geven wanneer seats voor het laatst zijn gebruikt, filteren op acties, filteren op gebruikersnaam en sorteren op kolommen.

- **Tijdvenster in dagen**. Voer het aantal dagen in waarvoor u geactiveerde clientgebruiksgegevens van licentiebeheer op basis van inloggen wilt bekijken. U kunt data van de afgelopen 30 dagen tot maximaal 183 dagen bekijken.
- **(Alles)**. Past alle filters toe op de weergave.
- **Geactiveerd**. Toont Creator-gebruikers die zijn geactiveerd met licentiebeheer op basis van inloggen.
- **In gebruik**. Toont Creator-gebruikers die zijn geactiveerd met licentiebeheer op basis van inloggen waarvan de seats in gebruik zijn.
- **Laatst gebruikt**. Toont wanneer de client licentiebeheer op basis van inloggen voor het laatst is gebruikt.
- **Niet toegewezen**. Toont welke bij licentiebeheer op basis van inloggen geactiveerde Creator-seats momenteel niet zijn toegewezen.
- **Gebruikersnaam**. Toont activeringen van licentiebeheer op basis van inloggen die door de opgegeven gebruiker worden gebruikt.

Wanneer u over de filterkaart beweegt, verschijnt er een vervolgkeuzepictogram. Klik op het pictogram om op te geven of de weergave data moet bevatten die overeenkomen met het filter (de standaardinstelling) of data moet uitsluiten die overeenkomen met het filter:

![Een vervolgkeuzemenu met twee opties: Waarden opnemen en Waarden uitsluiten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/filter_include_exclude.png)

## **Welke Creator-seats zijn gebruikt in de afgelopen <nn> dagen?**

Dit gebied van het dashboard toont een lijst met drie soorten licenties (Geactiveerd, In gebruik en Niet Toegewezen). Als u met de muis een geactiveerde, in gebruik of niet-toegewezen markering aanwijst, krijgt u informatie, waaronder de geregistreerde gebruiker van het exemplaar van Tableau. Klik op een kolomkop om de lijst te sorteren.

## **Welke Creator-seats zijn niet gebruikt in de afgelopen <nn> dagen?**

Dit gebied van het dashboard toont een lijst met licenties die niet zijn gebruikt gedurende de opgegeven periode. Een tijdlijn toont de datum van het laatste gebruik. Als u met de muis een markering voor laatste gebruik aanwijst, krijgt u informatie, waaronder de geregistreerde gebruiker van het exemplaar van Tableau.