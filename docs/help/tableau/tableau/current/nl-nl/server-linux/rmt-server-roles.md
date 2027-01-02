---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69b8dac0d6fe89456c141ab9fb5fcd28f18a9fdd3f2fbfb15f76b455078a92fa
title: Gebruikers en verificatie beheren in Resource Monitoring Tool van Tableau (RMT)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f698006edcd256c6c9d51ca043f19ff0835ce75bbc2f5f518fb45b29a6c9647e
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers en verificatie beheren in Resource Monitoring Tool van Tableau (RMT)

Wanneer u RMT installeert, maakt u tijdens de configuratie een beheergebruiker aan. Die gebruiker heeft machtigingen om alle taken op de RMT-server uit te voeren. U kunt later andere gebruikers toevoegen en opgeven welke taken deze met betrekking tot RMT kunnen uitvoeren.

## Een lokale gebruiker toevoegen

Om gebruikers aan RMT toe te voegen, klikt u op het menu Beheerder en selecteert u Gebruikers (deze optie is mogelijk niet beschikbaar als u geen omgeving hebt geconfigureerd).

Om een nieuwe gebruiker toe te voegen in Resource Monitoring Tool:

1. Selecteer in het menu **Admin** Users.
2. Klik op New User.
3. Geef een gebruikersnaam en wachtwoord op en pas de serverrollen toe.
4. Klik op Save.

## Een gedelegeerde gebruiker toevoegen

Vanaf versie 2023.1 kunnen gebruikers worden geverifieerd met de referenties van hun domeinaccount in plaats van een afzonderlijk wachtwoord dat lokaal in RMT is opgeslagen. Wanneer een gebruiker die is geconfigureerd voor gedelegeerde verificatie zich aanmeldt bij RMT, geeft RMT de gebruiker en het ingevoerde wachtwoord door ter verificatie aan het besturingssysteem (OS) van de computer.

**Opmerking:** Vanaf versie 2025.2 kunt u PAM-verificatie gebruiken voor gedelegeerde verificatie. Zie [Op PAM gebaseerde verificatie in Resource Monitoring Tool van Tableau (RMT)](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-authentication-PAM.htm) voor meer informatie.

Om een nieuwe, gedelegeerde gebruiker toe te voegen in Resource Monitoring Tool:

1. Selecteer in het menu **Admin** Users.
2. Klik op New User. Standaard is dit een lokale gebruiker.
3. Selecteer Besturingssysteem (gedelegeerd).
4. Geef een Gebruikersnaam op.
    
    Typ _alleen_ de gebruikersnaam. Voer geen domein in.
    
    Bij het aanmelden bij RMT voert de gebruiker diens standaard netwerkwachtwoord in. Het besturingssysteem verifieert dit.
5. Selecteer de serverrollen die de gebruiker moet hebben. Zie hieronder voor meer details over serverrollen.
6. Klik op Save.

## Gebruikersverificatie wijzigen

Vanaf versie 2023.1.0 of hoger kunt u een bestaande gebruiker van het ene verificatietype naar het andere wijzigen. Om verificatie van een bestaande gebruiker te wijzigen:

1. Klik op het pictogram Bewerken.
2. Selecteer de Verificatiemodus die u wilt:
    - Als u overstapt naar de modus Besturingssysteem (gedelegeerd), hoeft u alleen de gebruikersnaam (zonder domein) in te voeren. De gebruiker geeft bij aanmelden diens eigen wachtwoord op. Het bestaande wachtwoord dat in RMT is opgeslagen, wordt verwijderd en kan niet worden hersteld.
    - Als u overstapt naar de modus RMT (Lokaal) moet u een gebruikersnaam en wachtwoord invoeren. Deze worden lokaal opgeslagen door RMT.
3. Bevestig de Serverrollen die zijn geselecteerd voor de gebruiker.
4. Klik op **Opslaan** om uw wijzigingen op te slaan.

## Serverrollen in Resource Monitoring Tool van Tableau

De Resource Monitoring Tool van Tableau heeft verschillende serverrollen die u aan gebruikers kunt toewijzen om hen toestemming te geven om bepaalde taken uit te voeren.

In de volgende tabel staan de beschikbare rollen en wat elke rol de gebruiker toestaat:

| Serverrollen | Rolbeschrijving |
| --- | --- |
| Logboekbundels downloaden. | Logboekbestanden downloaden. |
| TDS-bestanden downloaden | **.Tds**\-bestanden downloaden. |
| Chargeback-rapporten genereren | Chargebackrapporten maken. |
| Server-/omgevingsbeheer | Heeft machtigingen om alle configuraties bij te werken. |
| Gebruikersbeheer | Gebruikers maken en bewerken. |
| Webhookbeheer | Instellingen voor Slack-meldingen beheren. |

### Problemen bij verificatie oplossen

Zie [Fouten bij gebruikersverificatie oplossen](https://help.tableau.com/current/server-linux/nl-nl/rmt-troubleshoot-user-signin.htm) voor meer informatie over het oplossen van problemen met de aanmelding en verificatie van gebruikers.

## Andere artikelen in deze sectie