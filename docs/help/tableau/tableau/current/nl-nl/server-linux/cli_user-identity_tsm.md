---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5fd4a3e4468d350fa8602964b1ccff6cfb577b8ed00063ec2fa9fff8e64ad98
title: tsm user-identity-store
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_user-identity_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_user-identity_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e63cd5cc4aa4f66727be797d8c568854f2bff64fbc95914a6cea553c86da3fc8
description: Reference for tsm user-identity-store commands to modify identity store settings after install.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm user-identity-store

U kunt gebruikmaken van de opdrachten `tsm user-identity-store` om de instellingen van het identiteitenarchief voor Tableau Server te wijzigen na de initiële configuratie.

De initiële configuratie van het identiteitenarchief maakt deel uit van het installatieproces. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm).

Zie [Identiteitenarchief](https://help.tableau.com/current/server-linux/nl-nl/plan_identity_store.htm) voor een inleiding tot identiteitenarchiefconcepten.

Zie [Referentie configuratie van het externe identiteitenarchief](https://help.tableau.com/current/server-linux/nl-nl/ldap_config.htm) voor een referentietabel voor de LDAP/Active Directory-configuratie.

- [get-group-mappings](#TSMGroupMap)
- [get-user-mappings](#TSMUserMap)
- [list](#TSMUIList)
- [set-connection](#TSMSetConnection)
- [set-group-mappings](#TSMSetGroupMap)
- [set-user-mappings](#TSMSetUserMap)
- [verify-group-mappings](#TSMverify-group-mappings)
- [verify-user-mappings](#TSMIDverify-user-mappings__[options])

## tsm user-identity-store get-group-mappings \[options\]

Geeft identiteitenarchiefgroeptoewijzingen weer.

### Overzicht

tsm user-identity-store get-group-mappings \[global options\]

## tsm user-identity-store get-user-mappings \[options\]

Geeft identiteitenarchiefgebruikerstoewijzingen weer.

### Overzicht

tsm user-identity-store get-user-mappings \[global options\]

## tsm user-identity-store list \[options\]

Geeft de configuratie van de gebruikersidentiteit weer.

### Overzicht

tsm user-identity-store list \[options\] \[global options\]

### Opties

\-v, --verbose

Optioneel.

Geeft alle configuratieparameters weer.

## tsm user-identity-store set-connection \[options\]

Stelt verbindingsparameters voor het identiteitenarchief in.

### Overzicht

tsm user-identity-store set-connection --kerbkeytab <kerbkeytab> \[options\] \[global options\]

### Opties

\-b,--bind <username and password | Kerberos>

Optioneel.

Stel het LDAP-verbindingstype in.

\-d,--domain <domain>

Optioneel.

Domeinnaam.

\-hn,--hostname <hostname>

Optioneel.

De hostnaam van de LDAP-server. Voor deze waarde kunt u een hostnaam of een IP-adres invoeren. De host die u hier opgeeft, wordt gebruikt voor gebruikers-/groepsquery's op het primaire domein. In het geval dat gebruikers-/groepsquery's zich in andere domeinen bevinden, zal Tableau Server DNS-query's uitvoeren om de juiste domeincontroller te identificeren.

\-kc,--kerbconfig <kerbconfig>

Optioneel.

Configuratiebestandspad Kerberos.

\-kp,--kerbprincipal <kerbprincipal>

Optioneel.

Principal Kerberos.

\-kt,--kerbkeytab <kerbkeytab>

Vereist.

Keytab-bestandspad Kerberos.

\-l,--port <port>

Optioneel.

Stel de LDAP-poortwaarde in.

\-lp,--ldappassword <ldappassword>

Optioneel.

LDAP-wachtwoord.

\-lu,--ldapusername <ldapusername>

Optioneel.

Stel de LDAP-gebruikersnaamwaarde in.

\-n,--nickname <nickname>

Optioneel.

NetBIOS-naam (bijnaam).

## tsm user-identity-store set-group-mappings \[options\]

Stelt identiteitenarchiefgroepstoewijzingen in en configureert LDAP-directory's die een willekeurig of aangepast schema implementeren.

### Overzicht

tsm user-identity-store set-group-mappings \[options\] \[global options\]

### Opties

\-b,--basefilter <groupbasefilter>

Optioneel.

BaseFilter-groepswaarde instellen.

\-cn,--classnames <group\_classnames>

Optioneel.

Overschrijf de standaardwaarden van de gebruikersklassenaam (bevat de tekenreeks 'group') met de waarden die u hier instelt. U kunt meerdere klassenamen opgeven, gescheiden door een komma.

\-d,--description <description>

Optioneel.

Groepsomschrijving.

\-e,--groupemail <groupemail>

Optioneel.

Groeps-e-mailwaarde.

\-m,--member <member>

Optioneel.

Stel de groepsleden in.

\-n,--groupname <groupname>

Optioneel.

Naam van de groep.

## tsm user-identity-store set-user-mappings \[options\]

Stelt identiteitenarchiefgebruikerstoewijzingen in en configureert LDAP-directory's die een willekeurig of aangepast schema implementeren.

### Overzicht

tsm user-identity-store set-user-mappings --certificate <certificate> \[options\] \[global options\]

### Opties

\-c,--certificate <certificate>

Optioneel.

Locatie van het certificaatbestand van gebruikers.

\-cn,--classnames <user\_classnames>

Optioneel.

Overschrijf de standaardwaarden van de gebruikersklassenaam ('user' en 'inetOrgPerson') met de waarden die u hier instelt. U kunt meerdere klassenamen opgeven, gescheiden door een komma.

\-dn,--displayname <displayname>

Optioneel.

Weergavenaam van de gebruiker.

\-e,--email <email>

Optioneel.

E-mailadres van gebruikers.

\-jp,--jpegphoto <jpegfile>

Optioneel.

Locatie van jpeg-afbeeldingen van gebruikers.

\-m,--memberof <groupname>

Optioneel.

Groep waarvan de gebruiker lid is.

\-t,--thumbnail <thumbnail>

Optioneel.

Miniatuurlocatie van gebruikers.

\-ub,--basefilter <userbasefilter>

Optioneel.

Basisfilter van gebruikers.

\-uu,--ldapusername <ldapusername>

Optioneel.

Gebruikersnaam.

## tsm user-identity-store verify-group-mappings \[options\]

Valideert de configuratie voor LDAP-groepstoewijzing.

**Opmerking:** deze opdracht gebruikt de referenties die zijn opgeslagen in `[wgserver.domain.username](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#wgserver-domain-username)` en `[wgserver.domain.password](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#wgserver-domain-password)`. Als deze sleutels niet zijn geconfigureerd, mislukt de opdracht, zelfs als Tableau Server verder succesvol met Active Directory is verbonden.

### Overzicht

tsm user-identity-store verify-group-mappings --verify <group\_name> \[global options\]

### Opties

\-v,--verify <group\_name>

Optioneel.

Naam van de groep waarnaar moet worden gezocht.

## tsm user-identity-store verify-user-mappings \[options\]

Valideert de configuratie voor LDAP-gebruikerstoewijzing.

**Opmerking:** deze opdracht gebruikt de referenties die zijn opgeslagen in `[wgserver.domain.username](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#wgserver-domain-username)` en `[wgserver.domain.password](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#wgserver-domain-password)`. Als deze sleutels niet zijn geconfigureerd, mislukt de opdracht, zelfs als Tableau Server verder succesvol met Active Directory is verbonden.

### Overzicht

tsm user-identity-store verify-user-mappings --verify <user\_name> \[global options\]

### Opties

\-v,--verify <user\_name>

Optioneel.

Naam van de gebruiker waarnaar moet worden gezocht.

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.