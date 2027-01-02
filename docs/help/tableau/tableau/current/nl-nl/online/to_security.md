---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f9ee91ceb90782bf6a2708150c0685825a8a93d2cad4bd230cf94168392b9de
title: Beveiliging in de cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_security.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1c26976fdfcdce681a88f20367fa29b155b6c606e3d7bde496340caede63b64
description: Overview of security features in Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Beveiliging in de cloud

Tableau begrijpt dat data tot de meest strategische en belangrijkste assets van een organisatie behoort. Wij hechten de hoogste prioriteit aan het handhaven van de veiligheid en privacy van de data van onze klanten. Met de beveiligingsfuncties op ondernemingsniveau van Tableau beheert u niet alleen de operationele beveiliging, maar ook de beveiliging voor gebruikers, apps, het netwerk en de data.

Voor meer informatie kunt u de volgende bronnen op de website van Tableau raadplegen ([https://www.tableau.com](https://www.tableau.com)):

- Whitepaper [Tableau Cloud-beveiliging in de cloud](http://www.tableau.com/nl-nl/learn/whitepapers/tableau-online-security-cloud).
- [Tableau Cloud-tips: Een beveiligingschecklist voor het publiceren van data naar de cloud](https://www.tableau.com/nl-nl/about/blog/2016/3/tableau-online-tips-4-things-consider-when-publishing-data-cloud-51950)

Als u zich aanmeldt bij Tableau Cloud met TableauID-referenties, kunt u zich hiermee ook aanmelden op de Tableau-website.

## Operationele veiligheid

De Tableau Cloud\-infrastructuur wordt gehost in een SAS-70-compatibel datacenter dat tal van controles en beveiligingen biedt voor klantdata.

Uw data blijft altijd van u, ook wanneer ze in Tableau Cloud zijn opgeslagen. Alleen uw geautoriseerde gebruikers hebben toegang tot data of werkmappen die zijn opgeslagen in Tableau Cloud. Tableau-werknemers en andere Tableau-klanten hebben nooit toegang.

Tableau heeft uit het oogpunt van monitoring wel toegang tot de statistieken over systeemgebruik, accountstatus en prestaties.

## Gebruikersbeveiliging

De enigen die toegang tot uw site en content hebben, zijn de gebruikers die sitebeheerders of cloudbeheerders expliciet toevoegen. Als een gebruiker niet langer in uw systeem is geautoriseerd, verwijdert u eenvoudigweg het gebruikersaccount van die persoon om de toegang tot Tableau Cloud en uw daarin opgeslagen inhoud in te trekken.

Tableau Cloud dwingt een time-out van 2 uur af voor een inactieve gebruikerssessie. Dit betekent dat gebruikers zich opnieuw moeten verifiëren als ze Tableau Cloud voor een periode van 2 uur niet hebben gebruikt. De time-outwaarde voor een inactieve sessie is een systeeminstelling die niet kan worden gewijzigd.

### Tableau-account

Uw Tableau-account biedt veilige, uniforme verificatie voor de website en services van Tableau.

Hier zijn enkele van de beveiligingsfuncties voor Tableau-accounts:

- Gebruikersaanmelding is beveiligd via HTTPS.
- Accounts worden voor een bepaalde tijd geblokkeerd na herhaalde mislukte aanmeldpogingen.
- Accounts worden gevalideerd aan de hand van het e-mailadres van de gebruiker om de identiteit te bewijzen.
- Wachtwoorden worden opgeslagen met behulp van cryptografische beveiliging. Medewerkers en contractanten van Tableau hebben geen toegang tot wachtwoorden in platte tekst.
- MFA-verificatie (meervoudige verificatie) kan worden ingeschakeld voor accounts die gebruikmaken van Tableau-verificatie.

Tableau Cloud-sitebeheerders en cloudbeheerders kunnen desgewenst de \*\*\*identiteitsprovider van uw organisatie gebruiken voor extra controle en een betere gebruikerservaring. Zie [Verificatie](https://help.tableau.com/current/online/nl-nl/security_auth.htm) en [Tableau Cloud Manager-verificatie](https://help.tableau.com/current/online/nl-nl/cloud_manager_auth.htm) voor meer informatie.

### Rollen en machtigingen

Een rol is een set machtigingen die wordt toegepast op een project, werkmap, weergave of databron om de interactie met gebruikers te beheren. Voor elk item is een breed scala aan specifieke machtigingen beschikbaar: weergeven, maken, bewerken, wijzigen, verwijderen en meer.

## Netwerkbeveiliging

**Belangrijk:** vanaf versie 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) en juni 2025 (Tableau Cloud) maakt Tableau gebruik van OpenSSL 3.4.x en beveiliging van niveau 2.Voor beveiliging van niveau 2 zijn sleutels van 2048 bits of langer vereist.Bestaande beveiligingssleutels van niveau 1 werken niet meer. U dient een nieuw sleutelpaar te genereren en implementeren.Als u sleutels van minimaal 2048 bits hebt gegenereerd zoals aanbevolen, hoeft u niets te doen.Ga voor meer informatie , ga voor het genereren van sleutels naar [Een SSL-sleutel genereren](https://help.tableau.com/current/server/nl-nl/ssl_cert_create.htm#generate-a-key) in de Help bij Server .

Alle communicatie tussen gebruikers en Tableau Cloud wordt voor een veilige data-overdracht versleuteld met SSL. Tableau Cloud ondersteunt TLS 1.2 en hoger. Zie het[Tableau Community](https://community.tableau.com/s/question/0D54T00000C5Q4mSAF/important-as-of-january-18th-2019-tableau-online-will-only-support-encrypted-connections-over-tls-12)\-forum voor meer informatie over TLS-ondersteuning. Een verscheidenheid aan versleutelingstechnieken zorgen voor beveiliging van browser tot serverniveau tot opslagplaats en terug. Bovendien biedt Tableau Cloud na de migratie naar Salesforce [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) geen ondersteuning meer voor HTTP/1.0.; klanten moeten HTTP/1.1 of hoger gebruiken voor betere prestaties en beveiliging. Tot slot beschikt Tableau over veel ingebouwde beveiligingsmechanismen om spoofing, hijacking en SQL-injectieaanvallen te helpen voorkomen. Tableau test en reageert ook actief op nieuwe bedreigingen met maandelijkse updates.

## Toepassingsbeveiliging

De Tableau Cloud\-omgeving wordt gehost in een multi-tenantconfiguratie, waardoor de gebruikers, data en metadata van verschillende klanten van elkaar worden gescheiden.

### E-mailmeldingen

Tableau maakt gebruik van DMARC (Domain-based Message Authentication, Reporting, and Conformance) om de e-mailbeveiliging te verbeteren. DMARC is een e-mailvalidatiesysteem dat zowel afzenders als ontvangers van e-mails beschermt tegen spam, phishing en spoofing. Het werkt met de SPF- en DKIM-protocollen (respectievelijk Sender Policy Framework en DomainKeys Identified Mail) om e-mailservers te instructies te geven over de verwerking van niet-geverifieerde e-mails. DMARC helpt bijvoorbeeld voorkomen dat niet-geverifieerde afzenders e-mails verzenden die ten onrechte claimen dat ze van Tableau afkomstig zijn. Zo worden gebruikers beschermd en worden de e-mailmeldingen van Tableau vertrouwd en op betrouwbare wijze afgeleverd.

DMARC is standaard ingeschakeld voor alle e-mailmeldingen van Tableau, waaronder Tableau Cloud Manager- en site-uitnodigingen, statistieken, datameldingen, vernieuwingsfouten, enzovoort.

## Databeveiliging

Met Tableau Cloud is het niet meer nodig om VPN's of tunnels in uw bedrijfsomgeving te implementeren. Veel databronnen kunnen als extracten worden vastgelegd en vervolgens regelmatig worden vernieuwd. Als u automatische vernieuwingen wilt toepassen, moet u referenties insluiten in de verbindingsinformatie voor de databron. Voor databronnen van Google en Salesforce.com kunt u referenties insluiten in de vorm van OAuth 2.0-toegangstokens.

U kunt extra beveiliging in uw werkmappen en databronnen definiëren door gebruikers- en databronfilters toe te voegen. Tableau biedt ook een gebruikersfilter waarmee u databeveiliging op rijniveau kunt inschakelen. Dit gebeurt op basis van de gebruikersnaam, groep of de volledige naam van de huidige gebruiker. Met gebruikersfilters kunt u een filter op uw data instellen op basis van de identiteit van de persoon die de data bekijkt. Zo kan de verkoopdirecteur voor de regio West bijvoorbeeld wel de resultaten zien voor de verkoop in het westen, maar niet voor andere regio's. U kunt gebruikersfilters instellen wanneer u werkmappen en databronnen publiceert vanuit Tableau Desktop.

Voor informatie over de alternatieven die u kunt toepassen om beveiliging op rijniveau in Tableau te implementeren, verwijzen wij u naar [Overzicht van beveiligingsopties op rijniveau in Tableau](https://help.tableau.com/current/online/nl-nl/rls_options_overview.htm).

### HIPAA-naleving

Tableau Cloud voldoet aan de vereisten van de HIPAA-wetgeving (Health Information and Portability Accountability Act) en kan op een HIPAA-conforme manier worden aangeboden om de behoeften van gebruikers in de gezondheidszorg en biowetenschappen na te leven. Zie de whitepaper 'Tableau Cloud and the HIPAA Security Rule' op de site [Salesforce Trust | Naleving](https://compliance.salesforce.com/en/services/tableau) voor meer informatie.

### PCI-DSS-naleving

Tableau Cloud voldoet aan de Payment Card Industry Data Security-norm (PCI-DSS) 4.0. PCI-DSS-naleving van Tableau is gebaseerd op het model voor gedeelde verantwoordelijkheid. Dit model vereist dat zowel Tableau Cloud, de serviceprovider en klanten hun eigen verantwoordelijkheden nemen om te zorgen dat de omgeving volledig PCI-DSS-compatibel is. Zie het blogbericht [Keep Payment and Cardholder Data Secure with PCI-DSS Compliance for Tableau Cloud](https://www.tableau.com/nl-nl/blog/tableau-cloud-pci-dss-compliant) en 'Tableau Cloud PCI DSS White Paper (EN)' op de site [Salesforce Trust | Naleving](https://compliance.salesforce.com/en/services/tableau) voor meer informatie over de inzet en verantwoordelijkheden van Tableau Cloud en de belangrijkste overwegingen die u moet maken binnen het model voor gedeelde verantwoordelijkheid om volledig aan dit model te voldoen.

## Datalocatie

Tableau Cloud wordt gehost op [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) van Salesforce.

Tableau Cloud is zodanig gestructureerd dat u zelf de regio kunt kiezen waar uw site en de bijbehorende data worden opgeslagen. Als nieuwe klant kunt u tijdens het instellen van de site een van de volgende regio's selecteren: 

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2">Territorium</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Regio</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Azië</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Azië-Pacific</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Australië</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">India</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indonesië</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Japan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Singapore</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Zuid-Korea</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Duitsland</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Zwitserland</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VK</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Noord-Amerika</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Canada</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Quebec</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VS-Oost</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Virginia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">VS-West</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Oregon</td></tr></tbody></table>

Indien nodig kunt u uw bestaande site via het migratieproces naar een andere regio verplaatsen. Neem contact op met uw Tableau Sales-accountmanager om deze wijziging aan te vragen.

Er wordt regelmatig een back-up van uw site gemaakt in de geselecteerde regio. U kunt de locatie van uw site verifiëren door u aan te melden bij Tableau Cloud, de hostnaam aan het begin van de URL te noteren en deze vervolgens te vergelijken met de kolom **Sitelocatie** in [IP-adressen voor autorisatie van dataproviders](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm#safelist). Zo komen URL's die beginnen met **10ax**, **10ay**, **10az**, **us-west-2b** en **prod-uswest-c** overeen met de regio VS West - Oregon. Data die betrekking hebben op een locatie in de regio VS-West Oregon worden opgeslagen en ook als back-up bewaard in Oregon.

- Zie de productpagina van [Tableau Cloud](https://www.tableau.com/nl-nl/products/cloud-bi) voor informatie over het aanvragen van een nieuwe site.
- Zie [Onderhoud van Tableau Cloud-systeem](https://help.tableau.com/current/online/nl-nl/to_maintenance_schedule.htm) voor meer informatie over het Tableau Cloud-onderhoudsschema.

## Zie ook

[Data actueel houden](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm#tableau-online-ip-addresses-for-data-provider-authorization)

[OAuth-verbindingen](https://help.tableau.com/current/online/nl-nl/protected_auth.htm)

[Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm)

[Hoe SAML-verificatie werkt](https://help.tableau.com/current/online/nl-nl/saml.htm)

[Gebruikersfilters](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#publish_userfilters.htm) (Tableau Help)