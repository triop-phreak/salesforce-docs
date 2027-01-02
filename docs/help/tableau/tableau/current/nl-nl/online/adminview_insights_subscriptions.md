---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acd5d3c647aed56f67ce19f1a2f0fbd272c3419fdb543b331c837f496c1ed8b4
title: Databron Abonnementen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04f694ab9eb7c2ff99a52278348a2319d5b1fc48b494cef7aa5ef7fc5542ab62
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databron Abonnementen

De databron Abonnementen verschaft details over abonnementen op de site, inclusief de naam van de maker en ontvanger, het inhoudsitem, de jobstatus en planningen. Sitebeheerders kunnen deze data gebruiken om de weergave-ervaring te verbeteren voor gebruikers die toegang hebben tot inhoud via abonnementen.

Vanaf februari 2024 bevat de databron Abonnementen Tableau Pulse-informatie voor uw site. De velden "Groepsnaam van abonnee" en "Groeps-LUID van abonnee" zijn opgenomen in de map Gebruiker. In deze velden worden de groepsnaam en LUID weergegeven wanneer een gebruiker een statistiek volgt als onderdeel van een groep.

## Aangepaste weergaven maken

Als u een sitebeheerder bent of iemand aan wie toegang is verleend tot het Beheerdersinzichten-project, hebt u rechtstreeks toegang tot de Beheerdersinzichten-databronnen vanuit Tableau Cloud met webauthoring of via Tableau Desktop om aangepaste weergaven samen te stellen. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie over verbinding maken met de databronnen Beheerdersinzichten.

### Voorbeeld: Hoe vaak ontvangen gebruikers abonnementen?

Gebruik de volgende stappen om een weergave te maken waarin wordt weergegeven hoe vaak gebruikers abonnementen ontvangen.

1. Maak verbinding met de databronnen Abonnementen en TS-gebeurtenissen.
2. Selecteer Data > Combinatierelaties bewerken.
3. Stel in het dialoogvenster Relaties combineren de primaire databron in op Abonnementen en selecteer het keuzerondje Aangepast.
4. Klik op Toevoegen.
5. In het dialoogvenster Veldtoewijzing toevoegen/bewerken wijst u E-mailadres van abonnee toe aan Gebruikersnaam van actor en klikt u op OK.
6. Klik op OK om het dialoogvenster Relaties combineren te verlaten.
7. Sleep vanaf het venster Data E-mailadres van abonnee, Onderwerp en Laatst verzonden (lokaal) naar de container Rijen.
8. Sleep vanaf het venster Data Aantal gebeurtenissen naar de container Kolommen.
9. Controleer of Item-LUID, Item Type en Gebruikersnaam van actor de koppelingsvelden in het venster Data zijn. Als er verbroken koppelingen zijn, klikt u op het pictogram naast de veldnaam om de twee databronnen te koppelen.
10. Sleep vanaf het venster Data Abonnementsstatus naar Kleur op de kaart Markeringen.

### Voorbeeld: Wat zijn de meest populaire Pulse-statistieken?

Gebruik de volgende stappen om een weergave te maken die de populairste Tableau Pulse-statistieken weergeeft.

1. Maak verbinding met de databron Abonnementen.
2. Sleep vanuit het deelvenster Data de optie Item Type naar de container Filter en schakel het selectievakje Statistiek in het dialoogvenster in.
3. Sleep Item-LUID en Item Name naar de container Rijen.
4. Sleep CNT (Gebruikers-LUID van abonnee) naar de container Kolommen.
5. Selecteer in de werkbalk de knop Aflopend sorteren om de X-as te sorteren.
    
    **Opmerking:** in de visualisatie worden geabonneerde gebruikers afzonderlijk weergegeven. Om gebruikers te bekijken die per groep zijn geabonneerd, gebruikt u de velden "Groepsnaam van abonnee" en "Groeps-LUID van abonnee".
6. Klik in het menu op Analyse > Berekend veld maken.
    
    1. Naam:
        
        Is Group Follow
    2. Berekening:
        
        NOT ISNULL(Subscriber Group LUID)
7. Sleep vanaf het venster Data Is groep gevolgd naar Kleur op de kaart Markeringen.
8. Sleep Groepsnaam van abonnee naar Detail op de kaart Markeringen.
    
    > [!TIP]
    > 
    > als u begrijpt welke gebruikers ervoor hebben gekozen een statistiek zelf te volgen, in plaats van door anderen te worden toegevoegd, kunt u bepalen welke statistieken van nature populair zijn.
9. Klik in het menu op Analyse > Berekend veld maken.
    
    1. Naam:
        
        User Self-Followed
    2. Berekening:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. Sleep vanaf het venster Data Gebruiker zelf gevolgd naar Kleur op de kaart Markeringen.

## Doe meer met uw data

Met Tableau Prep kunt u Abonnementen samenvoegen met andere Beheerdersinzichten-databronnen op de volgende velden om meer inzicht te krijgen in uw site. Als u data van meerdere Tableau Cloud-sites analyseert, moet u ook een join maken voor "Site-LUID = Site-LUID".

- Voeg Abonnementen toe aan TS-gebeurtenissen op "E-mailadres van abonnee = Gebruikersnaam van actor"

Zie [Data aggregeren, er een join van maken of ze verenigen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm) in de Help van Tableau Prep voor meer informatie.

## Dataschema

