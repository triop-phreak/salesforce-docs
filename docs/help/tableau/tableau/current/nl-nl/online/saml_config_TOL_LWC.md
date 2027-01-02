---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 137c16230964660d5a10499e86618e136cdb93dd9cba0e8cf10fdfc9f253cb9a
title: SAML configureren voor Tableau Viz Lightning-webcomponent
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/saml_config_TOL_LWC.md
canonical_url: https://help.tableau.com/current/online/nl-nl/saml_config_TOL_LWC.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96c0c6247b800e3dcd0526c31b4e7da2a4525bd6e966c5fe1ef58e9b36bf5695
description: Configure SAML for the Tableau Viz Lightning Web Component on Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAML configureren voor Tableau Viz Lightning-webcomponent

Tableau levert een Lightning-webcomponent (LWC) waarmee u een Tableau-visualisatie kunt insluiten in een Salesforce Lightning-pagina.

In dit onderwerp wordt beschreven hoe u een SSO-ervaring inschakelt voor ingesloten Tableau-visualisaties op een Salesforce Lightning-pagina. Voor SSO voor het Tableau Viz LWC-scenario is SAML-configuratie vereist. De SAML IdP die voor Tableau-verificatie wordt gebruikt, moet de Salesforce IdP zijn of dezelfde IdP die wordt gebruikt voor uw Salesforce-instantie.

In dit scenario kunnen Salesforce-beheerders Tableau Viz LWC naar de Lightning-pagina slepen om een visualisatie in te sluiten. Elke weergave die voor hen beschikbaar is in Tableau Cloud kan worden weergegeven in het dashboard door de ingesloten URL naar de weergave in te voeren.

Wanneer eenmalige aanmelding (SSO) is geconfigureerd voor Tableau Viz LWC in Tableau Cloud is de gebruikerservaring naadloos: nadat de gebruiker zich heeft aangemeld bij Salesforce, werken de ingesloten Tableau-weergaven zonder verdere verificatie bij Tableau Cloud.

Wanneer SSO niet is geconfigureerd, moeten gebruikers zich opnieuw verifiëren met Tableau Cloud om ingesloten visualisaties te bekijken van Tableau Cloud.

