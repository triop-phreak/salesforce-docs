---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b28a3fe7bf5af150a02d2e0dde6c887588bf703edad47deb7eedf257df10c14
title: Tableau Cloud Manager-verificatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0be3b5f2e01803b756e732f9927f8b2b979250c9011c33276e97c9cd41f64c4a
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Cloud Manager-verificatie

Verificatie verwijst naar de mogelijkheden die TCM Cloud-beheerders hebben om zich aan te melden bij Tableau Cloud Manager (TCM), en hoe ze er toegang toe krijgen nadat ze zich voor het eerst hebben aangemeld. Met verificatie wordt de identiteit van een gebruiker gecontroleerd.

TCM ondersteunt meerdere verificatietypen, die u kunt configureren op de pagina **Instellingen**. De configuratiestappen die in dit onderwerp worden besproken, zijn beperkt tot TCM. Sitebeheerders configureren de siteverificatie afzonderlijk.

## Ondersteunde verificatietypen

Tableau Cloud Manager (TCM) ondersteunt de volgende verificatietypen:

- **SSO:** als u externe verificatie op TCM inschakelt, kunt u selecteren welke gebruikers zich mogen aanmelden met externe referenties en welke met Tableau-referenties. U kunt Tableau met MFA en één externe provider op TCM toestaan, maar voor elke gebruiker moet een verificatie worden ingesteld op basis van een van de twee verificatietypen. De opties voor gebruikersverificatie kunt u configureren op de pagina Gebruikers. Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) voor meer informatie.
    
    - **Google**: als uw organisatie Google-toepassingen gebruikt, kunt u TCM inzetten om Google-accounts te gebruiken voor eenmalige aanmelding (SSO) met meervoudige verificatie van OpenID Connect (OIDC). Wanneer u Google-verificatie inschakelt, worden gebruikers doorgestuurd naar de aanmeldingspagina van Google om hun referenties in te voeren, die bij Google worden opgeslagen.
    - **OpenID Connect (OIDC):** u kunt SSO inschakelen via generieke OIDC. Om dit te doen, gebruikt u een externe identiteitsprovider (IdP) met meervoudige verificatie en configureert u de site om een vertrouwensrelatie met de IdP tot stand te brengen. Wanneer u OIDC inschakelt, worden gebruikers doorgestuurd naar de aanmeldingspagina van de IdP, waar ze hun SSO-referenties invoeren, die al bij de IdP zijn opgeslagen. **Opmerking:** Voor het inschakelen van OIDC-verificatie voor TCM zijn aparte instellingen en app-integratie van Tableau Cloud vereist.
    - **Salesforce**: als uw organisatie Salesforce-toepassingen gebruikt, kunt u TCM inzetten om Salesforce-accounts te gebruiken voor eenmalige aanmelding (SSO) met meervoudige verificatie van OpenID Connect (OIDC). Wanneer u Salesforce-verificatie inschakelt, worden gebruikers doorgestuurd naar de aanmeldingspagina van Salesforce om hun referenties in te voeren, die in Salesforce worden beheerd en zijn opgeslagen.
    - **Security Assertion Markup Language (SAML):** een laatste manier om SSO te gebruiken, is via SAML. Om dit te doen, gebruikt u een externe identiteitsprovider (IdP) met meervoudige verificatie en configureert u de site om een vertrouwensrelatie met de IdP tot stand te brengen. Wanneer u SAML inschakelt, worden gebruikers doorgestuurd naar de aanmeldingspagina van de IdP, waar ze hun SSO-referenties invoeren, die al bij de IdP zijn opgeslagen. **Opmerking:** Voor het inschakelen van SAML-verificatie voor TCM zijn aparte instellingen en app-integratie van Tableau Cloud vereist.
- **Tableau met MFA:** het ingebouwde en standaard verificatietype. Gebruikers moeten hun Tableau-ID (gebruikersnaam en wachtwoord die zijn opgeslagen in TCM) en een MFA-verificatiemethode, zoals een verificatie-app of beveiligingssleutel, opgeven om de identiteit van een gebruiker te bevestigen. Zie [Meervoudige verificatie (MFA) en Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_security_mfa.htm) voor meer informatie over ondersteunde MFA-methoden.

