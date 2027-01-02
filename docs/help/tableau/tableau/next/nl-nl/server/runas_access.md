---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a284f7b2e7b92454d31b4c90d666f33fa84b9873713a807e99ed0f92e15e4df4
title: Datatoegang met het ’Uitvoeren als service’-account
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/runas_access.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/runas_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 594b2504c181379b91aa59a961fe7447767b2fbbc0eb4b248ee11080ea0213ed
description: Understand data access with the Run As service account under Windows Authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datatoegang met het ’Uitvoeren als service’-account

Wanneer Windows-verificatie is geconfigureerd, heeft het ’Uitvoeren als service’-account lees- en querymachtigingen nodig voor de databases die door Tableau Server worden geopend. Zoals ontworpen, resulteren de machtigingen voor ’Uitvoeren als service’-account in toegang tot dezelfde databases door Tableau Server-gebruikers met de rol _Creator_ of _Explorer (kan publiceren)_. Gebruikers met deze rollen kunnen de databases openen en bekijken met hetzelfde toegangsniveau als het ’Uitvoeren als service’-account wanneer ze verbinding maken met de databases via de optie Windows-verificatie in Tableau Server.

Een gebruiker met de rol Creator kan bijvoorbeeld alle databases bekijken waaraan toegang is verleend tot het ’Uitvoeren als service’-account.

Als de Creator-gebruiker de hostnaam van de database opgeeft en Windows-verificatie selecteert bij het maken van een nieuwe databron via een webbrowser, kan de gebruiker de databases bekijken die zijn gemachtigd voor het ’Uitvoeren als service’-account.

De weergaverechten voor databaseassets zijn niet beperkt tot gebruikers die verbinding maken met Tableau Server via een webbrowser. Geavanceerde gebruikers met dezelfde rollen hebben als hierboven vermeld en met kennis van namen van databaseservers, kunnen ook werkmappen maken met Tableau Desktop waarmee ze de databases kunnen bekijken waarvoor machtigingen zijn verleend voor het ’Uitvoeren als service’-account.

De hier beschreven functionaliteit is universeel voor alle databronnen die toegankelijk zijn via het ’Uitvoeren als service’-account. Ongeacht hoe gebruikers zich verifiëren bij Tableau Server. Zelfs als gebruikers zich bijvoorbeeld met Kerberos of SAML bij Tableau Server verifiëren, hebben ze nog steeds dezelfde toegang tot alle databronnen die zijn geconfigureerd met ’Uitvoeren als service’. Gebruikers met de machtiging Creator of Explorer (kan publiceren) hebben toegang tot alle data die zijn gemachtigd voor het ’Uitvoeren als service’-account.

## Aanbevelingen

Of gebruikerstoegang tot databases in deze scenario's acceptabel is, moet door uw organisatie worden beoordeeld. Door het gebruik en de reikwijdte van het ’Uitvoeren als service’-account te beperken, wordt de kans op onbedoelde toegang van gebruikers tot database-inhoud over het algemeen kleiner. Als u het gebruik en de reikwijdte van het ’Uitvoeren als service’-account beperkt, betekent dit echter mogelijk ook dat u en uw gebruikers meer referentiebeheer moeten uitvoeren.

Evalueer de volgende aanbevelingen in de context van uw zakelijke behoeften en beleidsregels voor datatoegang.

- Zorg er allereerst voor dat u alle gebruikers vertrouwt die de rol Creator of Explorer (kan publiceren) hebben. U vertrouwt erop dat deze gebruikers op integere wijze acties in Tableau uitvoeren.
- Als u niet alle gebruikers kunt vertrouwen die publicatierechten hebben voor databronnen die toegankelijk zijn via het ’Uitvoeren als service’-account, kunt u overwegen om referenties voor die databronnen in te sluiten.
- Als een databron niet is ingesteld voor automatische extractvernieuwingen, dat wil zeggen dat de databron primair wordt benaderd via een liveverbinding, kunt u mogelijk Kerberos-delegatie gebruiken. Zie [Kerberos-delegatie inschakelen](https://help.tableau.com/v0.0/server/nl-nl/kerberos_delegation.htm) voor vereisten.