**Opmerking**: gebruikers die zijn geconfigureerd met [Salesforce-verificatie](https://help.tableau.com/current/online/nl-nl/security_auth_sfdc.htm) moeten opnieuw worden geverifieerd met Tableau Cloud om ingesloten visualisaties in Tableau Cloud te bekijken.

## Vereisten

- De SAML IdP die voor Tableau-verificatie wordt gebruikt, moet de Salesforce IdP zijn of dezelfde IdP die wordt gebruikt voor uw Salesforce-instantie.
- SAML moet zijn geconfigureerd in Tableau Cloud. Zie [SAML-verificatie op een site of TCM inschakelen](https://help.tableau.com/current/online/nl-nl/saml_config_site.htm).
- SAML moet zijn geconfigureerd voor Salesforce.
- Installeer het Tableau ViZ Lightning-webcomponent. Zie [Tableau-weergaven insluiten in Salesforce](https://help.tableau.com/current/pro/desktop/nl-nl/embed_ex_lwc.htm).

## De verificatieworkflow configureren

Mogelijk moet u aanvullende configuraties maken om de aanmeldervaring te optimaliseren voor gebruikers die Lightning openen met ingesloten Tableau-weergaven.

Als een gebruikerservaring met naadloze verificatie belangrijk is, moet u een aantal aanvullende configuraties uitvoeren. In deze context betekent 'naadloos' dat gebruikers die toegang hebben tot de Salesforce Lightning-pagina waar Tableau Viz LWC SSO is ingeschakeld, geen actie hoeven te ondernemen om de ingesloten Tableau-weergave te bekijken. In het naadloze scenario worden ingesloten Tableau-weergaven weergegeven als de gebruiker is aangemeld bij Salesforce, zonder dat de gebruiker hiervoor iets hoeft te doen. Dit scenario wordt mogelijk gemaakt door _in-frame-verificatie_.

Voor een naadloze gebruikerservaring moet u in-frame-verificatie inschakelen in Tableau Cloud en bij uw IdP. In de onderstaande secties wordt beschreven hoe u in-frame-verificatie configureert.

Aan de andere kant zijn er scenario's waarbij gebruikers met de Lightning-pagina communiceren en waarbij ze op de knop Aanmelden moeten klikken om de ingesloten Tableau-weergave te bekijken. Dit scenario, waarbij een gebruiker nog een actie moet uitvoeren om de ingesloten Tableau-weergave te bekijken, wordt pop-upverificatie genoemd.

![Pop-up voor aanmelding bij Tableau Online.](/tableau/current/nl-nl/online/nl-nl/Img/lwc-pop-up.png)

Pop-upverificatie is de standaardgebruikerservaring als u in-frame-verificatie niet inschakelt.

## In-frame-verificatie inschakelen in Tableau Cloud

Voordat u in-frame-verificatie in Tableau Cloud inschakelt, moet u SAML al hebben geconfigureerd en ingeschakeld.

1. Meld u aan bij uw Tableau Cloud\-site als sitebeheerder en selecteer Instellingen > Verificatie.
2. Klik op het tabblad **Verificatie** op de knop Nieuwe configuratie, selecteer SAML in de vervolgkeuzelijst Verificatie en voer vervolgens een naam in voor de configuratie.
3. Navigeer omlaag naar **4\. Standaardinstelling kiezen voor ingesloten weergaven (optioneel)** en selecteer het keuzerondje **Verifiëren met een inline frame (iFrame)**.

![Standaardinstelling kiezen voor ingesloten weergaven met de optie voor verificatie via een inline frame geselecteerd.](/tableau/current/nl-nl/online/nl-nl/Img/lwc-embedd-tol.png)

**Let op:** inline frames kunnen kwetsbaar zijn voor clickjacking-aanvallen. _Clickjacking_ is een type aanval op webpagina's waarbij de aanvaller gebruikers probeert te verleiden om op inhoud te klikken of deze in te voeren, door de aan te vallen pagina weer te geven in een transparante laag over een niet-gerelateerde pagina. In de context van Tableau Cloud kan een aanvaller proberen een clickjacking-aanval te gebruiken om gebruikersreferenties vast te leggen of om een geverifieerde gebruiker ertoe te brengen de instellingen te wijzigen. Zie [Clickjacking](https://www.owasp.org/index.php/Clickjacking) op de website van het Open Web Application Security Project voor meer informatie over clickjacking-aanvallen.

## In-frame-verificatie inschakelen met uw SAML IdP

Zoals hierboven beschreven, vereist een gebruikerservaring met naadloze verificatie met Salesforce Mobile IdP-ondersteuning voor in-frame-verificatie. Deze functionaliteit kan bij IdP's ook wel 'iframe-insluiting' of 'framing-bescherming' worden genoemd.

### Domeinen op Salesforce-acceptatielijst

In sommige gevallen staan IdP's alleen in-frame-verificatie per domein toe. In die gevallen stelt u de volgende Salesforce-jokerdomeinen in wanneer u in-frame-verificatie inschakelt:

`*.force`

`*.visualforce`

### Salesforce IdP

Salesforce IdP ondersteunt standaard in-frame-verificatie. U hoeft in-frame-verificatie niet in te schakelen of te configureren in de Salesforce-configuratie. U moet Tableau Cloud echter configureren voor in-frame-verificatie zoals hierboven beschreven.

### Okta IdP

Zie _Okta in een iframe insluiten_ in het Okta Helpcentrum-onderwerp [Algemene aanpassingsopties](https://help.okta.com/en/prod/Content/Topics/Settings/settings-customization-general.htm).

### Ping IdP

Zie het Ping-ondersteuningsonderwerp [De koptekst 'X-Frame-Options=SAMEORIGIN' in PingFederate uitschakelen](https://support.pingidentity.com/s/article/How-to-Disable-the-X-Frame-Options-SAMEORIGIN-Header-in-PingFederate).

### OneLogin IdP

Zie _Framing-bescherming_ in het OneLogin Knowledgebase-artikel [Accountinstellingen voor accounteigenaren](https://onelogin.service-now.com/kb_view_customer.do?sysparm_article=KB0010304#:~:text=Framing%20protection%20allows%20granular%20customization,a%20user%20agent%20can%20access.).

### ADFS en EntraID IdP

Microsoft heeft alle in-frame-verificatie geblokkeerd en deze kan niet worden ingeschakeld. Microsoft ondersteunt alleen pop-upverificatie in een tweede venster. Als gevolg hiervan kan het pop-upgedrag door sommige browsers worden geblokkeerd, waardoor gebruikers pop-ups moeten accepteren voor de sites `force.com` en `visualforce.com`.

## Mobiele Salesforce-app

Als uw gebruikers voornamelijk met Lightning communiceren via de mobiele Salesforce-app, moet u rekening houden met de volgende scenario's:

- Voor de mobiele Salesforce-app is het nodig dat u SSO/SAML configureert om ingesloten Tableau te kunnen bekijken.
- Voor de mobiele Salesforce-app is in-frame-verificatie vereist. Pop-upverificatie werkt niet. In plaats daarvan zien gebruikers van de mobiele Salesforce-app de Tableau-aanmeldknop, maar kunnen ze zich niet aanmelden bij Tableau.
- De mobiele app werkt niet op ADFS en Azure AD IdP.
- Gebruikers met Android-apparaten moeten zich de eerste keer aanmelden om de ingesloten Tableau-visualisatie te bekijken. Daarna werkt SSO zoals verwacht.