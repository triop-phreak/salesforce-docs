---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf9c4b99c77d71cd7c2e86c2aa6576691b730ae34734e9ee5f517572677ad242
title: "Migratieplannen: Machtigingen en eigendom"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-plan_users.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6683c41a5dbc0e989c570e2e1886f57b60c7ba3571abad0fe99680ac2c219f4
description: Map user, group, and domain permissions and ownership when migrating content.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migratieplannen: Machtigingen en eigendom

Met de Content Migration Tool kunt u werkmap- en databronmachtigingen kunt kopiëren naar Tableau-omgevingen in verschillende netwerkdomainen of dat er verschillen in gebruikersnaam of groepssyntaxis zijn. U kunt toewijzingen van gebruikersmachtigingen maken om inhoud aan te passen en te beveiligen nadat deze op de bestemmingslocatie is gepubliceerd. Toewijzingen worden toegepast als Copy Project Permissions, Copy Workbook Permissions, of Copy Data Source Permissions eerder in de planningsfase zijn geselecteerd, samen met Gebruikerstoewijzingen toewijzen.

Zie [Migratieplannen: Bronprojecten](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_source_projects.htm), [Migratieplannen: Werkmappen](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_workbooks.htm) en [Migratieplannen: Gepubliceerde databronnen](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_datasources.htm) voor meer informatie.

## Beperkingen toewijzen

- Content Migration Tool stopt het migratieproces als de toegewezen gebruiker of groep niet op de bestemmingslocatie kan worden gevonden. Volgende toewijzingen van gebruikers- of groepsmachtigingen worden na de eerste fout niet gecontroleerd en het plan moet opnieuw worden uitgevoerd.
- Content Migration Tool kan geen machtigingen kopiëren als de broninhoud machtigingen heeft voor meerdere gebruikers en groepen met identieke namen. Dit gebeurt alleen als er dubbele gebruikers- of groepsnamen afkomstig zijn van afzonderlijke domainen.

## Stap 1: Toewijzing toevoegen

Om toewijzingen voor gebruikersmachtigingen toe te voegen, klikt u op Add Mapping en selecteert u of u de naam van een domain, gebruiker of groep wilt wijzigen of dat u toewijzingen wilt importeren uit een bestand met door komma's gescheiden waarden (CSV). Als Content Migration Tool geen overeenkomende machtiging op de bestemmingslocatie kan vinden, wordt de broninhoud niet gemigreerd.

![Interface voor het toevoegen van gebruikerstoewijzingen met opties voor domain-, gebruikers- en groepstoewijzing.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-user-add.png)

### Domeintoewijzing

Toewijzing van domainmachtigingen is van toepassing op alle gebruikers en groepen op de bestemmingslocatie. Als u niet zeker weet wat het bron- of bestemmingsdomain is, kunt u de gebruikers- en groepspagina's op de Tableau-site bekijken. Als lokale gebruikersinrichting is geselecteerd, moet het domain worden opgegeven als `local`.

![Domeintoewijzingsinterface met bron- en doeldomainvelden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-user-domain-mapping.png)

### Gebruikerstoewijzing

Voor het toewijzen van gebruikersmachtigingen wordt automatisch een lijst met gebruikers opgesteld van de bron- en bestemmingslocaties met behulp van de syntaxis `domain\user`. U kunt de namen van niet-bestaande gebruikers niet invoeren en opslaan.

**Opmerking:** Bij het migreren tussen projecten op dezelfde site zullen de bestemmingslocatie en de lijst met gebruikers hetzelfde zijn. U kunt toewijzingen gebruiken om het eigendom van inhoud op de site bij te werken van `User_A` naar `User_B`.

![Interface voor het toevoegen van gebruikerstoewijzingen met opties voor domain-, gebruikers- en groepstoewijzing.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-user-mapping.png)

### Groepstoewijzing

Bij het toewijzen van groepsmachtigingen wordt automatisch een lijst met gebruikers van de bron- en bestemmingslocatie ingevuld met de syntaxis `domain\group`. U geen namen invoeren en opslaan van groepen die niet bestaan.

![Bewerk de toewijzingsinterface met de toewijzingsopties voor bron- en bestemmingsgroepen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-group-mapping.png)

## Toewijzingen uit een CSV-bestand importeren

Vanaf versie 2021.4 kunt u een CSV-bestand importeren met domain-, gebruikers- en groepstoewijzingen om uw data snel voor te bereiden voor een migratie. Door toewijzingen te importeren kunt u de handmatige stappen verminderen die nodig zijn om een migratieplan uit te voeren, doordat u uw toewijzingen in bulk kunt maken en bewerken buiten Content Migration Tool. Via het menu Toewijzing toevoegen selecteert u Importeren uit bestand om toewijzingen te importeren.

### Vereisten voor CSV-bestandsindelingen

Wanneer u een CSV-bestand maakt om toewijzingen te importeren, zorg er dan voor dat het bestand aan de volgende vereisten voldoet:

- Het bestand bevat geen kolomkoppen. Tableau gaat ervan uit dat elke regel een toewijzing vertegenwoordigt.
- Het bestand bevat drie door komma's gescheiden waarden per rij: toewijzingstype, brondomain/gebruiker/groep en bestemmingsdomain/gebruiker/groep.
- Voeg het domain toe voor gebruikersnamen en groepen als de server Active Directory-verificatie gebruikt, of "local" als er een lokaal identiteitenarchief wordt gebruikt.

