---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bef23ea668b516f2df08603b35f0f63559113c65d814506e3dbbc59ba2c314ff
title: Een beheerdersaccount toevoegen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/startup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e75c552a55a634d9f5f534887c860f89997bfadc5eea45d05e7ab2ce68797e8
description: Add the initial administrator account to activate Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een beheerdersaccount toevoegen

De laatste stap bij het activeren van Tableau Server is het toevoegen van het initiële beheerdersaccount. De beheerder heeft volledige toegang tot de server, inclusief de mogelijkheid om gebruikers, groepen en projecten te beheren.

De server moet actief zijn wanneer u de eerste beheerdersgebruiker aanmaakt.

Als u de identiteitsopslag van Tableau Server hebt geconfigureerd voor gebruik van LDAP of Active Directory, moet de initiële beheerder die u opgeeft, een account in de directory zijn. De eerste beheerder is doorgaans verschillend van het gebruikersaccount op de Tableau Server-computer die u gebruikt om `tsm` uit te voeren.

Deze accounts kunnen echter hetzelfde zijn als u het Tableau Server-identiteitenarchief hebt geconfigureerd voor gebruik van LDAP of Active Directory en de eerste beheerder lid is van de groep `tsmadmin` op de Tableau Server-computer.

## Vereisten

Voordat u doorgaat met de procedures in dit onderwerp, moet u aan de volgende vereisten voldoen zoals beschreven in [Tableau Server installeren en configureren](https://help.tableau.com/v0.0/server-linux/nl-nl/install_config_top.htm):

- [TSM installeren en initialiseren](https://help.tableau.com/v0.0/server-linux/nl-nl/setup.htm)
- [Tableau Server activeren en registreren](https://help.tableau.com/v0.0/server-linux/nl-nl/activate.htm)
- [Initiële knooppuntinstellingen configureren](https://help.tableau.com/v0.0/server-linux/nl-nl/config_general.htm)

Nadat de initialisatie van Tableau Server is voltooid, geeft het installatieprogramma een pagina weer waarin u de Tableau Server-beheerder kunt aanmaken.

- Als u tijdens de installatie een lokaal identiteitenarchief hebt geconfigureerd, geeft u een naam en wachtwoord op die u wilt gebruiken.
- Als u tijdens de installatie een LDAP- of Active Directory-identiteitenarchief hebt geconfigureerd, moet u een gebruikersaccount opgeven dat lid is van de directory.
- In de `username`\-waarde mag geen apenstaartje (@) voorkomen, tenzij het achtervoegsel van de gebruikersnaam overeenkomt met het primaire domein van Tableau Server. Als Tableau Server bijvoorbeeld verbinding maakt met het domein 'myco.com', kan de gebruikersnaam 'user@example.com@myco.com' niet worden gebruikt.

Als u op afstand installeert, moet u zich aanmelden bij TSM op de fysieke computer waarop Tableau Server wordt geïnstalleerd. Of u kunt de computer op afstand gebruiken en de tabcmd-opdracht [initialuser](https://help.tableau.com/v0.0/server-linux/nl-nl/tabcmd_cmd.htm#initialu) uitvoeren vanuit een shell.

U moet het eerste beheerdersaccount voor Tableau Server maken.

- Als u tijdens de installatie een lokaal identiteitenarchief hebt geconfigureerd, geeft u een naam en wachtwoord op die u wilt gebruiken.
- Als u tijdens de installatie een LDAP- of Active Directory-identiteitenarchief hebt geconfigureerd, moet u een gebruikersaccount opgeven dat lid is van de directory.
- In de `username`\-waarde mag geen apenstaartje (@) voorkomen, tenzij het achtervoegsel van de gebruikersnaam overeenkomt met het primaire domein van Tableau Server. Als Tableau Server bijvoorbeeld verbinding maakt met het domein 'myco.com', kan de gebruikersnaam 'user@example.com@myco.com' niet worden gebruikt.

Voer de volgende opdracht uit om de initiële gebruiker te maken: `tabcmd`:

`tabcmd initialuser --server http://localhost --username '<new-admin-username>'`

Bijvoorbeeld:

`tabcmd initialuser --server http://localhost --username 'tableau-admin'`

Als u het HTTP-protocol op een andere poort dan 80 uitvoert, geeft u de poort op na de hostnaam. Bijvoorbeeld: `--server http://localhost:8080`.

Nadat u de opdracht hebt uitgevoerd, vraagt de shell om een beheerderswachtwoord.

## Volgende stappen

Nadat u het Tableau Server-beheerdersaccount hebt aangemaakt, kunt u uw implementatie voortzetten aan de hand van de configuratie-onderwerpen bij [Taken na de installatie](https://help.tableau.com/v0.0/server-linux/nl-nl/config_post_install.htm).

**Belangrijk:** u moet het PostgreSQL-stuurprogramma installeren als u de ingebouwde beheerweergaven wilt gebruiken. U vindt stuurprogrammalinks en installatie-instructies voor alle ondersteunde connectors op de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers).