---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39eb7deba500d8549c054c014a94022f0e0c331c0815cbe2911696e7821c9396
title: SMTP-instellingen configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8503ed5a016045567e074815560dc0be85074edd726506e0ccf9c93d1db99845
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SMTP-instellingen configureren

Tableau Server kan serverbeheerders e-mailberichten sturen over systeemfouten en servergebruikers e-mailberichten sturen over geabonneerde weergaven en datagestuurde meldingen. Eerst moet u echter de SMTP-server configureren die Tableau Server gebruikt om e-mail te verzenden. Na het configureren van SMTP voert u de stappen uit om die meldingen te configureren ([Server-gebeurtenismelding configureren](https://help.tableau.com/current/server-linux/nl-nl/email.htm)). Wanneer u vervolgens de server start of opnieuw opstart, wordt er een e-mailmelding geactiveerd, waarin wordt bevestigd dat u de meldingen correct hebt ingesteld.

Voor het configureren van SMTP moet u de Tableau Server-services opnieuw starten.

## Veilige SMTP

Als u TLS voor SMTP wilt inschakelen en configureren, moet u de TSM CLI gebruiken zoals in dit onderwerp wordt beschreven. Tableau Server ondersteunt alleen STARTTLS (opportunistische of expliciete TLS).

Als uw organisatie geen openbare certificaten gebruikt voor het verifiëren van TLS-verbindingen, kunt u een privécertificaat uploaden naar Tableau Server om vertrouwde verbindingen te verifiëren. Zie de opdracht [tsm security custom-cert add](https://help.tableau.com/current/server-linux/nl-nl/cli_security_tsm.htm#custom-cert-add) voor meer informatie.

U kunt TLS voor SMTP ook configureren voor alleen versleuteling door het certificaatvalidatieproces uit te schakelen. Zie het gedeelte _Referentie configuratiebestand_ op het onderstaande tabblad _De TSM CLI gebruiken_ voor meer informatie.

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850. Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op Meldingen op het tabblad Configuratie en klik op E-mailserver.
3. Voer de SMTP-configuratiegegevens voor uw organisatie in:
4. Klik op Lopende wijzigingen opslaan nadat u uw configuratiegegevens hebt ingevoerd.
5. Klik op Lopende wijzigingen boven aan de pagina:
    
    ![De werkbalk van Tableau Server Manager geeft aan dat er wijzigingen in behandeling zijn.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tsm-ui-pending-changes-btn.png)
6. Klik op Wijzigingen toepassen en opnieuw starten.
7. Voer de opdracht `tsm email test-smtp-connection` uit om de verbindingsconfiguratie te bekijken en te verifiëren. Zie [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/nl-nl/cli_email.htm#tsm).

Voor de initiële configuratie van SMTP raden we u aan de onderstaande configuratiebestandsjabloon te gebruiken om een JSON-bestand te maken. U kunt ook elke onderstaande configuratiesleutel instellen met de syntaxis die wordt beschreven in [tsm configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration_tsm.htm#TSMSet).

1. Kopieer de volgende JSON-sjabloon naar een bestand.
    
    **Belangrijk**: de onderstaande sjabloon bevat algemene opties voor de meeste implementaties. Nadat u de sjabloon naar een tekstbestand hebt gekopieerd, moet u de optiewaarden voor uw SMTP-serververeisten bewerken. Mogelijk moet u opties verwijderen of toevoegen. Zie het referentiegedeelte dat volgt voor meer informatie over alle ondersteunde SMTP-sleutelopties.
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_"
    	}
    }
2. Voer de opdracht `tsm settings import -f file.json` uit om het JSON-bestand met de juiste waarden door te geven aan Tableau Services Manager om Tableau Server voor SMTP te configureren. Tableau Services Manager valideert de entiteitswaarden.
3. Voer de opdracht `tsm pending-changes apply` uit om de wijzigingen toe te passen. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply).
4. Voer de opdracht `tsm email test-smtp-connection` uit om de verbindingsconfiguratie te bekijken en te verifiëren. Zie [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/nl-nl/cli_email.htm#tsm).

### Referentie configuratie SMTP CLI

In deze tabel staan alle opties vermeld die kunnen worden gebruikt om SMTP te configureren met TSM CLI.

<table style="width: 100%;" class="simple-table"><thead><tr><th>Optie</th><th>Beschrijving</th></tr></thead><tbody><tr><td><code>svcmonitor.notification.smtp.server</code></td><td>Adres van SMTP-server.<p>Voorbeeld:</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.send_account</code></td><td>Gebruikersnaam voor SMTP-account.</td></tr><tr><td><code>svcmonitor.notification.smtp.port</code></td><td>Poortnummer voor SMTP-server. De standaardwaarde is 25.</td></tr><tr><td><code>svcmonitor.notification.smtp.password</code></td><td>Wachtwoord voor SMTP-serveraccount.<p>Voorbeeld:</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_enabled</code></td><td>Geeft aan of de verbinding met de SMTP-server versleuteld is. De standaardwaarde is onwaar.</td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_required</code></td><td><p>Indien deze optie is ingeschakeld, weigert Tableau Server verbinding te maken met SMTP-servers zonder gebruik te maken van TLS. De optie <code>svcmonitor.notification.smtp.ssl_enabled</code> moet ook op 'waar' worden ingesteld.</p><p>De standaardwaarde is onwaar.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code></td><td><p>Indien deze optie is ingesteld op 'waar', controleert Tableau Server de identiteit van de SMTP-server zoals opgegeven door <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC2595</a>. Deze extra controles op basis van de inhoud van het servercertificaat zijn bedoeld om man-in-the-middle-aanvallen te voorkomen.</p><p>De standaardwaarde is onwaar.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code></td><td><p>Wanneer u TLS gebruikt, vertrouwt u certificaten van alle mailservers, waarbij u de geldigheid van de vertrouwensketen van het certificaat negeert. Als u deze sleutel instelt op 'waar', wordt TLS alleen gebruikt om het verkeer naar de SMTP-host te versleutelen.</p><p>De standaardwaarde is onwaar.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code></td><td><p>De standaard en ondersteunde coderingssuites worden bepaald door de versie van JDK die met Tableau Server is geïnstalleerd. Zie het onderstaande gedeelte, <a href="#TLS_ciphers" class="xref">TLS-coderingsmethoden</a>, voor een lijst met ondersteunde en standaard coderingsmethoden.</p><p>Als u de coderingssuites die door Tableau Server worden gebruikt voor SMTP TLS-verbindingen wilt bijwerken, voert u voor deze waarde een door witruimte gescheiden lijst met coderingssuites in. Bijvoorbeeld <code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_versions
						</code></td><td><p>De standaard TLS-versies die zijn ingeschakeld in deze versie van Tableau Server zijn TLSv1, TLSv1.1, TLSv1.2 en TLSv1.3.</p><p>Ondersteuning voor TLS-versies wordt bepaald door de versie van JDK die met Tableau Server is geïnstalleerd.</p><p>Ondersteunde versies van TLS zijn: <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code>.</p><p>Als u de versies die door Tableau Server worden gebruikt voor SMTP TLS-verbindingen wilt bijwerken, voert u voor deze waarde een door witruimte gescheiden lijst met versies in. Bijvoorbeeld <code>"TLSv1.2 TLSv1.3"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.from_address</code></td><td>E-mailadres waarvandaan een melding wordt verzonden als er een systeemfout is. Het e-mailadres moet een geldige syntaxis hebben (bijvoorbeeld ITalerts@bigco.com of noreply@mycompany), maar het hoeft geen actueel e-mailaccount in Tableau Server te zijn. (Bij sommige SMTP-servers is misschien wel een actueel e-mailaccount nodig.)<p class="note"><strong>Opmerking</strong>: u kunt het e-mailadres dat voor heel Tableau Server geldt per site overschrijven. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/sites.htm" class="xref">Wat is een site?</a> voor meer informatie.</p><p>Voorbeeld:</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.target_addresses</code></td><td>E-mailadres voor het ontvangen van meldingen. Als e-mailmeldingen zijn ingeschakeld, moet u ten minste één adres opgeven. Scheid meerdere adressen met komma's.<p>Voorbeeld:</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.canonical_url</code></td><td>URL van de Tableau-server. Voer <code>http://</code> of <code> https://</code> in, gevolgd door de naam of het IP-adres van de Tableau-server. Gebruikt in de voettekst van de abonnements-e-mail.<p>Voorbeeld:</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td></tr></tbody></table>

### TLS-coderingsmethoden

Hieronder volgt een lijst met TLS-coderingsmethoden die worden ondersteund door de JDK die bij Tableau Server wordt geleverd. In deze versie van Tableau Server zijn al deze coderingsmethoden standaard ingeschakeld. U kunt een aangepaste lijst met coderingsmethoden voor uw SMTP-configuratie opgeven door een door witruimte gescheiden lijst in te voeren met de optie: `svcmonitor.notification.smtp.ssl_ciphers`, zoals wordt beschreven in de bovenstaande tabel.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>TLS_RSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_RSA_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p></td><td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td></tr><tr><td><p>TLS_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_256_CBC_SHA</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td><td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td></tr><tr><td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td><td><p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td>TLS_RSA_WITH_AES_128_CBC_SHA</td><td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td></tr><tr><td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td><td>TLS_AES_256_GCM_SHA384</td></tr><tr><td>TLS_AES_128_GCM_SHA256</td><td>&nbsp;</td></tr></tbody></table>

## Andere artikelen in deze sectie