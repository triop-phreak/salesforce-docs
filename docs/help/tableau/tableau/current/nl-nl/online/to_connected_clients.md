---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 302b663538d14a477a869674c6efb7ef0b2c1d608c2d3eee176162902f57acb7
title: Sites openen vanuit verbonden clients
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_connected_clients.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ef409baf0b35fc426f4172a7f42f7243b3d1786e7eb72d9493cb5062ca5e046
description: Manage direct access to sites from connected Tableau clients.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Toegang tot sites vanaf verbonden clients

Standaard, stelt Tableau Cloud gebruikers in staat om rechtstreeks vanaf een Tableau-_client_ toegang te krijgen tot hun sites Deze toegang is toegestaan nadat de gebruiker bij de eerste aanmelding vanaf de client zijn/haar referenties heeft verstrekt. Een client is in dit geval een Tableau-toepassing of -service die informatie met Tableau Cloud kan uitwisselen. Voorbeelden van Tableau-clients zijn Tableau Desktop, Tableau Prep Builder, Tableau Bridge en Tableau Mobile.

Tableau Cloud maakt verbinding met een _client_ mogelijk door middel van een veilig -vernieuwingstoken waarmee een gebruiker op unieke wijze wordt geïdentificeerd wanneer deze zich vanaf de client aanmeldt.

### Vereiste voor verbonden clients voor Tableau Bridge

De optie van standaard _verbonden client_ moet ingeschakeld blijven zodat de site Tableau Bridge-clients onbeheerd kan uitvoeren en, indien ingeschakeld, meervoudige verificatie met Tableau-verificatie ondersteunt. Als verbonden clients voor de site zijn uitgeschakeld, ondersteunt Bridge alleen verificatie op basis van gebruikersnamen en wachtwoorden van Tableau.

**Opmerking:** Als meervoudige verificatie is ingeschakeld met Tableau-verificatie, moet op Bridge-clients Tableau Bridge-versie 2021.1 worden uitgevoerd. Zie [Meervoudige verificatie en Tableau Cloud](https://help.tableau.com/current/online/nl-nl/security_auth.htm#mfa_requirement) voor meer informatie over Tableau met meervoudige verificatie.

## Over het verlopen van vernieuwingstokens

De sessies van verbonden clients worden beheerd door -vernieuwingstokens. Na een succesvolle aanmelding bij Tableau Cloud vanaf de verbonden client wordt er een vernieuwingstoken gegenereerd. Als het vernieuwingstoken veertien dagen niet is gebruikt, vervalt deze. Nadat het vernieuwingstoken is verlopen, is er een nieuwe aanmelding bij Tableau Cloud vanaf de verbonden client vereist.

Als een vernieuwingstoken van een regelmatig wordt gebruikt, is de vervaldatum afhankelijk van wanneer een site is geactiveerd. Vernieuwingstokens die zijn gegenereerd op sites die in juni 2023 (Tableau 2023.2) of later zijn geactiveerd, verlopen na 180 dagen. Vernieuwingstokens die op alle andere sites zijn gegenereerd, verlopen na een jaar.

Nadat een vernieuwingstoken is verlopen, moet de gebruiker zich vanaf de verbonden client aanmelden om opnieuw een geverifieerde verbinding met Tableau Cloud tot stand te brengen.

## Afmelden voor het toestaan van verbonden clients

Sitebeheerders kunnen deze functionaliteit uitschakelen, zodat gebruikers zich bij elk bezoek aan Tableau Cloud opnieuw moeten aanmelden.

Het is raadzaam om u af te melden voor het toestaan van verbonden clients als SAML op uw site is ingeschakeld en u ervoor wilt zorgen dat gebruikers geen toegang hebben tot Tableau Cloud wanneer ze uit de SAML-directory van de IdP worden verwijderd.

1. Meld u met uw sitebeheerdersreferenties aan bij de Tableau Cloud\-site.
2. Selecteer Instellingen en selecteer vervolgens het tabblad Verificatie.
3. Schakel onder Verbonden clients het selectievakje Clients mogen automatisch verbinding maken met deze Tableau Cloud-site uit.

Als u zich afmeldt voor verbonden clients, houd dan rekening met de volgende punten:

- Sommige clients bieden het selectievakje 'Mij onthouden' aan, waarmee gebruikers hun gebruikersnaam kunnen laten onthouden. Gebruikers moeten altijd hun wachtwoord opgeven.
- Voor sites die zijn geconfigureerd voor eenmalige aanmelding met SAML-verificatie, hebben gebruikers direct toegang tot de site nadat ze zich voor de eerste keer hebben aangemeld. Ze kunnen dit doen als ze zich niet expliciet afmelden door op de link Afmelden te klikken.

## De verbonden clients van een gebruiker verwijderen

Sitebeheerders kunnen verbonden clients (vernieuwingstokens) verwijderen die aan een bepaalde gebruiker zijn gekoppeld, bijvoorbeeld als de gebruiker geen lid meer is van de site of een bericht ziet over het overschrijden van het maximale aantal clients in zijn account.

1. Selecteer Gebruikers en selecteer op de pagina Sitegebruikers de link op de weergavenaam van de gebruiker.
2. Selecteer het tabblad Instellingen op de pagina van de gebruiker.
3. Verwijder de desbetreffende clients in het gedeelte Verbonden clients.

Gebruikers kunnen ook naar hun pagina Mijn accountinstellingen gaan om specifieke clients te verwijderen.

## Het gebruik van vernieuwingstokens monitoren

Als u Tableau Cloud met Advanced Management hebt, kunt u met behulp van het activiteitenlogboek het gebruik van vernieuwingstokens monitoren. Gebeurtenissen over het gebruik van vernieuwingstokens die in het activiteitenlogboek worden vastgelegd, zijn onder andere (maar niet uitsluitend): token uitgegeven, token ingewisseld en token ingetrokken. Zie [Sitegebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm) voor meer informatie over deze gebeurtenissen.

## Zie ook

[Aanmelden bij Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_signin.htm)

[OAuth-verbindingen](https://help.tableau.com/current/online/nl-nl/protected_auth.htm)