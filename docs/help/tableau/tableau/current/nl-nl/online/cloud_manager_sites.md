---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95ea7ff47dcad9429c0dbc07e717f511e559a57d11192cbdf8870814efce6804
title: Sites toevoegen, hernoemen, verwijderen of activeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb28535a835c66bfa9e34a2c3c906532adb7d449ba36997a88d68e53d80accf9
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Sites toevoegen, hernoemen, verwijderen of activeren

In Tableau Cloud Manager (TCM) komen de sites die u beheert overeen met de Tableau Cloud-sites in uw organisatie. Standaard bevat een tenant maximaal 3 sites. Deze capaciteit neemt echter toe op basis van de verschillende licentietypen - tot 10 sites met een [Enterprise](https://help.tableau.com/current/online/nl-nl/to_tab_enterprise_features.htm)\-licentie en maximaal 50 met een [Tableau+](https://help.tableau.com/current/online/nl-nl/to_tab_plus_features.htm)\-licentie.

**Opmerking:** klanten van het Multi-Site Pilot Program komen niet in aanmerking voor het beheren van meerdere sites met Tableau Cloud Manager. Neem contact op met uw Tableau-accountvertegenwoordiger voor meer informatie over de beschikbaarheid van functies.

De pagina Sites bevat data voor elke site in uw tenant, met inbegrip van de sitelocatie, het aantal gebruikers en het opslaggebruik. Met TCM kunt u sites en gebruikers beheren, maar het biedt geen mogelijkheden voor het beheer van inhoud en site-instellingen. Deze mogelijkheden zijn voorbehouden aan gebruikers met de rol Sitebeheerder, die over de benodigde toegang en machtigingen op siteniveau beschikken.

In dit onderwerp worden de stappen beschreven voor het toevoegen van nieuwe sites en het wijzigen van bestaande sites in TCM.

## Sites toevoegen

Als Cloud-beheerder kunt u de mogelijkheden van uw organisatie binnen Tableau Cloud uitbreiden door nieuwe sites toe te voegen. Tableau raadt aan om sites te maken wanneer u een unieke set gebruikers en hun inhoud afzonderlijk van andere gebruikers moet beheren. Overweeg om een site te maken voor de volgende scenario's:

- **Omgevingsscheiding:** om onderscheid te maken tussen ontwikkel-, test- en productieomgevingen.
- **Projectisolatie:** voor projecten waarbij vertrouwelijkheid vereist is of die onafhankelijk zijn van bestaande projecten.
- **Regionale vereisten:** bij uitbreiding naar nieuwe regio's of om te voldoen aan specifieke wetten op het gebied van dataresidentie en privacy.

Volg deze stappen om een site toe te voegen:

1. Meld u als cloudbeheerder aan bij Tableau Cloud Manager.
2. Klik op de pagina Sites op Nieuwe site.
3. Vul de velden in het dialoogvenster Nieuwe site in:
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/tcm_sites_new.png)
    
    1. **Sitenaam:** een naam voor de Tableau Cloud-site. De sitenaam kan de naam van uw organisatie of van een specifiek team zijn, zoals Verkoop of Marketing. Voer een beschrijvende naam in, zodat gebruikers snel kunnen begrijpen wat het beoogde doel van de site is.
        
        - Moet uniek zijn binnen Tableau Cloud Manager (TCM) en de Tableau Cloud-pod die als host functioneert voor de tenant.
        - Kan alleen Unicode-letters, cijfers en de tekens bevatten `!@$%*.?-_,'()&/:#`.
        - Mag niet langer zijn dan 80 tekens.
    2. **Site-URI:** de Uniform Resource Identifier (URI) die gebruikers invoeren om zich aan te melden bij de site.
        
        - Moet uniek zijn voor alle Tableau Cloud-pods.
        - Kan alleen letters (`A-Z`, `a-z`), getallen (`0-9`), koppeltekens (`-`) of onderstrepingstekens (`_`) bevatten.
        - Moet beginnen en eindigen met een letter of cijfer.
    3. **Sitelocatie:** de regio of pod waarin de Tableau Cloud-site wordt gehost. Wij raden aan de locatie te selecteren die het dichtst bij uw gebruikersgroep ligt.
    4. **Aanvankelijke sitebeheerder:** het e-mailadres van de aanvankelijke sitebeheerder. Om toegang te krijgen tot analyses en instellingen voor de site, voegt u uzelf toe als de aanvankelijke sitebeheerder. Andere sitebeheerders kunnen later worden toegevoegd.
