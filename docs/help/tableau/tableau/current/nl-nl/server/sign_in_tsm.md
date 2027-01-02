---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 277f6e0b20e3d19290edf5782728ade7e0d6f428390547114adf6b44f2d10557
title: Aanmelden bij webgebruikersinterface van Tableau Services Manager
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aafb11f8006c5eb9df846ab7e2874878fd2ac53640dce579d9d1a9cb2b3452be
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aanmelden bij webgebruikersinterface van Tableau Services Manager

In dit onderwerp wordt uitgelegd hoe u zich moet aanmelden bij de webgebruikersinterface van Tableau Services Manager (TSM). De TSM-webpagina's worden gebruikt om Tableau Server-instellingen te configureren, zoals gebruikersverificatie, serverprocessen, caching en andere servergerelateerde instellingen. U kunt TSM ook configureren via een opdrachtregelshell. Zie [Informatie over de tsm-opdrachtregel](https://help.tableau.com/current/server/nl-nl/tsm.htm).

> [!IMPORTANT]
> 
> **Belangrijk:** aanmelden bij TSM is _niet_ hetzelfde als aanmelden bij Tableau Server. TSM wordt gebruikt om de server te configureren. Hiervoor is een account met beheerdersrechten vereist op de computer waarop TSM draait. Afhankelijk van de manier waarop uw bedrijf is georganiseerd, kan de TSM-beheerder een gebruiker zijn die geen Tableau Server-account heeft. Een Tableau Server-beheerder heeft toegang tot beheerpagina's voor het maken en bewerken van sites, gebruikers, producten en andere inhoudsgerelateerde taken. Zie [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server/nl-nl/sign_in_server_admin.htm) voor informatie over het aanmelden bij Tableau Server als Tableau Server-beheerder.

Als u Tableau Desktop gebruikt en u wilt zich aanmelden bij Tableau Server om inhoud en databronnen te publiceren of te openen, raadpleegt u [Aanmelden bij Tableau Server in Desktop](https://help.tableau.com/current/pro/desktop/nl-nl/sign_in_server.htm).

## Vereisten

- Het account waarmee u zich aanmeldt bij TSM moet geautoriseerd zijn om wijzigingen aan te brengen op de lokale computer waarop Tableau Server is geïnstalleerd.
    
    Standaard moet het account dat u gebruikt om u aan te melden bij TSM lid zijn van de groep Beheerders op de Windows-computer waarop Tableau Server is geïnstalleerd. U kunt er ook voor kiezen om een Windows-groep op te geven voor TSM-beheer. Zie [Een aangepaste TSM-beheergroep configureren](https://help.tableau.com/current/server/nl-nl/security_tsm_admin_group.htm).
- Als u een gedistribueerde implementatie van Tableau Server uitvoert, voert u de hostnaam of het IP-adres in van de computer waarop het eerste knooppunt wordt uitgevoerd. De referenties die u invoert, moeten beheerdersrechten hebben voor de computer waarop het eerste knooppunt draait, zoals hierboven aangegeven.
- Geef een HTTPS-protocol op in de server-URL. Tableau Server installeert een zelfondertekend certificaat als onderdeel van het installatieproces. Daarom moet het protocol worden gespecificeerd als `https`. Zie [TSM-clients verbinden](https://help.tableau.com/current/server/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over het zelfondertekende certificaat en certificaatvertrouwen voor TSM-verbindingen.
- Geef de poort op voor de TSM-webgebruikersinterface (`8850`) in de URL.
- Als u een lokale firewall uitvoert, opent u poort 8850.
- U moet de hostnaam of het IP-adres opgeven van de computer waarop TSM draait. Als u een loadbalancing- of proxyoplossing vóór Tableau Server hebt ingesteld, hoeft u het loadbalancer- of proxyadres niet op te geven.
- Als best practice voor de beveiliging is het raadzaam om de TSM-poort niet bloot te stellen (standaard is dit de TSM-poort, `8850`) aan internet.

## Aanmelden bij de TSM-webgebruikersinterface

1. Open een browser, voer de URL van Tableau Server in en voeg de speciale poort voor de TSM-webgebruikersinterface toe.
    
    Hier volgen enkele voorbeelden van URL's:
    
    `https://localhost:8850/` (als u rechtstreeks op de servercomputer werkt)
    
    `https://MarketingServer:8850/` (als u de naam van de server kent)
    
    `https://10.0.0.2:8850/` (als u het IP-adres van de server kent)
2. Voer op de aanmeldingspagina die wordt weergegeven uw beheerdersgebruikersnaam en -wachtwoord in.
    
    **Opmerking:** Tableau Server maakt en configureert een zelfondertekend certificaat tijdens het installatieproces. Dit certificaat wordt gebruikt om het verkeer naar de TSM-webgebruikersinterface te versleutelen. Omdat het een zelfondertekend certificaat is, wordt het certificaat standaard niet vertrouwd door uw browser. Als u vanaf een externe computer (dus niet in het Tableau Server-cluster) inlogt bij de TSM-webgebruikersinterface, geeft uw browser een waarschuwing weer over de betrouwbaarheid van het certificaat voordat u verbinding kunt maken.
    
    ![inlogpagina voor Tableau Services Manager. vereist een account met lokale beheerdersrechten](/tableau/current/nl-nl/server/nl-nl/Img/login-tsm-gui.png)