U moet "domain", "user", of "group" opgeven als toewijzingstype, zoals weergegeven in de volgende tabel. De bron- en bestemmingskolommen geven een voorbeeld van de syntaxis voor Active Directory en een lokaal identiteitenarchief. De werkelijke waarden in het CSV-bestand variëren afhankelijk van de organisatie.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Toewijzingstype</td><td style="font-weight: bold;">Bron</td><td style="font-weight: bold;">Bestemming</td></tr><tr><td>domain</td><td><code>&lt;domain&gt;</code></td><td><code>&lt;domain&gt;</code></td></tr><tr><td>gebruiker</td><td><code>&lt;domain&gt;</code>\<code>&lt;user name&gt;</code><br>local\<code>&lt;user name&gt;</code></td><td><code>&lt;domain&gt;</code>\<code>&lt;user name&gt;</code><br>local\<code>&lt;user name</code>&gt;</td></tr><tr><td>groep</td><td><code>&lt;domain&gt;</code>\<code>&lt;group name&gt;</code><br>local\<code>&lt;group name&gt;</code></td><td><code>&lt;domain&gt;</code>\<code>&lt;group name&gt;</code><br>local\<code>&lt;group name&gt;</code></td></tr></tbody></table>

### Toewijzingen van gebruikersmachtigingen importeren

Zo importeert u toewijzingen van gebruikersmachtigingen in het Content Migration Tool:

1. Klik op Toewijzing toevoegen en selecteer Importeren uit bestand.
2. Klik in het dialoogvenster op CSV exporteren om een .csv-bestand te exporteren met alle gebruikers en groepen van de bronsite. Bewerk het resulterende bestand in een tekstverwerker om toewijzingen voor de bestemmingssite toe te voegen.
    
    Als u al een toewijzingsbestand hebt, gaat u verder met stap 3.
    
    **Opmerking:** Het geëxporteerde csv-bestand bevat geen domainen van de bronsite. Domeinen moeten handmatig aan de CSV worden toegevoegd om domaintoewijzingen te maken.
3. Klik op Toewijzingen importeren en selecteer het toewijzingsbestand dat u wilt importeren.

Content Migration Tool controleert de toewijzingen op fouten bij het importeren van het bestand. Als er fouten worden gedetecteerd, moet u elke fout in het csv-bestand herstellen en het bestand vervolgens opnieuw importeren.

### Voorbeeld CSV-import

In het volgende voorbeeld ziet u een csv-bestand dat meerdere toewijzingstypen bevat.

user,local\\hwilson,companyx.lan\\henry.wilson
user,local\\jjohnson,companyx.lan\\janna.johnson
user,local\\mkim,companyx.lan\\michele.kim
user,local\\fsuzuki,companyx.lan\\fred.suzuki
user,local\\awang,companyx.lan\\alan.wang
user,local\\snguyen,companyx.lan\\susan.nguyen
user,local\\lrodriguez,companyx.lan\\laura.rodriguez
user,local\\agarcia,companyx.lan\\ashley.garcia
group,local\\All Users,companyx.lan\\All Users
group,local\\Finance Team,companyx.lan\\Finance Group
domain,dev.mycompany,prod.mycompany

Tijdens het importeren van de CSV wordt een venster met een voorbeeld weergegeven waarin de verwijderde, toegevoegde of bijgewerkte, ongewijzigde en genegeerde toewijzingen worden weergegeven. Controleer of de toewijzingswijzigingen correct zijn en klik op Accepteren.

![Interface voor het toevoegen van gebruikerstoewijzingen met opties voor domain-, gebruikers- en groepstoewijzing.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-user-import-preview.png)

Zodra de toewijzingen succesvol zijn geïmporteerd, kunt u de toewijzingsvolgorde bewerken, verwijderen of wijzigen, zoals beschreven in stap 2.

## Stap 2: De toewijzingsvolgorde wijzigen

Nadat een machtigingstoewijzing is gemaakt, kunt u de volgorde wijzigen met de opties Up of Down om te bepalen wanneer dit tijdens de migratie wordt verwerkt. Wanneer een domain, gebruiker of groep wordt verwerkt in een machtigingstoewijzing, worden eventuele daaropvolgende machtigingstoewijzingen voor het brondomain, de brongebruiker of de brongroep genegeerd.

In het onderstaande voorbeeld zijn machtigingen voor `User_A` toegewezen aan `User_B`. Content Migration Tool zal de tweede machtigingstoewijzing negeren omdat `User_A` al is verwerkt.

![Gebruikersinterface voor toewijzingen met opties voor het bewerken, verwijderen en opnieuw ordenen van toewijzingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-user-order_example.png)

In het onderstaande voorbeeld koppelt de eerste machtigingstoewijzing het domain voor alle gebruikers aan `prod`. Content Migration Tool negeert de tweede machtigingstoewijzing omdat het domain voor `User_A` is al verwerkt.

![Interface voor gebruikers- en domaintoewijzing met opties voor bewerken en opnieuw ordenen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-user-override_example.png)

## Stap 3: Doorgaan met de volgende stap

Als u klaar bent, klikt u op Next om door te gaan naar het onderdeel [Migratieplannen: Migratiescripts](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_scripts.htm) van de planningsfase.

## Wie kan dit doen?

Tableau-sitegebruiker met een Explorer-rol of hoger. Als u inhoud wilt migreren, moeten de opties **Weergave** en **Een kopie downloaden/opslaan** beschikbaar zijn voor werkmappen op de bronsite en **Weergave** en **Publiceren** voor doelprojecten op de bestemmingssite. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.