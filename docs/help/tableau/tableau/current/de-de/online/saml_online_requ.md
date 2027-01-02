---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f99578db0fdd2ca686ff7952b5afee5fa51a71a88a7614d76d9c4f90355f222
title: SAML-Anforderungen für Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/saml_online_requ.md
canonical_url: https://help.tableau.com/current/online/de-de/saml_online_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed9f04d72e0641b521b15f20442307db328fa77423be36274574f4c23babbe56
description: Review the SAML requirements for Tableau Cloud and TCM.
---
[Zum Hauptinhalt springen](#main-content)

# SAML-Anforderungen für Tableau Cloud

Bevor Sie mit der Konfiguration von SAML für Tableau Cloud oder Tableau Cloud Manager (TCM) beginnen, müssen Sie zunächst alle erforderlichen Anforderungen erfüllen.

- [Anforderungen des Identitätsanbieters (IdP) bezüglich der Tableau-Konfiguration](#idp-reqs)
- [Anforderungen und Hinweise zur SAML-Kompatibilität](#compatibility-notes)
- [Verwenden der einmaligen Anmeldung mittels SAML in Tableau-Clientanwendungen](#saml-sso-tableau-client)
- [Auswirkungen einer Änderung des Authentifizierungstyps auf Tableau Bridge](#bridge-consequences)
- [XML-Datenanforderungen](#xml-data-reqs)

**Hinweis:** Um die SAML-Authentifizierung für Tableau Cloud und TCM zu ermöglichen, ist eine separate Einrichtung und App-Integration erforderlich.

## Anforderungen des Identitätsanbieters (IdP) bezüglich der Tableau-Konfiguration

Zum Konfigurieren von Tableau Cloud oder TCM für SAML benötigen Sie Folgendes:

- **SSO mit MFA ist aktiviert.** Seit Februar 2022 ist MFA (Multi-Faktor-Authentifizierung) über Ihren SAML-SSO-IdP (Identitätsanbieter) in Tableau erforderlich.
    
    > [!WARNING]
    > 
    > **Wichtig:** Zusätzlich zu diesen Anforderungen wird empfohlen, ein dediziertes Site-Administratorkonto einzurichten, das immer für [TableauID mit MFA](https://help.tableau.com/current/online/de-de/to_security_mfa.htm) konfiguriert ist. Bei einem Problem mit SAML oder dem Identitätsanbieter stellt eine dedizierte TableauID mit MFA sicher, dass Sie immer Zugriff auf Ihre Site haben.
- Administratorzugriff auf Ihre Tableau Cloud\-Site oder -Mandanten. Sie benötigen Administratorzugriff auf die Tableau Cloud\-Site oder den -Mandanten, auf der Sie SAML aktivieren möchten.
- Liste der Benutzer, die per SSO auf Tableau Cloud bTzw. CM zugreifen werden. Sie sollten die Benutzernamen (im E-Mail-Adressenformat) der Benutzer sammeln, denen Sie den Zugriff auf Tableau per einmaliger Anmeldung (Single-Sign On, SSO) gestatten möchten.
- IdP-Konto, das SAML 2.0 unterstützt. Sie benötigen ein Konto bei einem externen Identitätsanbieter. Einige Beispiele sind PingFederate, SiteMinder und Open AM. Der IdP muss SAML 2.0 unterstützen. Sie benötigen Administratorzugriff auf dieses Konto.
- SHA256 wird als Signaturalgorithmus verwendet. Seit Mai 2020 blockiert Tableau Online IdP-Assertionen und Zertifikate, die mit dem SHA-1-Algorithmus signiert sind.
- IdP-Anbieter, der den Import und Export von XML-Metadaten unterstützt. Obwohl manuell erstellte Metadatendateien ggf. funktionieren können, kann Sie der technische Support von Tableau weder beim Generieren der Datei noch bei der Fehlersuche unterstützen.
- IdP, der ein maximales Tokenalter von 24 Tagen oder weniger (2073600 Sekunden) erzwingt. Wenn der IdP ein maximales Alter von Token zulässt, das eine längere Zeit als die maximale Alterseinstellung in Tableau (2073600 Sekunden) aufweist, erkennt Tableau das Token nicht als gültig an. In diesem Szenario werden Benutzern Fehlermeldungen (_Die Anmeldung war nicht erfolgreich. Versuchen Sie es erneut._) angezeigt, wenn Sie versuchen, sich bei Tableau Cloud oder TCM anzumelden.

## Anforderungen und Hinweise zur SAML-Kompatibilität

- Initiiert per Dienstanbieter oder Identitätsanbieter: Tableau unterstützt die SAML-Authentifizierung, die vom Identitätsanbieter (IdP) oder Dienstanbieter (SP) ausgeht.
- **Einmalige Abmeldung (Single Log Out, SLO):** Tableau unterstützt sowohl vom Dienstanbieter (SP) initiiertes als auch vom Identitätsanbieter (IdP) initiiertes SLO.
    
    **Hinweis:** Um die SLO-URL für Ihre Site oder Ihren Mandanten zu erhalten, laden Sie die Metadaten-XML-Datei herunter, die Ihre Tableau Cloud-Site generiert, und beziehen Sie sich darauf. Sie können diese Datei finden, zu _einem_ der Folgenden navigieren:
    
    - In Tableau Cloud: Einstellungen > Authentifizierung > Neue Konfiguration oder Konfiguration bearbeiten.
    - In TCM: Einstellungen > Authentifizierung.
- tabcmd und REST-API: Zum Verwenden von [tabcmd](https://help.tableau.com/current/online/de-de/tabcmd.htm) oder der [Tableau REST-API](https://help.tableau.com/current/api/rest_api/de-de/help.htm "Öffnet die Hilfe zur REST API in einer neuen Registerkarte.") müssen sich Benutzer mithilfe eines persönlichen Zugriffstokens (PAT) bei Tableau Cloud anmelden. Um die [Tableau Cloud Manager-REST-API](https://help.tableau.com/current/api/cloud-manager/de-de/reference/index.html "Öffnet die Hilfe zur TCM-REST-API in einer neuen Registerkarte") zu verwenden, müssen sich Benutzer mithilfe eines persönlichen Zugriffstokens (PAT) bei TCM anmelden.
- Verschlüsselte Assertionen: Tableau unterstützt entweder Klartext oder verschlüsselte Assertionen.
- **Tableau Bridge-Neukonfiguration erforderlich:** Tableau Bridge unterstützt die SAML-Authentifizierung. Für die Änderung einer Authentifizierung ist jedoch die Neukonfiguration des Bridge-Clients erforderlich. Weitere Informationen finden Sie unter [Auswirkungen einer Änderung des Authentifizierungstyps auf Tableau Bridge](#bridge-consequences).
- **Erforderlicher Signaturalgorithmus**: Für alle neuen SAML-Zertifikate erfordert Tableau Cloud oder TCM den SHA256-Signaturalgorithmus (oder höher).
- **RSA-Schlüssel- und ECDSA-Kurvenlängen** Das IdP-Zertifikat muss entweder eine RSA-Schlüsselstärke von 2048 oder eine ECDSA-Kurvenlänge von 256 aufweisen.
- **NameID-Attribut**: Tableau erfordert das NameID-Attribut in der SAML-Antwort.
- **Benutzerdefinierte Domänen:** Wenn Sie eine [Verwenden einer benutzerdefinierten Domäne mit Tableau Cloud](https://help.tableau.com/current/online/de-de/custom_domain.htm) für Ihre Tableau Cloud-Site konfigurieren, müssen Sie sowohl die Tableau Cloud-Entitäts-ID als auch die ACS-URL in den Anwendungseinstellungen Ihres IDP aktualisieren, damit sie die benutzerdefinierte Domäne widerspiegeln. Wenn Ihre benutzerdefinierte Domäne beispielsweise `analytics.example.com` lautet, aktualisieren Sie diese URLs, um diese Domäne anstelle der standardmäßigen Tableau Cloud-URLs zu verwenden.

## Verwenden der einmaligen Anmeldung mittels SAML in Tableau-Clientanwendungen

**Hinweis:** Gilt nur für Tableau Cloud.

Tableau Cloud Benutzer mit SAML-Anmeldeinformationen können sich auch über Tableau Desktop oder die Tableau Mobile-App bei ihrer Site anmelden. Für eine optimale Kompatibilität wird empfohlen, dass die Tableau-Clientanwendungsversion mit der von Tableau Cloud übereinstimmt.

Die Verbindung zu Tableau Cloud über Tableau Desktop oder Tableau Mobile wird über eine vom Dienstanbieter initiierte Verbindung hergestellt.

### Zurückleiten von authentifizierten Benutzern zu Tableau-Clients

Wenn sich ein Benutzer (unter Verwendung eines von SP initiierten Workflows) bei Tableau Cloud anmeldet, sendet Tableau Cloud eine SAML-Anfrage (`AuthnRequest`) an den Identitätsanbieter (Identity Provider, IdP), die den **RelayState**\-Wert der Tableau-Anwendung beinhaltet. Wenn sich der Benutzer bei Tableau Cloud von einem Tableau-Client aus (z. B. Tableau Desktop oder Tableau Mobile) angemeldet hat, ist es wichtig, dass der RelayState-Wert in der SAML-Antwort des IdPs zurück an Tableau gegeben wird, damit Benutzer an eine spezifische Tableau-Ressource geleitet werden.

Wenn der Benutzer den Anmeldevorgang Tableau Cloud direkt vom IdP aus initiiert (mithilfe eines vom IdP initiierten Workflows), kann der IdP einen **RelayState**\-Wert in die SAML-Antwort aufnehmen, um Benutzer zu einer bestimmten Tableau-Ressource weiterzuleiten. Der Wert für RelayState könnte beispielsweise auf `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]`festgelegt werden.

Wird in diesem Szenario der RelayState-Wert nicht korrekt zurückgegeben, wird der Benutzer zu seiner Tableau Cloud\-Startseite im Webbrowser umgeleitet, anstatt zur Anwendung, von der aus er sich angemeldet hat, zurückgeleitet zu werden.

Arbeiten Sie mit Ihrem IdP und dem internen IT-Team zusammen, um sicherzustellen, dass dieser Wert in die SAML-Antwort des IdP eingefügt wird.

### Auswirkungen einer Änderung des Authentifizierungstyps auf Tableau Bridge

Wenn Sie den Authentifizierungstyp der Site ändern, müssen Veröffentlicher, die Tableau Bridge für geplante Extraktaktualisierungen verwenden, die Verknüpfung ihres Clients aufheben, erneut verknüpfen und mithilfe der neuen Methode oder IdP-Konfiguration erneut authentifizieren.

Bei älteren Zeitplänen werden durch das Aufheben der Verknüpfung mit dem Bridge-Client alle Datenquellen entfernt – daher müssen Sie die Aktualisierungszeitpläne erneut einrichten. Bei Online-Zeitplänen müssen Sie nach dem erneuten Verknüpfen des Clients den Bridge-Client-Pool neu konfigurieren.

Die Änderung des Authentifizierungstyps wirkt sich weder auf Bridge-Live-Abfragen noch auf -Aktualisierungen aus, die direkt von der Tableau Cloud-Site aus ausgeführt werden (wie zum Beispiel bei zugrunde liegenden Daten in der Cloud).

Sie sollten Bridge-Benutzer hinsichtlich Änderungen an ihrer Site-Authentifizierung warnen, bevor Sie sie vornehmen. Andernfalls werden sie es feststellen, wenn vom Bridge-Client Authentifizierungsfehler angezeigt werden oder wenn der Client mit einem leeren Datenquellenbereich geöffnet wird.

## XML-Datenanforderungen

Sie konfigurieren SAML mithilfe von XML-Metadatendokumenten, die von Tableau Cloud oder TCM und dem IdP generiert werden. Während der Authentifizierung tauschen der IdP und Tableau die Authentifizierungsdaten in Form dieser XML-Dokumente untereinander aus. Falls die XML diese Anforderungen nicht erfüllt, kann es beim Konfigurieren von SAML oder während Benutzer versuchen, sich anzumelden, zu Fehlern kommen.

### HTTP POST und HTTP REDIRECT

Tableau Cloud oder TCM unterstützt HTTP-POST- und REDIRECT-Anfragen für die SAML-Kommunikation. In dem SAML-Metadaten-XML-Dokument, das vom Identitätsanbieter exportiert wird, kann das Attribut `Binding` auf Folgendes festgelegt sein:

- HTTP-POST
- HTTP-REDIRECT
- HTTP-POST-SimpleSign

### Dynamische Gruppenmitgliedschaft mithilfe von SAML-Assertionen

**Hinweis:** Gilt nur für Tableau Cloud.

Ab Juni 2024 (Tableau 2024.2) können Sie, wenn SAML konfiguriert und die Einstellung der Funktion aktiviert ist, die Gruppenmitgliedschaft dynamisch über benutzerdefinierte Claims steuern, die in der vom Identitätsanbieter (IdP) gesendeten SAML-XML-Antwort enthalten sind.

Wenn konfiguriert, sendet der IdP während der Benutzerauthentifizierung die SAML-Assertion, die zwei benutzerdefinierte Gruppenmitgliedschafts-Claims enthält: Gruppe (`https://tableau.com/groups`) und Gruppennamen (z. B. „Gruppe1“ und „Gruppe2“) für die Zuordnung des Benutzers zu diesen Gruppen. Tableau validiert die Assertion und ermöglicht dann den Zugriff auf die Gruppen und die Inhalte, deren Berechtigungen von diesen Gruppen abhängen.

Weitere Informationen finden Sie unter [Dynamische Gruppenmitgliedschaft mithilfe von Assertionen](https://help.tableau.com/current/online/de-de/to_add_users_groups.htm#assertions) .

**Beispiel für eine SAML-XML-Antwort**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="https://tableau.com/groups"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group1
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group2
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>

### Benutzerattribute in SAML-Assertionen

**Hinweis:** Gilt nur für Tableau Cloud.

Ab Oktober 2025 (Tableau 2025.3) können Sie, wenn konfiguriert und aktiviert, Benutzerattribut-Assertionen aus der SAML-XML-Antwort übergeben, die während der Anmeldung vom Identitätsanbieter (IdP) an Tableau Cloud gesendet wird. Diese Benutzerattribute können mit Benutzerattributfunktionen von Tableau (`USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) verwendet werden, um Inhalte dynamisch zu steuern und anzupassen. Tableau validiert die Assertion und ermöglicht dann den Zugriff auf den Inhalt.

Weitere Informationen finden Sie unter [Anpassen und Steuern des Datenzugriffs mithilfe von Benutzerattributen](https://help.tableau.com/current/online/de-de/saml_config_site.htm#user_attributes).

**Beispiel für eine SAML-XML-Antwort**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="Region"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South West
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>