---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9abc850862eced03ed3fc9a6a19d569ea7786c1e2070aef48cd23312526fe8b0
title: SAML-vereisten voor Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/saml_online_requ.md
canonical_url: https://help.tableau.com/current/online/nl-nl/saml_online_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bce57b0b1c6e1819aa50075b4b4ab01964110dc78087b9eff0203dc39e5954f
description: Review the SAML requirements for Tableau Cloud and TCM.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAML-vereisten voor Tableau Cloud

Voordat u SAML configureert voor Tableau Cloud of Tableau Cloud Manager (TCM), dient u te verkrijgen wat u nodig hebt om aan de vereisten te voldoen.

- [Vereisten voor identiteitsproviders (IdP) voor Tableau-configuratie](#idp-reqs)
- [Opmerkingen en vereisten over SAML-compatibiliteit](#compatibility-notes)
- [SAML SSO gebruiken in Tableau-clienttoepassingen](#saml-sso-tableau-client)
- [Effecten van het wijzigen van het verificatietype in Tableau Bridge](#bridge-consequences)
- [XML-datavereisten](#xml-data-reqs)

**Opmerking:** voor het inschakelen van SAML-verificatie voor Tableau Cloud en TCM zijn een afzonderlijke configuratie en app-integratie vereist.

## Vereisten voor identiteitsproviders (IdP) voor Tableau-configuratie

Om Tableau Cloud of TCM voor SAML te configureren, hebt u het volgende nodig:

- **SSO met MFA is ingeschakeld.** Vanaf februari 2022 is meervoudige verificatie (MFA) via uw SAML SSO-identiteitsprovider (IdP) een vereiste voor Tableau.
    
    > [!WARNING]
    > 
    > **Belangrijk:** naast deze vereisten raden we u aan een sitebeheerdersaccount voor Tableau Cloud toe te wijzen dat altijd is geconfigureerd voor [TableauID met MFA](https://help.tableau.com/current/online/nl-nl/to_security_mfa.htm). In het geval van een probleem met SAML of de IdP zorgt een speciaal Tableau met MFA-account dat u altijd toegang hebt tot uw site.
- Beheerderstoegang tot uw Tableau Cloud\-site of -tenant. U moet beheerdersrechten hebben voor de Tableau Cloud\-site of -tenant waarvoor u SAML wilt inschakelen.
- Lijst met gebruikers die SSO gebruiken om toegang te krijgen tot Tableau Cloud of TCM. Maak een lijst van de gebruikersnamen (in de vorm van een e-mailadres) van de gebruikers aan wie u toegang tot Tableau wilt verlenen via SSO (eenmalige aanmelding).
- IdP-account dat SAML 2.0 ondersteunt. U hebt een account nodig bij een externe identiteitsprovider. Enkele voorbeelden zijn PingFederate, SiteMinder en Open AM. De IdP moet SAML 2.0 ondersteunen. U moet beheerdersrechten voor dat account hebben.
- SHA256 wordt gebruikt als ondertekeningsalgoritme. Sinds mei 2020 blokkeert Tableau IdP-asserties en certificaten die zijn ondertekend met het SHA-1-algoritme.
- IdP-provider die het importeren en exporteren van XML-metadata ondersteunt. Hoewel een handmatig gemaakt metadatabestand wellicht werkt, kan de technische ondersteuning van Tableau u niet helpen bij het genereren van het bestand of bij het oplossen van problemen.
- IdP-provider die een maximale tokenleeftijd van 24 dagen of minder (2.073.600 seconden) afdwingt. Als de IdP een maximale leeftijd voor tokens toestaat die langer is dan de maximale leeftijdsinstelling in Tableau (2.073.600 seconden), herkent Tableau het token niet als geldig. In dit scenario ontvangen gebruikers foutmeldingen (_Het aanmelden is mislukt. Probeer het nog eens._) wanneer u probeert in te loggen bij Tableau Cloud of TCM.

## Opmerkingen en vereisten over SAML-compatibiliteit

- SP of IdP geïnitieerd: Tableau ondersteunt SAML-verificatie die begint bij de identiteitsprovider (IdP) of serviceprovider (SP).
- **Eenmalig afmelden (SLO)**: Tableau ondersteunt SLO's die zowel door de serviceprovider (SP) als door de identiteitsprovider (IdP) zijn geïnitieerd.
    
    **Opmerking:** om de URL voor SLO voor uw site of tenant te verkrijgen, downloadt en raadpleegt u het XML-metadatabestand dat uw Tableau Cloud-site of -tenant genereert. U kunt dit bestand vinden op _een_ van de volgende locaties:
    
    - Ga in Tableau Cloud naar Instellingen > Verificatie > Nieuwe configuratie of Configuratie bewerken.
    - Ga in TCM naar Instellingen > Verificatie.
- tabcmd en REST API: als u [tabcmd](https://help.tableau.com/current/online/nl-nl/tabcmd.htm) of de [Tableau REST-API](https://help.tableau.com/current/api/rest_api/nl-nl/help.htm "Opent de Help bij de REST API in een nieuw tabblad") wilt gebruiken, moeten gebruikers zich aanmelden bij Tableau Cloud met een persoonlijk toegangstoken (PAT). Als u de [REST-API voor Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/nl-nl/reference/index.html "Opent de Help bij de TCM REST API op een nieuw tabblad")moeten gebruikers zich bij TCM aanmelden met een persoonlijke toegangstoken (PAT).
- Versleutelde asserties: Tableau ondersteunt zowel platte tekst- als versleutelde asserties.
- **Hernieuwde configuratie van Tableau Bridge vereist**: Tableau Bridge ondersteunt SAML-verificatie. Maar voor een wijziging in de verificatie moet de Bridge-client opnieuw worden geconfigureerd. Zie [Effecten van het wijzigen van het verificatietype in Tableau Bridge](#bridge-consequences) voor informatie.
- **Vereist ondertekeningsalgoritme**: voor alle nieuwe SAML-certificaten, vereist Tableau Cloud of TCM het SHA256-ondertekeningsalgoritme (of hoger).
- **RSA-sleutel- en ECDSA-curvegrootte**: het IdP-certificaat moet een RSA-sleutelsterkte van 2048 of een ECDSA-curvegrootte van 256 hebben.
- **NameID-kenmerk**: Tableau vereist het NameID-kenmerk in de SAML-reactie.
- **Aangepaste domeinen:** Als u een [Een aangepast domein gebruiken met Tableau Cloud](https://help.tableau.com/current/online/nl-nl/custom_domain.htm) voor uw Tableau Cloud-site instelt, moet u zowel de Tableau Cloud-entiteits-ID als de ACS-URL in de toepassingsinstellingen van uw IdP bijwerken, zodat het aangepaste domein wordt weergegeven. Als uw aangepaste domein bijvoorbeeld `analytics.example.com` is, werkt u deze URL's bij zodat ze dat domein gebruiken in plaats van de standaard Tableau Cloud-URL's.

## SAML SSO gebruiken in Tableau-clienttoepassingen

**Opmerking:** dit is alleen van toepassing op Tableau Cloud.

Tableau Cloud\-gebruikers met SAML-referenties kunnen zich ook bij hun site aanmelden via Tableau Desktop of de Tableau Mobile-app. Voor de beste compatibiliteit raden we aan dat de versie van de Tableau-clienttoepassing overeenkomt met die van Tableau Cloud.

Om verbinding te maken met Tableau Cloud vanuit Tableau Desktop of Tableau Mobile wordt een door de serviceprovider geïnitieerde verbinding gebruikt.

### Geverifieerde gebruikers terugsturen naar Tableau-clients

Wanneer een gebruiker zich aanmeldt bij Tableau Cloud (met een door SP geïnitieerde workflow), verzendt Tableau Cloud een SAML-verzoek (`AuthnRequest`) dat de **RelayState** waarde van de Tableau-toepassing bevat naar de IdP. Als de gebruiker is aangemeld bij Tableau Cloud vanuit een Tableau-client zoals Tableau Desktop of Tableau Mobile, is het belangrijk dat de RelayState-waarde wordt geretourneerd in de SAML-respons van de IdP naar Tableau zodat gebruikers naar een specifieke Tableau-resource worden geleid.

Wanneer de gebruiker het aanmeldingsproces voor Tableau Cloud rechtstreeks vanuit de IdP start (met behulp van een door de IdP geïnitieerde workflow), kan de IdP een **RelayState**\-waarde in de SAML-respons opnemen om gebruikers naar een specifieke Tableau-resource te leiden. De RelayState-waarde kan bijvoorbeeld worden ingesteld op `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]`.

Wanneer de RelayState-waarde in deze scenario's niet correct wordt geretourneerd, worden gebruikers naar hun Tableau Cloud\-startpagina in de webbrowser geleid, in plaats van te worden teruggeleid naar de toepassing waarmee ze zich hebben aangemeld.

Werk samen met uw identiteitsprovider en interne IT-team om te bevestigen dat deze waarde wordt opgenomen als onderdeel van de SAML-respons van de IdP.

### Effecten van het wijzigen van het verificatietype in Tableau Bridge

Wanneer u het verificatietype van de site wijzigt of de IdP aanpast, moeten uitgevers die Tableau Bridge gebruiken voor geplande extractvernieuwingen de client loskoppelen en opnieuw koppelen, en opnieuw verfiëren met de nieuwe methode of IdP-configuratie.

Bij oudere schema's worden alle databronnen verwijderd wanneer u de Bridge-client ontkoppelt. Daarom moet u de vernieuwingsschema's opnieuw instellen. Voor online schema's moet u, nadat u de client opnieuw hebt gekoppeld, de Bridge-clientpool opnieuw configureren.

De wijziging in het verificatietype heeft geen invloed op live Bridge-query's of vernieuwingen die rechtstreeks vanaf de Tableau Cloud-site worden uitgevoerd (zoals voor onderliggende data in de cloud).

We raden aan om Bridge-gebruikers te waarschuwen voor wijzigingen in hun siteverificatie voordat u deze doorvoert. Anders worden ze hiervan op de hoogte gesteld door verificatiefouten die ze van de Bridge-client ontvangen, of wanneer de client opent met een leeg databrongebied.

## XML-datavereisten

U configureert SAML met XML-metadatadocumenten die worden gegenereerd door Tableau Cloud of TCM en door de IdP. Tijdens het verificatieproces wisselen de IdP en Tableau verificatie-informatie uit met deze XML-documenten. Als de XML niet aan de vereisten voldoet, kunnen er fouten optreden bij het configureren van SAML of wanneer gebruikers zich proberen aan te melden.

### HTTP POST en HTTP REDIRECT

Tableau Cloud of TCM ondersteunt HTTP POST- en REDIRECT-verzoeken voor SAML-communicatie. In het XML-document met SAML-metadata dat door de IdP wordt geëxporteerd, kan het kenmerk `Binding` worden ingesteld op:

- HTTP-POST
- HTTP-REDIRECT
- HTTP-POST-SimpleSign

### Lidmaatschap van een dynamische groep met behulp van SAML-asserties

**Opmerking:** dit is alleen van toepassing op Tableau Cloud.

Sinds juni 2024 (Tableau 2024.2) geldt dat als SAML is geconfigureerd en de instelling van deze optie is ingeschakeld, u het groepslidmaatschap dynamisch kunt beheren via aangepaste claims die zijn opgenomen in het SAML XML-antwoord dat wordt verzonden door de identiteitsprovider (IdP).

Indien geconfigureerd, verzendt de IdP tijdens gebruikersverificatie de SAML-assertie die twee aangepaste claims voor groepslidmaatschap bevat: voor de groep (`https://tableau.com/groups`) en voor groepsnamen (bijvoorbeeld 'Groep1' en 'Groep2') waarin de gebruiker zich moet bevinden. Tableau valideert de assertie en maakt vervolgens toegang mogelijk tot de groepen en de inhoud waarvan de machtigingen afhankelijk zijn van die groepen.

Zie [Lidmaatschap van een dynamische groep met behulp van asserties](https://help.tableau.com/current/online/nl-nl/to_add_users_groups.htm#assertions) voor meer informatie.

**Voorbeeld van een SAML-XML-respons**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="https://tableau.com/groups"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group1
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group2
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>

### Gebruikerskenmerken in SAML-asserties

**Opmerking:** dit is alleen van toepassing op Tableau Cloud.

Met ingang van oktober 2025 (Tableau 2025.3) kunt u, als de mogelijkheid geconfigureerd en ingeschakeld is, asserties voor gebruikerskenmerken doorgeven uit de SAML XML-respons die door de identiteitsprovider (IdP) tijdens het aanmelden naar Tableau Cloud wordt verzonden. Deze gebruikerskenmerken kunnen worden gebruikt met de functies voor gebruikerskenmerken van Tableau (`USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) om inhoud dynamisch te beheren en aan te passen. Tableau valideert de assertie en geeft vervolgens toegang tot de inhoud.

Zie [De toegang tot data aanpassen en beheren met behulp van gebruikerskenmerken](https://help.tableau.com/current/online/nl-nl/saml_config_site.htm#user_attributes) voor meer informatie.

**Voorbeeld van een SAML-XML-respons**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="Region"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South West
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>