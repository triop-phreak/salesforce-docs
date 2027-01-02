---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81580b0ad975f7e1fe30ae298e3368bf0deb4f4abc87c91eaca434b771d4ca2a
title: Overzicht van beveiligingsopties op rijniveau in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rls_options_overview.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rls_options_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd5a89a1d39cfd9dd012c578df116613c7f7db2a632732d52b04d64582fcc70e
description: Overview and comparison of row-level security options in Tableau.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Overzicht van beveiligingsopties op rijniveau in Tableau

Soms wilt u data filteren op basis van de gebruiker die de data opvraagt. Bijvoorbeeld:

- U wilt dat regionale verkopers alleen verkoopcijfers voor hun regio zien.
- U wilt dat salesmanagers alleen statistieken zien van verkopers die aan hen rapporteren.
- U wilt dat studenten visualisaties zien die uitsluitend gebaseerd zijn op hun eigen testscores.

Een manier om data op deze manier te filteren, wordt beveiliging op rijniveau (RLS - Row-level security) genoemd. Er zijn verschillende methoden om beveiliging op rijniveau te realiseren, zowel binnen als buiten Tableau, elk met zijn eigen voor- en nadelen.

## Een gebruikersfilter maken en gebruikers handmatig toewijzen aan waarden

De eenvoudigste manier om beveiliging op rijniveau te realiseren in Tableau is via een gebruikersfilter, waarbij u gebruikers handmatig aan waarden toewijst. U kunt bijvoorbeeld handmatig een gebruiker met de naam 'Alice' toewijzen aan de waarde 'Oost', zodat zij alleen rijen in de databron ziet waarvan de kolom 'Regio' 'Oost' is.

Deze methode is handig, maar vergt veel onderhoud en er moet aandacht worden besteed aan de beveiliging. Dit moet per werkmap worden gedaan en u moet het filter bijwerken en de databron opnieuw publiceren naarmate uw gebruikersbestand verandert. Wanneer u een asset publiceert met dit type gebruikersfilter, moet u machtigingen instellen zodat gebruikers de asset niet kunnen opslaan of downloaden of het filter kunnen verwijderen en zo toegang tot alle data krijgen.