> [!IMPORTANT]
> 
> **Belangrijk:** naast de hierboven beschreven verificatievereisten raden wij u aan een Cloud-beheerdersaccount toe te wijzen dat is geconfigureerd voor **Tableau met MFA**. In het geval van een probleem zorgt een speciaal **Tableau met MFA**\-account ervoor dat u toegang tot TCM hebt.

## Verificatievereisten

Welk verificatietype u ook configureert, meervoudige verificatie (Multi-Factor Authentication, MFA) is de standaard- en verplichte verificatiemethode bij toegang tot TCM. MFA zorgt ervoor dat gebruikers, als aanvulling op hun primaire referenties, een extra verificatiemethode gebruiken. Daarmee wordt de beveiliging bij het inloggen aanzienlijk verbeterd en worden de data van uw organisatie beschermd.

### MFA implementeren

Meervoudige verificatie (MFA) is een aanmeldingsproces dat uit meerdere stappen bestaat, waarbij gebruikers meer dan alleen een wachtwoord moeten opgeven om toegang te krijgen tot hun accounts. MFA kan op twee verschillende manieren worden geïmplementeerd:

- **Eenmalige aanmelding (SSO) en MFA (aanbevolen methode):** om aan de vereiste van meervoudige verificatie te voldoen, moet u meervoudige verificatie inschakelen bij uw Google-, OIDC, Salesforce of SAML-identiteitsprovider (IdP).
- **Tableau met MFA (alternatieve methode):** als u niet rechtstreeks met een IdP kunt werken die SSO ondersteunt, kunt u in plaats daarvan een combinatie van 1) Tableau met MFA-referenties gebruiken, die worden opgeslagen bij Tableau, en 2) een extra verificatiemethode inzetten voordat Cloud-beheerders toegang krijgen tot TCM. Wij adviseren gebruikers om herstelcodes in te stellen als een back-upverificatiemethode, die alleen in noodgevallen kan worden gebruikt. Zie [Meervoudige verificatie (MFA) en Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_security_mfa.htm) voor meer informatie.

### Stap 1: verificatie voor Tableau Cloud Manager configureren

Volg deze stappen om verificatie in Tableau Cloud Manager (TCM) te configureren:

1. Meld u als Cloud-beheerder aan bij Tableau Cloud Manager.
2. Navigeer naar de pagina Instellingen.
3. Selecteer onder Verificatietypen de optie Een aanvullende verificatiemethode inschakelen.
4. Selecteer in het keuzemenu het gewenste verificatietype.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/tcm_auth_type.png)
5. Klik op Wijzigingen opslaan.

### Stap 2: verificatie toewijzen aan Cloud-beheerders

Nadat u TCM-verificatie hebt geconfigureerd, kunt u de verificatiemethode toewijzen aan Cloud-beheerders op de pagina Gebruikers. Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) voor meer informatie over het wijzigen van andere gebruikersdata.

Volgt deze stappen om verificatie toe te wijzen:

1. Meld u als Cloud-beheerder aan bij Tableau Cloud Manager.
2. Navigeer naar de pagina Gebruikers en selecteer de gebruikers die u wilt wijzigen.
    
    **Opmerking:** u kunt maximaal 50 gebruikers tegelijk selecteren. Als u meer dan 50 gebruikers wilt wijzigen, importeert u een .csv-bestand met de gewenste wijzigingen. Zie [Gebruikers in bulk importeren](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm#bulk-import-users) voor meer informatie over het in bulk wijzigen van gebruikers.
3. Selecteer Acties > Site-lidmaatschap.
4. Selecteer een verificatiemethode in het vervolgkeuzemenu Verificatie voor Tableau Cloud Manager.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/tcm_auth_admin.png)
    
    **Opmerking:** Als er voor TCM-verificatie een ander verificatietype dan Tableau met MFA is geconfigureerd, gebruikt TCM standaard het niet-standaard verificatietype bij het toevoegen van een nieuwe Tableau Cloud-beheerder. Dit kan op elk moment worden gewijzigd via het vervolgkeuzemenu Verificatie voor Tableau Cloud Manager in het dialoogvenster Sitelidmaatschap dat hierboven is afgebeeld.
