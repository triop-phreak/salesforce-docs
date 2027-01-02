---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c00536114def34d6ea4c87c8fa5f1e1216880f3477b55c708b0fe827d76480e8
title: Productcodebewerkingen configureren met forward-proxy
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/activate_proxy.md
canonical_url: https://help.tableau.com/current/server/nl-nl/activate_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce2203a6a2d266cd94c92338f14a3e2097af7be395a7025bd76766eb72e82c00
description: Activate, refresh, or deactivate Tableau Server product keys when the host uses a forward proxy.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Productcodebewerkingen configureren met forward-proxy

Als de computer waarop Tableau Server is geïnstalleerd, is geconfigureerd om verbinding te maken met een forward-proxyserver, moet u de procedure in dit onderwerp uitvoeren om productcodes voor Tableau Server te activeren, vernieuwen of deactiveren.

Als alternatief kunt u een productcode offline activeren, zie [Tableau Server offline activeren](https://help.tableau.com/current/server/nl-nl/activate_off.htm).

Voor toegang tot en configuratie van productcodegegevens voor uw Tableau Server-installatie moet de Windows-service, **Tableau Server - Beheercontroller**, worden uitgevoerd onder het Uitvoeren als service-account. Voor normaal gebruik wordt deze service uitgevoerd onder het Network Service-systeemaccount. In deze procedure wordt beschreven hoe u het Uitvoeren als service-account kunt opgeven als het tijdelijke account dat wordt gebruikt voor aanmelding bij de **Tableau Server - Beheercontroller**\-service. Nadat u de productcodebewerking correct hebt uitgevoerd, moet u de aanmeldingsreferenties weer terugzetten in het Network Service-systeemaccount.

## Voordat u begint

- Als u een gedistribueerde implementatie van Tableau Server uitvoert, voert u de procedure in dit onderwerp uit op het eerste knooppunt in het cluster.
- Als u deze procedure wilt uitvoeren, moet u de naam en het wachtwoord van het Uitvoeren als service-account weten. Zie [Het Uitvoeren als service-account wijzigen](https://help.tableau.com/current/server/nl-nl/runas_acct.htm).
- Controleer de configuratie van uw forward-proxy. De onderstaande procedures zijn bedoeld voor organisaties die de forward-proxy hebben ingesteld met behulp van Interneteigenschappen op de Windows-computer waarop Tableau Server wordt uitgevoerd. Zie [Proxy's en loadbalancers configureren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/proxy.htm).

## Stap 1: Controleer de proxyconfiguratie

1. Meld u aan op de computer waarop Tableau Server is geïnstalleerd of zal worden geïnstalleerd.
2. Open het dialoogvenster Local Area Network (LAN)-instellingen. (Een snelle manier om dit dialoogvenster te openen is door in het Windows-menu Start te zoeken naar `Internet Options`. Klik in het dialoogvenster Interneteigenschappen op het tabblad Verbindingen en klik vervolgens op LAN-instellingen.)
3. Controleer onder Proxyserver of Een proxyserver voor uw LAN gebruiken is geselecteerd en of het adres en de poort van de proxyserver zijn opgegeven.
    
    ![Een dialoogvenster met opties voor het configureren van een lokaal netwerk.](/tableau/current/nl-nl/server/nl-nl/Img/proxy_forward_ie_lan_settings_config.png)

## Stap 2: Wijzig tijdelijk het aanmeldingsaccount voor de Tableau Server - Beheercontroller-service

1. Meld u aan op dezelfde computer die u in stap 1 hierboven hebt gecontroleerd.
2. Open de Microsoft-beheerconsole Services (lokaal). (Een snelle manier om deze console te openen is door in het Windows-menu Start te zoeken naar `Services`.)
3. Klik met de rechtermuisknop op **Tableau Server - Beheercontroller** en klik op Eigenschappen. Klik op de pagina **Tableau Server - Beheercontroller - eigenschappen** op het tabblad Aanmelden.
4. Wijzig op het tabblad Aanmelden de `Network Service` naar uw Uitvoeren als service-account. Voer het wachtwoord in en klik vervolgens op OK.
5. Klik in de Microsoft-beheerconsole Services (lokaal) met de rechtermuisknop op **Tableau Server - Beheercontroller** en klik vervolgens op Opnieuw starten.

## Stap 3: Wijzig tijdelijk het aanmeldingsaccount voor de Tableau Server - ATR-service

**Opmerking:** deze stap is van toepassing op versie 2023.1.3 of hoger, 2022.3.7 of hoger, 2022.1.15 of hoger. Vanaf deze versies wordt de ATR-service ook geïnstalleerd als u de oudere activeringsmethode gebruikt.

1. Meld u aan op dezelfde computer die u in stap 1 hierboven hebt gecontroleerd.
2. Open de Microsoft-beheerconsole. (Een snelle manier om deze console te openen is door in het Windows-menu Start te zoeken naar `Services`.)
3. Klik met de rechtermuisknop op **Tableau Server - ATR-service** en klik op Eigenschappen.
4. Klik op de pagina **Tableau Server - ATR-service - eigenschappen** op het tabblad Aanmelden.
5. Wijzig op het tabblad Aanmelden de `Local System account` naar uw Uitvoeren als service-account. Voer het wachtwoord in en klik vervolgens op OK.
6. Klik in de Microsoft-beheerconsole Services (lokaal) met de rechtermuisknop op **Tableau Server - ATR-service** en klik vervolgens op Opnieuw starten.

## Stap 4: Activeer, vernieuw of deactiveer Tableau-productcodes

Terwijl de Tableau Server - Beheercontroller wordt uitgevoerd onder uw Uitvoeren als service-account, kunt u de Tableau-productcode activeren, vernieuwen of deactiveren.

- Zie [Tableau Server activeren en registreren](https://help.tableau.com/current/server/nl-nl/activate.htm) als u deze wilt activeren als onderdeel van het installatieproces.
- Zie [Vervaldatum en kenmerken voor de productcode vernieuwen](https://help.tableau.com/current/server/nl-nl/license_refresh.htm) als u een productcode wilt vernieuwen.
- Zie [tsm licenses deactivate](https://help.tableau.com/current/server/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) als u een productcode wilt deactiveren.

## Stap 5: Zet het aanmeldingsaccount terug naar Network Service (Beheercontroller)

Nadat u de productcodebewerking hebt voltooid, moet u het aanmeldingsaccount voor Tableau Server - Beheercontroller terugzetten naar het account `Network Service`.

Zet het aanmeldingsaccount voor de beheercontroller terug:

1. Open de Microsoft-beheerconsole Services (lokaal).
2. Klik met de rechtermuisknop op **Tableau Server - Beheercontroller** en klik op Eigenschappen. Klik op de pagina **Tableau Server - Beheercontroller - eigenschappen** op het tabblad Aanmelden.
3. Klik op het tabblad Aanmelden op de knop Bladeren.
4. Voer in het dialoogvenster Gebruiker selecteren de tekst `Network Service` op en klik vervolgens op OK om de naam op te lossen en terug te keren naar het tabblad Aanmelden.
5. Wis op het tabblad Aanmelden de wachtwoorden van het account `Network Service` en klik vervolgens op OK.
6. Klik in de Microsoft-beheerconsole Services (lokaal) met de rechtermuisknop op **Tableau Server - Beheercontroller** en klik vervolgens op Opnieuw starten.

## Stap 6: Zet het aanmeldingsaccount terug naar Lokaal systeemaccount (ATR-service)

Als u het aanmeldingsaccount voor de Tableau Server- ATR-service hebt gewijzigd (stap 3 hierboven) nadat u de productcodebewerking hebt voltooid, moet u het aanmeldingsaccount weer terugzetten naar het `Network Service`\-account.

Zet het aanmeldingsaccount voor de ATR-service terug:

1. Open de Microsoft-beheerconsole Services (lokaal).
2. Klik met de rechtermuisknop op **Tableau Server - ATR-service** en klik op Eigenschappen.
3. Klik op de pagina Tableau Server ATR-service - eigenschappen op het tabblad Aanmelden.
4. Selecteer op het tabblad Aanmelden het Lokaal systeemaccount en klik op OK.
5. Klik in de Microsoft-beheerconsole Services (lokaal) met de rechtermuisknop op **Tableau Server - ATR-service** en klik vervolgens op Opnieuw starten.