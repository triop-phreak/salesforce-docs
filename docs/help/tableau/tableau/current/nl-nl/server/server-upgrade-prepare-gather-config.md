---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36117d6733558b89edab138b9c928c27af71c2c99048cafce9af68c3dcb137bf
title: Server-upgrade - Configuratiegegevens verzamelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-prepare-gather-config.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare-gather-config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7dfe2a4150bbbf958041a342aec7e90204d4fb99850a07036664d89f32622e40
description: Gather configuration details before a Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Configuratiegegevens verzamelen

Als u een in-place upgrade uitvoert (u voert geen hardware-update uit als onderdeel van de upgrade), blijven vrijwel alle configuratiedata behouden. Strikt genomen hoeft u in dit geval niet alle configuratiegegevens te verzamelen. Wij adviseren u echter om de informatie te verzamelen zoals beschreven in dit onderwerp. In het ergste geval, als de upgrade mislukt, beschikt u over een record van alle configuratiegegevens voor het geval dat u de computer moet herstellen. U kunt in ieder geval de verzamelde configuratiegegevens gebruiken om de upgrade te verifiëren wanneer deze is voltooid.

## Schermafbeeldingen maken

Een relatief snelle manier om de basis van uw configuratie vast te leggen, is door schermafbeeldingen te maken van de TSM-webinterfacepagina's en het Tableau Server-beheergebied.

Klik door alle zichtbare pagina's en maak schermafbeeldingen:

- [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm)
- [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server/nl-nl/sign_in_server_admin.htm)

## Het aantal objecten vastleggen

Wanneer u zich in het beheergebied van Tableau Server bevindt, telt en registreert u het volgende op elke site:

- Projecten, werkmappen, weergaven en databronnen
- Gebruikers en groepen

## Assetbestanden verzamelen