Zie [Een gebruikersfilter maken en gebruikers handmatig toewijzen aan waarden](https://help.tableau.com/current/pro/desktop/nl-nl/publish_userfilters_create.htm#create-user-filter) in de Help van Tableau Desktop en Web Authoring voor meer informatie.

## Een dynamisch gebruikersfilter maken met behulp van een beveiligingsveld in de data

Met deze methode maakt u een berekend veld waarmee u automatisch gebruikers aan datawaarden kunt toewijzen. Voor deze methode is het vereist dat de onderliggende data de beveiligingsinformatie bevatten die u wilt gebruiken voor het filteren. U kunt bijvoorbeeld met behulp van een berekend veld, de functie USERNAME() en een kolom 'Manager' in de databron bepalen of de gebruiker die de weergave aanvraagt manager is en de data in de weergave dienovereenkomstig aanpassen.

Omdat het filteren op dataniveau wordt gedefinieerd en wordt geautomatiseerd door het berekende veld, is deze methode minder foutgevoelig dan het handmatig toewijzen van gebruikers aan datawaarden. Wanneer u een asset publiceert met dit type gebruikersfilter, moet u machtigingen instellen zodat gebruikers de asset niet kunnen opslaan of downloaden of het filter kunnen verwijderen en zo toegang tot alle data krijgen.

Zie [Een dynamisch filter maken met behulp van een beveiligingsveld in de data](https://help.tableau.com/current/pro/desktop/nl-nl/publish_userfilters_create.htm#dynamic) in de Help van Tableau Desktop en Web Authoring voor meer informatie.

## Databeleid gebruiken

Vanaf Tableau 2021.4, wanneer Databeheer is ingeschakeld in Tableau Server of Tableau Cloud, kunnen gebruikers met een Creator-licentie beveiliging op rijniveau implementeren via databeleid bij virtuele verbindingen. Omdat virtuele verbindingen gecentraliseerd en herbruikbaar zijn, kunt u de beveiliging op rijniveau voor elke verbinding op één plek veilig beheren voor alle inhoud die van die verbinding gebruikmaakt.

In tegenstelling tot de bovenstaande beveiligingsoplossingen op rijniveau in Tableau, brengt deze methode niet het risico met zich mee dat informatie wordt blootgesteld als een auteur nalaat om de machtigingen voor de werkmap of databron goed te beveiligen, omdat het beleid voor elke query op de server wordt afgedwongen.

Beveiliging op rijniveau via beleid voor virtuele verbindingsdata is ontwikkeld om de tekortkomingen van andere beveiligingsoplossingen op rijniveau aan te pakken. Wij raden deze oplossing in de meeste situaties aan waarin dit een optie is.

Zie [Over virtuele verbindingen en databeleid](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_overview.htm) voor meer informatie over beveiliging op rijniveau met behulp van databeleid bij virtuele verbindingen.

## Bestaande RLS in de database gebruiken

Veel databronnen hebben ingebouwde mechanismen voor RLS. Als uw organisatie al moeite heeft gestoken in het opbouwen van beveiliging op rijniveau in een databron, kunt u mogelijk profiteren van uw bestaande RLS.

Het is niet per se gemakkelijker of beter om een ingebouwd RLS-model te implementeren dan om het op te bouwen met Tableau in gedachten. Deze technieken worden over het algemeen toegepast wanneer een organisatie al in deze technologieën heeft geïnvesteerd en van die investering wil profiteren, of wanneer ze naast Tableau dezelfde beveiligingsbeleidsregels moeten toepassen op andere databaseclients.

Het belangrijkste voordeel van het gebruik van ingebouwde RLS is dat beheerders hun databeveiligingsbeleid op één plek kunnen implementeren en beheren: in hun databases.

Zie [Beveiliging op rijniveau in de database](https://help.tableau.com/current/server-linux/nl-nl/rls_datasource.htm) voor meer informatie.

## Vergelijking van de opties voor beveiliging op rijniveau

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 16%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">RLS-optie</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nuttig als</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pluspunten</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nadelen</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Handmatig gebruikersfilter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>U voert een proof of concept uit of test de functionaliteit voor het filteren van gebruikers</li><li>U maakt een statische werkmap voor gebruik met een onveranderlijke groep gebruikers</li><li>U begrijpt het risico op databeveiliging als de machtigingen onjuist zijn ingesteld</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Eenvoudig op kleine schaal</li><li>Toewijzing is gemakkelijk te begrijpen</li><li>Goed te testen</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Veel onderhoud nodig</li><li>Filter moet worden bijgewerkt en opnieuw worden gepubliceerd naarmate de gebruikersbasis verandert</li><li>Machtigingen moeten worden beveiligd om te voorkomen dat gebruikers ongefilterde data zien</li><li>Moet in elke werkmap worden gerepliceerd</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dynamisch gebruikersfilter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>U hebt geen <span class="mc-variable Variables.DM_sku variable">Databeheer</span>-licentie</li><li>De data bevatten informatie die u kunt gebruiken om te filteren</li><li>U begrijpt het risico op databeveiliging als de machtigingen onjuist zijn ingesteld</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Relatief eenvoudig in te stellen</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Machtigingen moeten worden beveiligd om te voorkomen dat gebruikers ongefilterde data zien</li><li>Moet in elke werkmap of databron worden gerepliceerd</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Databeleid</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>U hebt een <span class="mc-variable Variables.DM_sku variable">Databeheer</span>-licentie</li><li>De data bevatten informatie die u kunt gebruiken om te filteren</li><li>Het gemak van databeveiliging is belangrijk</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Gecentraliseerd</li><li>Veilig</li><li>Weinig onderhoud</li><li>De verantwoordelijkheden voor beveiliging en analyse kunnen worden gescheiden</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li><span class="mc-variable Variables.DM_sku variable">Databeheer</span>-licentie vereist</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">RLS in de database</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>In uw database is een bestaande RLS-beveiliging ingebouwd</li><li>U maakt geen gebruik van extracten</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Mogelijk al ingebouwd in de database van uw organisatie</li><li>Beleid kan worden toegepast op andere databaseclients dan Tableau</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Moet live query's gebruiken</li><li>Er kunnen beperkingen of vereisten zijn. Uw IT-team kan ze identificeren</li></ul></td></tr></tbody></table>

## Welke beveiligingsoptie op rijniveau moet ik gebruiken?

<table style="width: 100%;"><colgroup><col style="width: 45%;"><col style="width: 10%;"><col style="width: 45%;"></colgroup><tbody><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Heeft uw organisatie een voorkeursoplossing voor RLS in de database die geschikt is voor dit project?</td><td style="text-align: center;">→ Ja →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rls_datasource.htm" class="xref">Beveiliging op rijniveau in de database</a></td></tr><tr><td><p style="text-align: center;">↓ Nee ↓<br></p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;"><p>Hebt u een <span class="mc-variable Variables.DM_sku variable">Databeheer</span>-licentie?</p></td><td style="text-align: center;">→ Ja →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_overview.htm" class="xref">Over virtuele verbindingen en databeleid</a></td></tr><tr><td><p style="text-align: center;">↓ Nee ↓</p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;">Is dit een proof of concept, een eenvoudige gebruikersfiltertest of een statische werkmap met onveranderlijke gebruikers?</td><td style="text-align: center;">→ Ja →</td><td style="background-color: #f5f5f5;">Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/publish_userfilters_create.htm#create-user-filter" target="_blank">Een handmatig gebruikersfilter gebruiken</a></td></tr><tr><td><p style="text-align: center;">↓ Nee ↓</p></td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;"><p>Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/publish_userfilters_create.htm#dynamic" target="_blank">Een dynamisch gebruikersfilter gebruiken</a></p></td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>