5. Klik op Opslaan.

## Tableau beheren met MFA

Als cloudbeheerder kunt u uw Tableau met MFA-verificatiemethoden beheren in TCM en Tableau met MFA-verificatiemethoden opnieuw instellen voor andere cloudbeheerders en gebruikers van meerdere sites op de tenant.

### Uw verificatiemethoden beheren

U kunt Tableau met MFA-verificatiemethoden beheren vanaf de pagina Mijn accountinstellingen. Nadat u op de link MFA-verificatiemethoden beheren hebt geklikt, kunt u extra verificatiemethoden toevoegen of verwijderen, waaronder het toevoegen van herstelcodes.

**Belangrijk:** wij raden u ten zeerste dat u de optie Herstelcodes registreert om te voorkomen dat u wordt buitengesloten van de tentant. Herstelcodes mogen alleen in noodgevallen worden gebruikt.

1. Meld u als Cloud-beheerder aan bij Tableau Cloud Manager.
2. Klik in de rechterbovenhoek van de pagina op uw profiel en selecteer Mijn accountinstellingen.
3. Klik onder Account op MFA-verificatiemethoden beheren.

![Een gebogen pijl wijst naar een lijst met verificatiemethoden.](/tableau/current/nl-nl/online/nl-nl/Img/mfa_manage_methods_tcm.png)

### Verificatiemethoden opnieuw instellen

Als cloudbeheerder bent u verantwoordelijk voor de gebruikers op alle locaties binnen de tenant. Als onderdeel van uw beheermogelijkheden kunt u de MFA-verificatiemethoden voor andere cloudbeheerders, sitebeheerders en sitegebruikers op de tenant opnieuw instellen.

Als een gebruiker geen toegang meer heeft tot de tenant of site, reset dan het Tableau-account met MFA-verificatiemethoden om de toegang tot de site of tenant te herstellen. Raadpleeg de onderstaande tabel om de volgende stappen te bepalen.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Uw rol</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Doelgebruiker</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Doellidmaatschap</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kan ik MFA opnieuw instellen?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reden of vervolgstappen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">TCM-cloudbeheerder</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">TCM-cloudbeheerder</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dezelfde tenant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ja</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Stel de verificatiemethoden opnieuw in op de TCM-pagina <span class="uicontrol">Gebruikers</span>. Zie <a href="#reset-mfa-users" class="xref">De verificatiemethoden voor gebruikers in uw tenant opnieuw instellen</a> hieronder voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschillende tenants</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nee</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om veiligheidsredenen kunnen cloudbeheerders de verificatiemethoden voor gebruikers in meerdere tenants niet opnieuw instellen. Zie <a href="#reset-mfa-multi-tenant-users" class="xref">Over het opnieuw instellen van verificatiemethoden voor gebruikers op meerdere tenants</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Sitebeheerder of sitegebruiker</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Eén of meerdere sites, dezelfde tenant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ja</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Stel de verificatiemethoden opnieuw in op de TCM-pagina <span class="uicontrol">Gebruikers</span>. Zie <a href="#reset-mfa-users" class="xref">De verificatiemethoden voor gebruikers in uw tenant opnieuw instellen</a> hieronder voor meer informatie.</p><p><b>Opmerking:</b> Als u de verificatiemethode opnieuw instelt voor een gebruiker op siteniveau die ook een cloudbeheerder is, wordt Tableau met dit proces opnieuw ingesteld met MFA-verificatiemethoden voor de sites waartoe de gebruiker behoort en tot TCM.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Meerdere sites, verschillende tenants</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nee</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om veiligheidsredenen kunnen cloudbeheerders de verificatiemethoden voor gebruikers in meerdere tenants niet opnieuw instellen. Zie <a href="#reset-mfa-multi-tenant-users" class="xref">Over het opnieuw instellen van verificatiemethoden voor gebruikers op meerdere tenants</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alleen TCM-cloudbeheerder op de tenant</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Uzelf</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Enkele tenant</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nee</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Neem contact op met de ondersteuning van Tableau. Om contact op te nemen met de Tableau-ondersteuning, volgt u de stappen die worden beschreven in het kennisartikel <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">Een case maken in de Help van Salesforce</a>.</td></tr></tbody></table>

