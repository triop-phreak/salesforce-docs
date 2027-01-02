---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7f85569b5664f004c0e2ce90033c669df2c2056170593050e1da2864c2a3248
title: tsm user-identity-store
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cli_user-identity_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cli_user-identity_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92bd7e1bd982196add4da97d16d8373af87c4ec9a9fee3242cb4a31cb4f9bb28
description: Reference for tsm user-identity-store commands to modify identity store settings after install.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm user-identity-store

Du kan använda `tsm user-identity-store`\-kommandona för att ändra identitetsregistrets inställningar för Tableau Server efter den initiala konfigurationen.

Den initiala konfigurationen av identitetsregistret ingår i installationsprocessen. Läs mer i [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm).

En introduktion till olika identitetsregisterbegrepp finns i [Identitetsregister](https://help.tableau.com/current/server-linux/sv-se/plan_identity_store.htm).

En LDAP/Active Directory-konfigurationsreferenstabell finns i [Konfigurationsreferens för externt identitetsregister](https://help.tableau.com/current/server-linux/sv-se/ldap_config.htm).

- [get-group-mappings](#TSMGroupMap)
- [get-user-mappings](#TSMUserMap)
- [lista](#TSMUIList)
- [set-connection](#TSMSetConnection)
- [set-group-mappings](#TSMSetGroupMap)
- [set-user-mappings](#TSMSetUserMap)
- [verify-group-mappings](#TSMverify-group-mappings)
- [verify-user-mappings](#TSMIDverify-user-mappings__[options])

## tsm user-identity-store get-group-mappings \[alternativ\]

Visar gruppmappningar för identitetsregistret.

### Synopsis

tsm user-identity-store get-group-mappings \[global options\]

## tsm user-identity-store get-user-mappings \[alternativ\]

Visar användarmappningar för identitetsregistret.

### Synopsis

tsm user-identity-store get-user-mappings \[global options\]

## tsm user-identity-store list \[alternativ\]

Listar användaridentitetskonfigurationen.

### Synopsis

tsm user-identity-store list \[options\] \[global options\]

### Alternativ

\-v, --verbose

Valfritt.

Listar alla konfigurationsparametrar.

## tsm user-identity-store set-connection \[alternativ\]

Anger anslutningsparametrar för identitetsregistret.

### Synopsis

tsm user-identity-store set-connection --kerbkeytab <kerbkeytab> \[options\] \[global options\]

### Alternativ

\-b,--bind <användarnamn och lösenord | Kerberos>

Valfritt.

Ange LDAP-bindningstyp.

\-d,--domain <domän>

Valfritt.

Domännamn.

\-hn,--hostname <värdnamn>

Valfritt.

Värdnamnet på LDAP-servern. Du kan ange ett värdnamn eller en IP-adress för det här värdet. Den värd du anger här används för användar-/gruppfrågor i den primära domänen. I de fall användar-/gruppfrågorna finns i andra domäner skickar Tableau Server en fråga till DNS för att identifiera rätt domänkontrollant.

\-kc,--kerbconfig <kerbkonfiguration>

Valfritt.

Sökväg för Kerberos-konfigurationsfil.

\-kp,--kerbprincipal <kerbhuvudnamn>

Valfritt.

Kerberos-huvudnamn.

\-kt,--kerbkeytab <kerbkeytab>

Obligatoriskt.

Sökväg för Kerberos-keytabfil.

\-l,--port <port>

Valfritt.

Ange LDAP-portvärde.

\-lp,--ldappassword <ldap-lösenord>

Valfritt.

LDAP-lösenord.

\-lu,--ldapusername <ldap-användarnamn>

Valfritt.

Ange LDAP-användarnamnsvärde.

\-n,--nickname <smeknamn>

Valfritt.

NetBIOS-namn (smeknamn).

## tsm user-identity-store set-group-mappings \[alternativ\]

Anger gruppmappningar för identitetsregistret och konfigurerar LDAP-katalogerna som implementerar ett godtyckligt eller anpassat schema.

### Synopsis

tsm user-identity-store set-group-mappings \[options\] \[global options\]

### Alternativ

\-b,--basefilter <gruppbasfilter>

Valfritt.

Ange gruppens BaseFilter-värde.

\-cn,--classnames <gruppklassnamn>

Valfritt.

Åsidosätt standardvärden för användarklassnamn (som innehåller ”group”-sträng) med de värden du anger här. Du kan ange flera klassnamn som skiljs åt med komman.

\-d,--description <beskrivning>

Valfritt.

Gruppbeskrivning.

\-e,--groupemail <gruppepostadress>

Valfritt.

Gruppens e-postvärde.

\-m,--member <medlem>

Valfritt.

Ange gruppmedlemmar.

\-n,--groupname <gruppnamn>

Valfritt.

Gruppens namn.

## tsm user-identity-store set-user-mappings \[alternativ\]

Anger användarmappningar för identitetsregistret och konfigurerar LDAP-katalogerna som implementerar ett godtyckligt eller anpassat schema.

### Synopsis

tsm user-identity-store set-user-mappings --certificate <certificate> \[options\] \[global options\]

### Alternativ

\-c,--certificate <certifikat>

Valfritt.

Plats för användarens certifikatfil.

\-cn,--classnames <användarklassnamn>

Valfritt.

Åsidosätt standardvärden för användarklassnamn (”user” och ”inetOrgPerson”) med de värden du anger här. Du kan ange flera klassnamn som skiljs åt med komman.

\-dn,--displayname <visningsnamn>

Valfritt.

Användarens visningsnamn.

\-e,--email <e-postadress>

Valfritt.

Användarens e-postadress.

\-jp,--jpegphoto <jpeg-fil>

Valfritt.

Plats för användarens jpeg-bild.

\-m,--memberof <gruppnamn>

Valfritt.

Grupp som användaren är medlem i.

\-t,--thumbnail <miniatyrbild>

Valfritt.

Plats för användarens miniatyrbild.

\-ub,--basefilter <användarbasfilter>

Valfritt.

Användarens BaseFilter.

\-uu,--ldapusername <ldap-användarnamn>

Valfritt.

Användarnamn.

## tsm user-identity-store verify-group-mappings \[alternativ\]

Validerar konfigurationen för LDAP-gruppmappning.

**Obs!** Det här kommandot använder de inloggningsuppgifter som lagras i `[wgserver.domain.username](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#wgserver-domain-username)` och `[wgserver.domain.password](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#wgserver-domain-password)`. Om de här nycklarna inte är konfigurerade kommer kommandot att misslyckas, även om Tableau Server ansluts till Active Directory.

### Synopsis

tsm user-identity-store verify-group-mappings --verify <group\_name> \[global options\]

### Alternativ

\-v,--verify <gruppnamn>

Valfritt.

Namnet på gruppen att söka efter.

## tsm user-identity-store verify-user-mappings \[alternativ\]

Validerar konfigurationen för LDAP-användarmappning.

**Obs!** Det här kommandot använder de inloggningsuppgifter som lagras i `[wgserver.domain.username](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#wgserver-domain-username)` och `[wgserver.domain.password](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#wgserver-domain-password)`. Om de här nycklarna inte är konfigurerade kommer kommandot att misslyckas, även om Tableau Server ansluts till Active Directory.

### Synopsis

tsm user-identity-store verify-user-mappings --verify <user\_name> \[global options\]

### Alternativ

\-v,--verify <användarnamn>

Valfritt.

Namnet på användaren att söka efter.

## Globala alternativ

\-h, --help

Valfritt.

Visa hjälp för kommandot.

\-p, --password <lösenord>

Krävs tillsammans med `-u` eller `--username` om ingen session är aktiv.

Ange lösenordet för användaren som anges i `-u` eller `--username`.

Ange lösenordet inom citattecken om det innehåller mellanslag eller specialtecken.

`--password 'my password'`

\-s, --server https://<värdnamn>:8850

Valfritt.

Använd den angivna adressen för Tableau Services Manager. Webbadressen måste börja med `https`, inkludera port 8850 och använda servernamnet inte IP-adressen. Till exempel `https://<tsm_hostname>:8850`. Om ingen server finns angiven antas `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Valfritt.

Använd den här flaggan för att lita på det självsignerade certifikatet på TSM-styrenheten. Mer information om certifikatförtroende och CLI-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/current/server-linux/sv-se/tsm_overview.htm#Connecti).

\-u, --username <användare>

Krävs tillsammans med `-p` eller `--password` om ingen session är aktiv.

Ange ett användarkonto. Om du inte inkluderar det här alternativet körs kommandot med de autentiseringsuppgifter du loggat in med.