In de volgende tabel worden de velden weergegeven die deel uitmaken van de databron Abonnementen. Elke rij met data komt overeen met een combinatie van abonnement en ontvanger.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Map</th><th>Veldnaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>Tekenreeks</td><td>De LUID van het item dat in het abonnement is opgenomen</td></tr><tr><td>Item Type</td><td>Tekenreeks</td><td>Het type item dat in het abonnement is opgenomen, dit kan een werkmap of een weergave zijn.</td></tr><tr><td>Item Name</td><td>Tekenreeks</td><td>Weergavenaam van het item dat in het abonnement is opgenomen</td></tr><tr><td>Item Owner Email</td><td>Tekenreeks</td><td>E-mailadres van de eigenaar van het item</td></tr><tr><td>Item Hyperlink</td><td>Tekenreeks</td><td>Volledige URL van het item op de site</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>Tekenreeks</td><td>De voorwaarde voor wanneer abonnementen worden verzonden, ofwel Altijd of Wanneer data beschikbaar zijn</td></tr><tr><td>Has Image Attached</td><td>Booleaanse waarde</td><td>Geeft aan of er een afbeelding is bijgevoegd bij de abonnementsmail</td></tr><tr><td>Has PDF Attached</td><td>Booleaanse waarde</td><td>Geeft aan of er een PDF is bijgevoegd bij de abonnementsmail</td></tr><tr><td>Is Extract Refresh Triggered</td><td>Booleaanse waarde</td><td>Geeft aan of het data-extract dat aan het abonnement is gekoppeld, is vernieuwd</td></tr><tr><td>Schedule LUID</td><td>Tekenreeks</td><td>De LUID van de planning</td></tr><tr><td>Schedule Name</td><td>Tekenreeks</td><td>Naam van de planning</td></tr><tr><td>Subject</td><td>Tekenreeks</td><td>Het onderwerp van het abonnement</td></tr><tr><td>Subscription LUID</td><td>Tekenreeks</td><td>De LUID van het abonnement</td></tr><tr><td>Subscription Status</td><td>Tekenreeks</td><td>Status van het abonnement, dit kan Actief of Opgeschort zijn.</td></tr><tr><td>Subscription ID</td><td>Getal</td><td>De ID van het abonnement</td></tr><tr><td>Created At</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop het abonnement is aangemaakt</td></tr><tr><td>Created At (Local)</td><td>Datum-tijd</td><td>Datum en tijd waarop het abonnement is aangemaakt, aangepast met de parameter Timezone.</td></tr><tr><td>Last Sent</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop het abonnement voor het laatst is verzonden</td></tr><tr><td>Last Sent (Local)</td><td>Datum-tijd</td><td>Datum en tijd waarop het abonnement voor het laatst is verzonden, aangepast met de parameter Timezone.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>Tekenreeks</td><td>E-mailadres van de gebruiker die het abonnement heeft aangemaakt</td></tr><tr><td>Created By User LUID</td><td>Tekenreeks</td><td>De LUID van de gebruiker die het abonnement heeft aangemaakt</td></tr><tr><td>Subscriber Email</td><td>Tekenreeks</td><td>E-mailadres van de gebruiker die het abonnement ontvangt</td></tr><tr><td>Subscriber User LUID</td><td>Tekenreeks</td><td>De LUID van de gebruiker die het abonnement ontvangt</td></tr><tr><td>Subscriber Group Name</td><td>Tekenreeks</td><td>Als de gebruiker een statistiek volgt als onderdeel van een groep, is dit de naam van de groep.</td></tr><tr><td>Subscriber Group LUID</td><td>Tekenreeks</td><td>Als de gebruiker een statistiek volgt als onderdeel van een groep, is dit de LUID van de groep.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>Tekenreeks</td><td>Dag van de maand waarop dit schema wordt uitgevoerd</td></tr><tr><td>Day of Week</td><td>Tekenreeks</td><td>Dag van de week waarop dit schema wordt uitgevoerd</td></tr><tr><td>Schedule Type</td><td>Tekenreeks</td><td>Geeft aan of het schema per uur, per dag, per week of per maand wordt uitgevoerd.</td></tr><tr><td>Minute Interval</td><td>Tekenreeks</td><td>Hoe vaak het schema wordt uitgevoerd, in minuten.</td></tr><tr><td>Start At Minute</td><td>Tekenreeks</td><td>Tijdstip waarop het schema start</td></tr><tr><td>End At Minute</td><td>Tekenreeks</td><td>Tijdstip waarop het schema eindigt</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>Tekenreeks</td><td>De LUID van de taak</td></tr><tr><td>Task ID</td><td>Getal</td><td>De ID van de taak</td></tr><tr><td>Task Type</td><td>Tekenreeks</td><td>Het type achtergrondtaak dat aan deze taak is gekoppeld, bijvoorbeeld extraheren, abonneren of Bridge-vernieuwen.</td></tr><tr><td>Consecutive Failure Count</td><td>Getal</td><td>Aantal keren dat de taak is mislukt</td></tr><tr><td>Historical Queue Time</td><td>Getal</td><td>De tijd in seconden waarin de taak in de wachtrij heeft gestaan.</td></tr><tr><td>Historical Run Time</td><td>Getal</td><td>De tijd in seconden die nodig was om de taak te voltooien. De tijd in de wachtrij wordt niet meegerekend.</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop de databron Beheerdersinzichten voor het laatst is gepubliceerd</td></tr><tr><td>Number of Recipients</td><td>Getal</td><td>Aantal unieke ontvangers</td></tr><tr><td>Number of Subscriptions</td><td>Getal</td><td>Aantal unieke abonnementen</td></tr><tr><td>Timezone</td><td>Tekenreeks</td><td>Geeft de tijdzone op waarin de datums worden weergegeven. Dit veld vertegenwoordigt een geheel getal dat wordt gebruikt om het aantal uren te bepalen dat moet worden verschoven ten opzichte van UTC. Er wordt geen rekening gehouden met de zomertijd.</td></tr></tbody></table>