#### De verificatiemethoden voor gebruikers in uw tenant opnieuw instellen

U kunt Tableau met MFA opnieuw instellen met Tableau-verificatiemethoden vanaf de pagina Gebruikers in TCM, zodat cloudbeheerders, sitebeheerders of sitegebruikers weer toegang krijgen tot TCM of de sites op uw tenant.

1. Meld u als Cloud-beheerder aan bij Tableau Cloud Manager.
2. Ga naar de pagina Gebruikers en navigeer naar de gebruiker die weer toegang tot TCM of de sites moet krijgen.
3. Klik op het menu Acties en selecteer MFA-verificatie opnieuw instellen.
4. Klik in het dialoogvenster MFA-verificatie opnieuw instellen op MFA-verificatie opnieuw instellen.
    
    **Opmerkingen:**
    
    - Herinnering: de optie om de verificatiemethoden opnieuw in te stellen is alleen beschikbaar wanneer _aan een of meerdere_ van de volgende voorwaarden wordt voldaan:
        
        - De gebruiker behoort tot een of meer sites onder dezelfde TCM-tenant.
        - De cloudbeheerder behoort tot slechts één TCM-tenant.
    - Als u de verificatiemethode opnieuw instelt voor een gebruiker op siteniveau die ook een cloudbeheerder is, wordt Tableau met dit proces opnieuw ingesteld met MFA-verificatiemethoden voor de sites waartoe de gebruiker behoort en tot TCM.

#### Over het opnieuw instellen van verificatiemethoden voor gebruikers op meerdere tenants

Als beste beveiligingspraktijk dient u contact op te nemen met Tableau-ondersteuning om de MFA opnieuw in te stellen met Tableau-verificatiemethoden voor cloudbeheerders die tot meerdere tenants behoren of voor gebruikers die tot sites in meerdere tenants behoren.

Om contact op te nemen met de Tableau-ondersteuning, volgt u de stappen die worden beschreven in het kennisartikel [Een case maken in de Help van Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).

## Verificatie voor Tableau Cloud-sites configureren

Siteverificatie kan alleen door sitebeheerders rechtstreeks op siteniveau worden geconfigureerd. Als u een Cloud-beheerder bent, moet u ook sitebeheerdersrechten hebben om de verificatie-instellingen te kunnen wijzigen.

Volg deze stappen om de siteverificatie te wijzigen:

1. Meld u als Cloud-beheerder aan bij Tableau Cloud Manager.
2. Navigeer naar de pagina Sites.
3. Klik op het pictogram met het beletselteken (**...**) naast de site die u wilt wijzigen.
4. Selecteer in het menu Acties de optie Verifictietype om naar de verificatie-instellingen van de site te gaan. Zie [Verificatie](https://help.tableau.com/current/online/nl-nl/security_auth.htm) voor meer informatie over het configureren van siteverificatie als sitebeheerder.

Als u geen sitebeheerder bent, wordt er een dialoogvenster weergegeven met instructies over hoe u de benodigde rol kunt toewijzen. U moet een sitebeheerder zijn met de rol Sitebeheerder Explorer of Sitebeheerder Creator om door te kunnen gaan met het configureren van siteverificatie.

![](/tableau/current/nl-nl/online/nl-nl/Img/tcm_auth_site_permission.png)

### Gebruikersverificatie voor sitegebruikers toewijzen

Als Cloud-beheerder kunt u de instellingen voor siteverificatie niet rechtstreeks configureren. Als er voor de site echter meerdere verificatiemethoden zijn ingesteld, kunt u de verificatie van een gebruiker voor een site wijzigen op de pagina Gebruikers van Tableau Cloud Manager. Zie [Het sitelidmaatschap van gebruikers beheren](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm#manage-site-membership) voor meer informatie.