---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd9679f0a1a8a395d2f73a9bf44c2c71bed165a38d6760c243b372d50a0a9033
title: Google BigQuery JDBC
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_googlebigquery_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_googlebigquery_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38bae0d6849e18b6d6c4fb880232073eb9d57b0ffc8d0a3f40a6caf703b0ba80
description: Connect Tableau Desktop and Tableau Cloud to Google BigQuery using the JDBC connector.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Google BigQuery JDBC

In dit artikel wordt beschreven hoe u Tableau Desktop en Tableau Cloud kunt verbinden met Google BigQuery (JDBC).

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint.

- Google BigQuery-factureringsproject-ID (hoofdlettergevoelig).
- Google BigQuery-machtigingen:
    - Als u de opslag-API gebruikt om de prestaties te verbeteren, moet het gebruikersaccount de machtiging `bigquery.readsessions.getData` hebben.
    - Als u query's wilt uitvoeren op grote tabellen (bijvoorbeeld 10 GB), moet het gebruikersaccount de machtiging `bigquery.readsessions.create` hebben.

## Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren.Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding maken met een link naar de pagina [Stuurprogramma downloaden](https://www.tableau.com/nl-nl/support/drivers?_ga=2.201087918.1238604288.1679430176-92598674.1667837264). Daar vindt u links naar stuurprogramma's en installatie-instructies.

## De verbinding tot stand brengen in Tableau Desktop

In Tableau Desktop kunt u twee verificatiemethoden gebruiken met de Google BigQuery-connector.U kunt zich aanmelden met een serviceaccount of met OAuth.

#### Voer de volgende stappen uit om u aan te melden met een serviceaccount.

1. Start Tableau en selecteer onder **Verbinding maken** de optie **Google BigQuery JDBC**.
2. Voer de **Factureringsproject-ID** in.Zorg dat u de factureringsproject-ID van Google Cloud gebruikt en niet de naam van het factureringsproject.
3. Selecteer in **Verificatie** de optie **Aanmelden met serviceaccount (JSON)-bestand**.
4. Voer het bestandspad in of gebruik de knop **Bladeren** om hiernaar te zoeken.
5. (Optioneel) Ga naar het tabblad **Geavanceerd**.
6. Selecteer op het tabblad **Geavanceerd** de optie **Opslag-API gebruiken** om snellere extracten te krijgen.
7. Schakel de optie **Alle projecten opsommen** uit om de verwerkingstijd te verbeteren.
8. Kies **Aanmelden als u alle wijzigingen hebt aangebracht.**
9. Voer uw wachtwoord in om verder te gaan.
10. Selecteer **Accepteren** om Tableau toegang te geven tot uw Google BigQuery-data.U wordt gevraagd de browser te sluiten.Na verificatie maakt Tableau een werkmap aan met behulp van de door u opgegeven factureringsproject-ID.

#### Voer de volgende stappen uit om u aan te melden met OAuth.

1. Start Tableau en selecteer onder **Verbinding maken** de optie **Google BigQuery JDBC**.
2. Voer de Factureringsproject-ID in.Zorg dat u de factureringsproject-ID van Google Cloud gebruikt en niet de naam van het factureringsproject.
3. Selecteer in **Verificatie** de optie **Aanmelden met OAuth**.
4. (Optioneel) Ga naar het tabblad **Geavanceerd**.
5. Selecteer op het tabblad **Geavanceerd** de optie **Opslag-API gebruiken** om snellere extracten te krijgen.
6. Schakel de optie **Alle projecten opsommen** uit om de verwerkingstijd te verbeteren.
7. Kies **Aanmelden**.
8. Selecteer het account met uw data.
9. Selecteer **Doorgaan** om Tableau toegang te geven tot uw Google BigQuery-data.Na verificatie maakt Tableau een werkmap aan met behulp van de door u opgegeven factureringsproject-ID.

## De verbinding maken in Tableau Cloud

In Tableau Cloud kunt u OAuth-verificatiemethoden gebruiken met de Google BigQuery-connector.

1. Start Tableau en selecteer onder **Verbinding maken** de optie **Google BigQuery JDBC**.
2. Voer de Factureringsproject-ID in.Zorg dat u de factureringsproject-ID van Google Cloud gebruikt en niet de naam van het factureringsproject.
3. Selecteer in **Verificatie** de optie Aanmelden met OAuth.
4. (Optioneel) Ga naar het tabblad **Geavanceerd**.
5. Selecteer op het tabblad **Geavanceerd** de optie **Opslag-API gebruiken** om snellere extracten te krijgen.
6. Schakel de optie **Alle projecten opsommen** uit om de verwerkingstijd te verbeteren.
7. Kies **Aanmelden**.
8. Selecteer het account met uw data.
9. Selecteer **Doorgaan** om Tableau toegang te geven tot uw Google BigQuery-data.Na verificatie maakt Tableau een werkmap aan met behulp van de door u opgegeven factureringsproject-ID.

## Bestaande werkmappen migreren

Als u werkmappen wilt migreren van de Google BigQuery API-connector naar de JDBC-connector, moet u de databron handmatig wijzigen in Google BigQuery (JDBC) en deze opnieuw publiceren.