4. Controleer de waarden en klik op Maken.

De aanvankelijke sitebeheerder ontvangt een e-mail met stappen om zich aan te melden bij de site. Zie [Aanmelden bij Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_signin.htm) voor meer informatie.

### Siteverificatie aanpassen

Siteverificatie kan alleen door sitebeheerders worden geconfigureerd, rechtstreeks op siteniveau. Als u een Cloud-beheerder bent, moet u ook sitebeheerdersrechten hebben om de verificatie-instellingen te kunnen wijzigen. Zie [Verificatie voor Tableau Cloud-sites configureren](https://help.tableau.com/current/online/nl-nl/cloud_manager_auth.htm#configure-site-auth) voor meer informatie.

### Kan geen nieuwe site toevoegen

Wanneer u een site aan uw tenant toevoegt, ziet u de volgende foutmelding:

_De site kan niet worden gemaakt omdat er geen beschikbare capaciteit is. Bewerk de standaardsitelimieten of pas de cloudlimieten aan en probeer het opnieuw._

Dit probleem kan optreden wanneer er onvoldoende minimale capaciteit beschikbaar is om de nieuwe site te maken. Voor elke site op de tenant is een minimale capaciteitstoewijzing vereist om de site te kunnen uitvoeren. U kunt dit probleem oplossen door de tabel met minimale capaciteitslimieten (die worden gedefinieerd door Tableau) te bekijken en meer capaciteit beschikbaar te stellen voor de nieuwe site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Capaciteitstype</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Minimale capaciteitslimiet</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van extracten</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extract-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van abonnementen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Publicatie-API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van de flow</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL Dataservice-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisaties (indien een licentie is verleend voor een op capaciteit gebaseerd model)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-samenvattingen (indien een licentie is verleend voor een op capaciteit gebaseerd model)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Om meer capaciteit beschikbaar te stellen, kunt u overwegen om capaciteit van andere sites te verplaatsen en zo meer niet-toegewezen capaciteit beschikbaar te maken.

1. Meld u als cloudbeheerder aan bij [Tableau Cloud Manager](https://cloudmanager.tableau.com/).
2. Ga in het navigatievenster aan de linkerkant naar de pagina Capaciteiten.
3. Klik op de pagina Capaciteiten op de knop Sitelimieten aanpassen.
4. Identificeer de site- en capaciteitstypen die capaciteit hebben die u beschikbaar kunt stellen.
5. Voer een waarde in of selecteer de knop met de pijl-omlaag naast het capaciteitstype om de capaciteitslimiet te verlagen.
6. Wanneer u klaar bent, klikt u op Opslaan.

Nadat u capaciteit beschikbaar hebt gesteld door de capaciteitslimieten aan te passen, voegt u de nieuwe site nogmaals toe. Zie [Sites toevoegen, hernoemen, verwijderen of activeren](#) voor meer informatie over het beheren van sites.

## Sites hernoemen

U kunt een naam van een site wijzigen om organisatorische wijzigingen weer te geven. Als u de naam van een site wijzigt, wordt de URI (uniform resource identifier) van de site bijgewerkt, waardoor bestaande siteverwijzingen ongeldig worden.

**Belangrijk:** het wijzigen van een sitenaam is een verstorend proces dat de toegang tot alle site-inhoud beïnvloedt. Instrueer na de wijziging sitebeheerders en gebruikers om hun bladwijzers, ingesloten weergaven en externe apps bij te werken met de nieuwe site-URI.

Wijzig eerst de naam van een testsite om inzicht te krijgen in de impact. Door te testen kunt u controleren of uw links en apps werken en krijgt u de tijd om gebruikers voor te bereiden voordat u de naam van productiesites wijzigt.

Volg deze stappen om een site te hernoemen:

1. Meld u als cloudbeheerder aan bij Tableau Cloud Manager.
2. Ga naar de pagina Sites en selecteer de site die u wilt hernoemen.
3. Klik op het menu Acties of het pictogram met het beletselteken (**...**) en selecteer Naam wijzigen.
4. Vul de velden in het dialoogvenster Site hernoemen in:
    
    1. **Nieuwe sitenaam:** de nieuwe naam voor de Tableau Cloud-site.
        
        - Moet uniek zijn binnen Tableau Cloud Manager (TCM) en de Tableau Cloud-pod die als host functioneert voor de tenant.
        - Kan alleen Unicode-letters, cijfers en de tekens bevatten `!@$%*.?-_,'()&/:#`.
        - Mag niet langer zijn dan 80 tekens.
    2. **Nieuwe Site-URI:** de nieuwe URI die gebruikers moeten invoeren om zich aan te melden bij de site. Deze URI wordt automatisch bijgewerkt met de nieuwe sitenaam, maar u kunt een aangepaste waarde invoeren.
        
        - Moet uniek zijn voor alle Tableau Cloud-pods.
        - Kan alleen letters (`A-Z`, `a-z`), getallen (`0-9`), koppeltekens (`-`) of onderstrepingstekens (`_`) bevatten.
        - Moet beginnen en eindigen met een letter of cijfer.
5. Controleer de waarden en klik op Naam wijzigen.

## Sites verwijderen

Wanneer u een site verwijdert, wordt deze onmiddellijk gedeactiveerd en zo ingepland dat deze na 30 dagen wordt verwijderd. Gedurende deze periode is de site niet toegankelijk voor gebruikers, maar u kunt de site op elk gewenst moment binnen de periode van 30 dagen weer activeren. Voordat u met het verwijderen begint, moet u ervoor zorgen dat de sitebeheerders de eigenaren van de inhoud ervan op de hoogte hebben gesteld dat ze een back-up moeten maken van alle benodigde werkmappen en databronnen. Na 30 dagen kan het verwijderen van de site niet meer ongedaan worden gemaakt en wordt alle gepubliceerde inhoud permanent verwijderd.

**Opmerking:** als u per ongeluk een site verwijdert, wacht dan maximaal 24 uur tot de bewerking is voltooid voordat u probeert de site weer te activeren.

Volg deze stappen om een site toe te verwijderen:

1. Meld u als cloudbeheerder aan bij Tableau Cloud Manager.
2. Navigeer naar de pagina Sites en schakel het selectievakje in naast de site die u wilt verwijderen.
3. Klik op het menu Acties of het pictogram met het beletselteken (**...**) en selecteer Verwijderen.
4. Klik in het bevestigingsdialoogvenster op Verwijderen. Er verschijnt een melding dat de site is ingepland om te worden verwijderd.

Nadat een site is ingepland om te worden verwijderd, krijgt deze de status 'Verwijderen in behandeling' en wordt deze na het verwijderen niet meer weergegeven op de pagina Sites in Cloud Manager. U kunt weergeven hoeveel dagen er nog resteren voordat de site verwijderd wordt door het informatiepictogram in de kolom Status met de muis aan te wijzen.

![](/tableau/current/nl-nl/online/nl-nl/Img/tcm_sites_delete_info.png)

## Sites activeren

Cloud-beheerders kunnen een site die voor verwijdering is ingepland binnen de periode van 30 dagen activeren om permanente verwijdering te voorkomen en te zorgen dat de site beschikbaar blijft.

Volg deze stappen om een site te activeren:

1. Meld u als cloudbeheerder aan bij Tableau Cloud Manager.
2. Navigeer naar de pagina Sites en schakel het selectievakje in naast de site die u wilt activeren.
3. Klik op het menu Acties of het pictogram met het beletselteken (**...**) en selecteer Activeren.
4. Klik in het bevestigingsdialoogvenster op Activeren.

Nadat een site is geactiveerd, krijgt deze de status 'Actief' en is deze weer toegankelijk voor gebruikers. Als u de site activeert, blijven alle bestaande werkmappen en databronnen ongewijzigd.

### Gebruikersactivering en siterollen

Wanneer u een site activeert, worden gebruikers teruggezet naar de rollen die ze hadden voordat de site voor verwijdering werd ingepland. Als er niet voldoende licenties beschikbaar zijn, bijvoorbeeld wanneer andere sites licenties hebben gebruikt terwijl de site gedeactiveerd was, worden er gebruikers toegevoegd totdat het aantal beschikbare licenties is bereikt. Alle overige gebruikers zijn niet-gelicentieerd voor de site.

Om aan de betrokken gebruikers een licentie te verlenen, moet u de limieten voor siterollen op alle sites aanpassen. Zie [Limieten voor siterollen beheren](https://help.tableau.com/current/online/nl-nl/cloud_manager_site_role_limit.htm) voor meer informatie.