Veel van de ondersteunende bestanden (certificaten, IdP-metadata, logo's enz.) die u naar Tableau Server uploadt, zijn niet toegankelijk met TSM nadat u ze hebt geüpload. Bestanden die door de Clientbestandsservice worden geüpload en beheerd, worden hernoemd en onleesbaar gemaakt voordat ze in de implementatie worden gedistribueerd. Met dit proces worden ook de parameters van de bestandskenmerken ingesteld die vereist zijn voor Tableau-services. Hierdoor worden bestanden voor de volgende bestanden niet aan één enkele bestandslocatie op het bestandssysteem toegewezen. Als u een van de volgende bestanden hebt geüpload, zorg er dan voor dat u kopieën ervan opslaat op de computer waarop Tableau Server draait:

- SAML-certificaatbestand
- SAML-sleutelbestand
- SAML IdP-metadatabestand
- OpenID.static.file
- Kerberos.keytab-bestand
- LDAP Kerberos-keytab-bestand
- LDAP Kerberos-configuratiebestand
- Wederzijds SSL-certificaatbestand
- Wederzijds SSL-intrekkingsbestand
- Aanpassing header-logobestand
- Aanpassing aanmeldingslogobestand
- Aanpassing compact logobestand

## Aangepaste configuratiegegevens verzamelen

Sommige configuratiegegevens worden niet weergegeven op de TSM- of Tableau Server-webpagina's. Dit gedeelte bevat configuratiegegevens die u mogelijk moet verzamelen, afhankelijk van hoe u uw Tableau-implementatie hebt aangepast.

### Veilige SMTP

Als u TLS voor Tableau Server hebt geconfigureerd, moet u de TLS-gerelateerde configuraties vastleggen die niet in de configuratie van E-mailserver van de TSM-webgebruikersinterface zijn opgenomen.

Om de TLS-gerelateerde configuraties te verzamelen, moet u `tsm configuration get` uitvoeren met de volgende sleutelwaarden:

- `svcmonitor.notification.smtp.ssl_enabled`
- `svcmonitor.notification.smtp.ssl_required`
- `svcmonitor.notification.smtp.ssl_check_server_identity`
- `svcmonitor.notification.smtp.ssl_trust_all_hosts`
- `svcmonitor.notification.smtp.ssl_ciphers`
- `svcmonitor.notification.smtp.ssl_versions`

Voer de volgende opdracht uit om bijvoorbeeld de lijst met versleutelingen op te halen die zijn geconfigureerd voor SMTP TLS:

tsm configuration get -k svcmonitor.notification.smtp.ssl\_ciphers

Meer informatie over elk van de bovenstaande sleutels vindt u in het TSM CLI-gedeelte van [SMTP-instellingen configureren](https://help.tableau.com/current/server/nl-nl/config_smtp.htm).

### Analyse-uitbreidingen

Als u analyse-uitbreidingen hebt geconfigureerd (voorheen 'externe services' genoemd), moet u uw configuratiegegevens vastleggen. Bij een upgrade naar Tableau Server 2020.2 of hoger wordt alle configuratie voor deze functie verwijderd.

Voer de volgende opdracht uit om de configuratie van de analyse-uitbreidingen op te halen uit Tableau Server-versies 2019.1 tot en met 2020.1:

tsm security vizql-extsvc-ssl list

Voer de volgende tsm-opdracht uit om het wachtwoord op te halen dat is opgeslagen voor de verbinding met de analyse-uitbreidingen (indien van toepassing):

tsm configuration get -k vizqlserver.rserve.password

Als u SSL hebt geconfigureerd, zou u ook een kopie van het certificaat voor analyse-extensies moeten hebben.

### Externe opslagplaats

Dit is alleen van toepassing als u de configuratie voor Externe opslagplaats met Tableau Server gebruikt. Als u niet zeker weet of dit op u van toepassing is, raadpleegt u [Externe opslagplaats Tableau Server](https://help.tableau.com/current/server/nl-nl/server_external_repo.htm).

Als u een externe opslagplaats gebruikt, moet u mogelijk aanvullende stappen ondernemen bij het upgraden.

- **Geen versiewijziging**: als er in PostgreSQL geen versiewijziging is, zijn er geen speciale acties vereist.
- **Kleine versiewijziging**: als er in PostgreSQL een kleine versiewijziging is, moet u uw externe opslagplaats bijwerken voordat u Tableau Server bijwerkt. In de meeste gevallen zijn hiervoor methoden beschikbaar. Welke methode u gebruikt, is afhankelijk van de locatie van uw opslagplaats en valt buiten het bereik van deze documentatie.
- **Grote versiewijziging**: als er in PostgreSQL een grote versiewijziging is, moet u de stappen uitvoeren die in worden beschreven in [Tableau Server upgraden met externe opslagplaats voor een nieuwe belangrijke versie van PostgreSQL](https://help.tableau.com/current/server/nl-nl/server_external_repo_upgrade_postgres.htm).
    
    De stappen zijn:
    
    1. Een nieuwe instantie van PostgreSQL DB maken. Zie voor meer informatie:
        - [Een PostgreSQL DB-instantie maken in AWS Relational Database Service (RDS)](https://help.tableau.com/current/server/nl-nl/server_external_repo_configure_RDS.htm)
        - [Een Azure Database PostgreSQL-instantie maken op Azure](https://help.tableau.com/current/server/nl-nl/server_external_repo_configure_Azure.htm)
        - [Een PostgreSQL-instantie maken in Google Cloud](https://help.tableau.com/current/server/nl-nl/server_external_repo_configure_gcp.htm)
        - [Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server/nl-nl/server_external_repo_configure_standalone.htm)
    2. Een configuratiebestand maken en het SSL-certificaatbestand downloaden voor de nieuwe instantie die u in stap 1 hebt gemaakt.
    
    Tijdens de upgrade moet u Tableau Server met behulp van het configuratiebestand naar de nieuwe instantie verwijzen. Tijdens het upgradeproces wordt de inhoud van uw huidige externe opslagplaats naar de nieuwe instantie gemigreerd. Zie [Tableau Server upgraden met externe opslagplaats voor een nieuwe belangrijke versie van PostgreSQL](https://help.tableau.com/current/server/nl-nl/server_external_repo_upgrade_postgres.htm) voor meer informatie.

### Extern bestandsarchief

Er zijn geen speciale stappen, acties of configuratie vereist bij het upgraden van Tableau Server geconfigureerd met Extern bestandsarchief. U kunt Tableau Server via de normale procedure upgraden.

### Poortaanpassing

Als u het dynamische poortbereik hebt gewijzigd of handmatig poorten voor Tableau Server hebt geconfigureerd, legt u de wijzigingen vast die u hebt aangebracht.

Voer de volgende opdracht uit:

tsm topology list-ports

Zie [Tableau Services Manager-poorten](https://help.tableau.com/current/server/nl-nl/ports.htm) voor meer informatie.

### Proxy-aanpassing

Als u OAuth gebruikt en wijzigingen hebt aangebracht in het bestand `net.properties` voor Tableau Server in de map `<drive>:\Program Files\Tableau\Tableau Server\packages\repository.<version>\jre\conf`, moet u de wijzigingen die u hebt aangebracht, vastleggen. Het upgradeproces maakt een nieuw bestand `net.properties` en het kan zijn dat u het nieuwe bestand moet bijwerken nadat u de upgrade hebt uitgevoerd.

U kunt een kopie op een veilige locatie opslaan en deze na de upgrade gebruiken om te vergelijken met het nieuw gemaakte bestand om eventuele verschillen te controleren.

Zie [Een proxy configureren voor OAuth-verificatie](https://help.tableau.com/current/pro/desktop/nl-nl/config_proxy_oauth.htm) in de hulp voor Tableau Desktop en Webauthoring voor meer informatie.

Ga door naar [Server-upgrade - Licentiestatus verifiëren](https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare-verify-licensing.htm)