---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e8df1382462f8c66191fd9767b6b9359784d7396e1a1b39fb55230008343286
title: Tableau Server configureren voor OpenID Connect
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/openid_auth_server_config.md
canonical_url: https://help.tableau.com/current/server/nl-nl/openid_auth_server_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea0a4c53006ffc90153d599922c31ac6c15f52a331db08547017141cf2470434
description: Configure Tableau Cloud or TCM to use OpenID Connect for single sign-on.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server configureren voor OpenID Connect

In dit onderwerp wordt beschreven hoe u Tableau Server configureert om OpenID Connect (OIDC) te gebruiken voor eenmalige aanmelding (SSO).Dit is één stap in een proces dat uit meerdere stappen bestaat.De volgende onderwerpen bieden informatie over het configureren en gebruiken van OIDC met Tableau Server.

1. Overzicht van [OpenID Connect](https://help.tableau.com/current/server/nl-nl/openid_auth.htm)
2. [De identiteitsprovider voor OpenID Connect configureren](https://help.tableau.com/current/server/nl-nl/openid_auth_idp_config.htm)
3. Tableau Server configureren voor OpenID Connect (dit onderwerp)
4. [Aanmelden bij Tableau Server met OpenID Connect](https://help.tableau.com/current/server/nl-nl/openid_auth_signing_in.htm)

**Opmerkingen:**

- Voordat u de hier beschreven stappen uitvoert, dient u de OpenID-identiteitsprovider (IdP) te configureren, zoals wordt beschreven in [De identiteitsprovider voor OpenID Connect configureren](https://help.tableau.com/current/server/nl-nl/openid_auth_idp_config.htm).
- De procedures die in dit onderwerp worden beschreven, kunnen van toepassing zijn op OIDC-verificatie die is geconfigureerd met identiteitspools.Volg echter eerst de instructies in [Gebruikers inrichten en verifiëren met identiteitspools](https://help.tableau.com/current/server/nl-nl/identity_pools.htm) en kom zo nodig terug op dit onderwerp.
- De Tableau REST API en tabcmd bieden geen ondersteuning voor eenmalige aanmelding (SSO) via OIDC.Als gebruikers [tabcmd](https://help.tableau.com/current/server/nl-nl/tabcmd.htm) of de [REST-API](https://help.tableau.com/current/api/rest_api/nl-nl/help.htm "Opent de Help bij de REST API in een nieuw tabblad") willen gebruiken, moeten ze zich aanmelden bij Tableau Server met behulp van een TableauID-account.

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850.Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Selecteer op het tabblad CONFIGURATIE achtereenvolgens Gebruikersidentiteit en -toegang > Verificatiemethode.
3. Selecteer onder Verificatiemethode de optie OpenID Connect in het vervolgkeuzemenu.
4. Selecteer onder OpenID Connect de optie OpenID-verificatie inschakelen voor de server.
5. Voer de OpenID-configuratiegegevens voor uw organisatie in:
    
    ![Afbeelding van een OpenID Connect-configuratie in TSM](/tableau/current/nl-nl/server/nl-nl/Img/tsm_ui_oidc.png)
    
    **Opmerkingen:**
    
    - Voor **Stap 3**: als uw provider afhankelijk is van een configuratiebestand dat op de lokale computer wordt gehost (in plaats van een bestand dat op een openbare URL wordt gehost), geeft u het bestand op met de [tsm authentication openid <commands>](https://help.tableau.com/current/server/nl-nl/cli_authentication_tsm.htm#TSMOIDC).Gebruik de optie `--metadata-file <file_path>` om een lokaal IdP-configuratiebestand op te geven.
    - Voor **Stap 4:** met ingang van Tableau Server 2025.3 kunt u eenmalige afmelding inschakelen en een URL opgeven waarnaar uw gebruikers worden doorgestuurd nadat ze zijn afgemeld.
    - Voor stap 5: vanaf Tableau Server 2026.2 kunt u gebruikerskenmerken en de bijbehorende functies inschakelen als onderdeel van de OIDC-verificatieworkflow.Zie [Gebruikerskenmerken in OIDC-claims](https://help.tableau.com/current/server/nl-nl/openid_auth.htm#user_attributes) voor meer informatie.
6. Klik op Lopende wijzigingen opslaan nadat u uw configuratiegegevens hebt ingevoerd.
7. Klik op Lopende wijzigingen boven aan de pagina:
    
    ![De werkbalk van Tableau Server Manager geeft aan dat er wijzigingen in behandeling zijn.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-ui-pending-changes-btn.png)
8. Klik op Wijzigingen toepassen en opnieuw starten.

De procedure in deze sectie legt uit hoe u de TSM-opdrachtregelinterface gebruikt om OpenID Connect te configureren.U kunt ook een configuratiebestand gebruiken voor de initiële configuratie van OpenID Connect.Zie [openIDSettings-entiteit](https://help.tableau.com/current/server/nl-nl/entity_openid.htm).

1. Gebruik de opdracht `configure` van [tsm authentication openid <commands>](https://help.tableau.com/current/server/nl-nl/cli_authentication_tsm.htm#TSMOIDC) om de volgende vereiste opties in te stellen:
    
    - `--client-id <id>`: geeft de client-ID aan van de provider die uw IdP aan uw toepassing heeft toegewezen.Bijvoorbeeld `“xxxkjwdlnaoiloadjkwha"`.
    
    - `--client-secret <secret>`: geeft het clientgeheim van de provider op.Dit is een token dat door Tableau wordt gebruikt om de authenticiteit van het antwoord van de IdP te verifiëren.Deze waarde is geheim en moet veilig worden bewaard.Bijvoorbeeld `“xxxhfkjaw72123="`.
    
    - `--config-url <url>` of `--metadata-file <file_path>`: geeft de locatie van het JSON-configuratiebestand van de provider op.Gebruik `--config-url` als de provider een openbaar JSON-detectiebestand host.Geef anders een pad op de lokale computer en een bestandsnaam op voor `--metadata-file`.
    
    - `--return-url <url>`: de URL van uw server.Dit is doorgaans de openbare naam van uw server, bijvoorbeeld `"http://example.tableau.com"`.
    
    Voer bijvoorbeeld de volgende opdracht uit:
    
    `tsm authentication openid configure --client-id “xxxkjwdlnaoiloadjkwha" --client-secret “xxxhfkjaw72123=" --config-url "https://example.com/openid-configuration" --return-url "http://tableau.example.com"`
    
    **Opmerking:** 
    
    - U kunt desgewenst aanvullende configuraties instellen voor Open ID Connect met behulp van [openIDSettings-entiteit](https://help.tableau.com/current/server/nl-nl/entity_openid.htm).Als alternatief kunt u [tsm authentication openid <commands>](https://help.tableau.com/current/server/nl-nl/cli_authentication_tsm.htm#TSMOIDC) gebruiken.Raadpleeg [Opties voor openid map-claims](https://help.tableau.com/current/server/nl-nl/cli_authentication_tsm.htm#Options2) als u tevens de IdP-claimtoewijzing moet configureren.
    - Met ingang van Tableau Server 2025.3 kunt u de [tsm authentication openid <commands>](https://help.tableau.com/current/server/nl-nl/cli_authentication_tsm.htm#TSMOIDC) gebruiken om eenmalige afmelding (SLO) desgewenst in te schakelen.
2. Typ de volgende opdracht om Openen ID Connect in te schakelen:
    
    `tsm authentication openid enable`
3. Voer `tsm pending-changes apply` uit om de wijzigingen toe te passen.
    
    Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

## OpenID configureren om met een forward proxy te werken

Tableau Server negeert proxy-instellingen standaard en stuurt alle OpenID-aanvragen rechtstreeks naar de IdP.

Tableau Server 2021.2.2 en nieuwer: als Tableau Server geconfigureerd is voor het gebruik van een forward proxy om verbinding te maken met internet, kunt u Tableau Server zodanig configureren dat de proxyhost- en poortinstellingen worden gebruikt om contact te leggen met de OpenID IdP.

Hoe u Tableau Server configureert, is afhankelijk van de manier waarop forward proxy in uw organisatie is geïmplementeerd:

- Forward proxy is geconfigureerd op de Windows-computer waarop Tableau Server wordt uitgevoerd.
- Tableau Server stuurt al het uitgaande verkeer rechtstreeks naar een forward-proxyserver die in uw organisatie wordt uitgevoerd.

### Configuratie van Windows-systeemproxy

Als uw organisatie op elke Windows-computer een forward proxy heeft geconfigureerd, gebruikt u de volgende methode om de systeemproxyconfiguratie voor OpenID te gebruiken in Tableau Server.Voer de volgende opdrachten uit:

tsm configuration set -k tomcat.useSystemProxies -v true

tsm pending-changes apply

### Forward-proxyserver

Gebruik de opdracht [tsm configuration set](https://help.tableau.com/current/server/nl-nl/cli_configuration_tsm.htm#TSMSet) om de wijzigingen aan te brengen.

- Gebruik de volgende sleutel-waardeparen voor HTTPS-proxyhosts:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    Als uw proxyserver bijvoorbeeld op `https://proxy.example.lan:8443` staat, voer dan de volgende opdrachten uit:
    
    tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan
    
    tsm configuration set -k tomcat.https.proxyPort -v 8443
    
    tsm pending-changes apply
- Gebruik de volgende sleutel-waardeparen voor HTTP-proxyhosts:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    Nadat u deze sleutels hebt ingesteld, voert u `tsm pending-changes apply` uit.

## De toegang tot data aanpassen en beheren met behulp van gebruikerskenmerken

Gebruikerskenmerken zijn metadata van gebruikers die door uw organisatie zijn gedefinieerd. Met gebruikerskenmerken kunt u de toegang bepalen in een typisch, op kenmerken gebaseerd ABAC-autorisatiemodel (Attribute-Based Access Control). Bij gebruikerskenmerken kan het gaan om elk aspect van het gebruikersprofiel, zoals functierollen, afdelingslidmaatschap, managementniveau, enzovoort. Deze kenmerken kunnen ook worden gekoppeld aan gebruikerscontexten tijdens de runtime, zoals de site waar de gebruiker is aangemeld, of de taalvoorkeur van de gebruiker.

Door gebruikerskenmerken in uw workflow op te nemen, kunt u de gebruikerservaring beheren en aanpassen via datatoegang en personalisatie.

- **Toegang tot data**: u kunt gebruikerskenmerken gebruiken om databeveiligingsbeleid af te dwingen. Dit zorgt ervoor dat gebruikers alleen de data kunnen zien waarvoor ze geautoriseerd zijn.
- **Personalisatie**: door gebruikerskenmerken zoals locatie en rol door te geven, kunt u uw inhoud aanpassen zodat alleen de informatie wordt weergegeven die relevant is voor de gebruiker die de inhoud opent. Zo wordt het voor hen gemakkelijker om de informatie te vinden die ze nodig hebben.

**Samenvatting van de stappen voor het doorgeven van gebruikerskenmerken**

Het proces voor het inschakelen van gebruikerskenmerken in een workflow kan worden samengevat in de volgende stappen:

1. De instelling voor gebruikerskenmerken inschakelen
2. Gebruikerskenmerken opnemen in de assertie
3. Ervoor zorgen dat de auteur functies voor gebruikerskenmerken en relevante filters in de inhoud opneemt
4. De inhoud controleren

### Stap 1: schakel de instelling voor gebruikerskenmerken in

Uit veiligheidsoverwegingen worden gebruikerskenmerken alleen gevalideerd in een verificatieworkflow wanneer de instelling voor gebruikerskenmerken is ingeschakeld door een serverbeheerder.

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850. Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Selecteer op het tabblad CONFIGURATIE Gebruikersidentiteit en -toegang > Verificatiemethode.
3. Selecteer onder Verificatiemethode de optie SAML in het vervolgkeuzemenu.
4. Schakel onder **stap 8** het selectievakje Vastleggen van gebruikerskenmerken in verificatieworkflows mogelijk maken in.
5. Wanneer u klaar bent, doet u het volgende:
    
    1. Klik op Lopende wijzigingen opslaan.
    2. Klik op de knop Lopende wijzigingen boven aan de pagina.
    3. Klik op Wijzigingen toepassen en opnieuw starten.

### Stap 2: neem gebruikerskenmerken op in de assertie

Zorg ervoor dat de assertie de gebruikerskenmerken bevat.

**Opmerking:** kenmerken in de SAML-respons zijn onderworpen aan een limiet van 4096 tekens, met uitzondering van de kenmerken `scope` of `scp`. Als deze limiet wordt overschreden door de kenmerken in de respons (inclusief de gebruikerskenmerken), verwijdert Tableau de kenmerken en wordt in plaats daarvan het kenmerk `ExtraAttributesRemoved` doorgegeven. De auteur van de inhoud kan vervolgens een berekening maken met het kenmerk `ExtraAttributesRemoved` om te bepalen hoe de inhoud aan gebruikers wordt weergegeven wanneer het kenmerk is gedetecteerd.

**Voorbeeld**

Stel dat u een werknemer hebt, Fred Suzuki, die manager is in de regio Zuid. U wilt ervoor zorgen dat Fred bij het beoordelen van rapporten alleen de data voor de regio Zuid ziet. In een dergelijk scenario kunt u het gebruikerskenmerk Regio opnemen in het SAML-antwoord, zoals in het onderstaande voorbeeld.

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### Stap 3: zorg ervoor dat de auteur van de inhoud kenmerkfuncties opneemt

Let erop dat de auteur van de inhoud de gebruikerskenmerkfuncties en bijbehorende filters opneemt om te bepalen welke data in de inhoud kunnen worden weergegeven. Om te zorgen dat de gebruikerskenmerkasserties aan Tableau worden doorgegeven, moet de inhoud een van de volgende gebruikerskenmerkfuncties bevatten:

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

Welke functie de auteur van de inhoud gebruikt, hangt ervan af of de gebruikerskenmerken één waarde of meerdere waarden moeten retourneren. Zie [Gebruikersfuncties](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_user.htm#user_attributes) in de Tableau Help voor meer informatie over deze functies en voorbeelden.

**Opmerkingen:**

- Wanneer u in Tableau Desktop of Tableau Cloud ontwerpt, is er geen voorbeeld van de inhoud met deze functies beschikbaar. De functie retourneert in dat geval NULL of FALSE. Om er zeker van te zijn dat de gebruikersfuncties werken zoals verwacht, raden we de auteur aan de functies te controleren nadat deze de inhoud beschikbaar heeft gesteld.
- Om te zorgen dat de inhoud wordt weergegeven zoals verwacht, kan de auteur van de inhoud overwegen een berekening op te nemen waarbij `ExtraAttributesRemoved` wordt toegepast om 1) te controleren op dit kenmerk en 2) te bepalen wat er met de inhoud moet gebeuren als dit het geval is, zoals bijvoorbeeld een bericht weergeven. Tableau voegt alleen het kenmerk `ExtraAttributesRemoved` toe. Alle andere kenmerken (behalve `scp` of `scope`) worden verwijderd wanneer de kenmerken in de SAML XML langer zijn dan 4096 tekens. Zo worden optimale prestaties gegarandeerd en worden de opslagbeperkingen gerespecteerd.

**Voorbeeld**

We gaan nu door met het bovenstaande voorbeeld uit [Stap 2: neem gebruikerskenmerken op in de assertie](#step_pass_user_attribute). Als de auteur de gebruikerskenmerkassertie 'Regio' wil doorgeven aan een werkmap, kan de auteur het volgende opnemen: `USERATTRIBUTEINCLUDES`. Bijvoorbeeld `USERATTRIBUTEINCLUDES('Region', [Region])`, waarbij 'Region' het gebruikerskenmerk is en \[Region\] een kolom in de data. Met de nieuwe berekening kan de auteur een tabel maken met data voor de manager en voor de verkoop. Wanneer de berekening wordt toegevoegd, retourneert de werkmap zoals verwacht de waarde 'False'.

![](/tableau/current/nl-nl/server/nl-nl/Img/uaf_calc_view.png)

Om alleen de data weer te geven die zijn gekoppeld aan de regio Zuid in de ingesloten werkmap, kan de auteur een filter maken en dit aanpassen om waarden weer te geven wanneer de regio Zuid op 'True' staat. Wanneer dit filter wordt toegepast, wordt de werkmap zoals verwacht leeg, omdat de functie 'False'-waarden retourneert en het filter is aangepast om alleen 'True'-waarden weer te geven.

![](/tableau/current/nl-nl/server/nl-nl/Img/uaf_filter_view.png)

### Stap 4: controleer de inhoud

Controleer en valideer de inhoud.

**Voorbeeld**

Laten we nu het voorbeeld van [Stap 3: zorg ervoor dat de auteur van de inhoud kenmerkfuncties opneemt](#step_include_uaf) afsluiten. Hierboven kunt u zien dat de verkoopdata in de weergave zijn aangepast aan Fred Suzuki omdat zijn gebruikerscontext de regio Zuid is.

![](/tableau/current/nl-nl/server/nl-nl/Img/uaf_embedded_view_south.png)

Als het goed is, zien managers uit de regio's die in de werkmap voorkomen de waarde die aan hun regio is gekoppeld. Sawdie Pawthorne uit de regio West ziet bijvoorbeeld data die specifiek zijn voor haar regio.

![](/tableau/current/nl-nl/server/nl-nl/Img/uaf_embedded_view_west.png)

Managers waarvan de regio's niet in de werkmap zijn opgenomen, zien een lege werkmap.

### Bekende problemen en beperkingen

Er zijn een aantal bekende problemen en beperkingen waarmee u rekening moet houden als u met functies voor gebruikerskenmerken werkt.