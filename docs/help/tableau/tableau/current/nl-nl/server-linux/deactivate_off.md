---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10279fb41bd841e0982281aa45b6c1920e0333672783df8382387e66457bc920
title: Tableau Server offline deactiveren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/deactivate_off.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/deactivate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d462d8e2c025341fefe568ecad82823e73f2d9551e5e54a4e979f5c10d79177c
description: Deactivate Tableau Server offline using a second internet-connected computer.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server offline deactiveren

Als Tableau Server geen internettoegang heeft, kunt u de instructies in dit onderwerp gebruiken om Tableau Server te deactiveren. Om dit activeringsproces te voltooien, hebt u een tweede computer nodig die toegang heeft tot het internet.

**Opmerking:** op dit moment kunt u Tableau Server 2023.1.0 of hoger niet deactiveren als de ATR-service is ingeschakeld in uw Tableau Server-implementatie. Zie het artikel [Tableau Server 2023.1+: Offline licentiedeactivering met ATR niet beschikbaar](https://help.salesforce.com/s/articleView?id=001534333&type=1) voor meer informatie.

1. Op het initiële knooppunt van Tableau Server maakt u een directory om het offline deactiveringsbestand op te slaan dat in de volgende stap wordt gemaakt.
2. Log in bij TSM met een Tableau-beheerdersaccount en voer vervolgens de volgende opdracht uit:
    
    `tsm licenses get-offline-deactivation-file -k <productkey> -o <deactivation-file-directory>`
3. Verplaats het bestand `TableauOfflineDeactivationRequest.tlq` van de deactiveringsbestanddirectory die u in de vorige opdracht hebt opgegeven naar een vertrouwde computer met internettoegang.
4. Open een webbrowser op de vertrouwde computer met internettoegang en bezoek de Tableau-pagina [Productactiveringen](http://www.tableau.com/nl-nl/support/drivers/activation). Volg de instructies op die pagina om uw bestand `TableauOfflineDeactivationRequest.tlq` in te dienen.
    
    **Opmerking:** Dit proces werkt niet met de Microsoft Edge-browser.
5. Sla wanneer hierom wordt gevraagd het productcoderetourbestand (`return.tlr`) van de pagina **Productactiveringen** op.
6. Verplaats het productcoderetourbestand (`return.tlr`) vanaf de vertrouwde computer met internettoegang naar het initiële knooppunt van Tableau Server waarop de licentieserverservice wordt uitgevoerd.
7. Log in bij TSM met een Tableau-beheerdersaccount en voer vervolgens de volgende opdracht uit:
    
    `tsm licenses deactivate -f <path-to-license-key-return-file>`
    
    `tsm restart`
    
    **Opmerking**: De stap `tsm restart` is alleen van toepassing als de server nog één of meer geldige licenties heeft. Nadat alle licenties zijn gedeactiveerd, kan Tableau Server niet meer opstarten en zal het uitvoeren van tsm restart ertoe leiden dat de server in een beperkte staat blijft.