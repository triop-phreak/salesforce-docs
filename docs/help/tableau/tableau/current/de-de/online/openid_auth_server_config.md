---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5968ae121805d62e76b35c404be009c55051825232a2fd4b7ebf5125fcbdbfd
title: Konfigurieren von Tableau Cloud oder TCM für OpenID Connect
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/openid_auth_server_config.md
canonical_url: https://help.tableau.com/current/online/de-de/openid_auth_server_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73ac19a4d22a7d1f1c234067d5869d102ccddd48b0d23d6be30d2b707588f4af
description: Configure Tableau Cloud or TCM to use OpenID Connect for single sign-on.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Tableau Cloud oder TCM für OpenID Connect

In diesem Thema wird beschrieben, wie Tableau Cloud oder Tableau Cloud Manager (TCM) für die Verwendung von OpenID Connect (OICD) für SSO (Single Sign-on) konfiguriert wird.Dies ist ein Schritt in einem mehrere Schritte umfassenden Prozess.Die folgenden Themen enthalten Informationen zur Konfiguration und Verwendung von OIDC mit Tableau Cloud oder TCM.

1. [OpenID Connect](https://help.tableau.com/current/online/de-de/openid_auth.htm) – Übersicht
2. [Konfigurieren des Identitätsanbieters für OpenID Connect](https://help.tableau.com/current/online/de-de/openid_auth_idp_config.htm)
3. Konfigurieren von Tableau Cloud oder TCM für OpenID Connect (an dieser Stelle befinden Sie sich gerade)

**Hinweise:**

- Bevor Sie die hier beschriebenen Schritte ausführen, müssen Sie den OpenID-Anbieter wie in [Konfigurieren des Identitätsanbieters für OpenID Connect](https://help.tableau.com/current/online/de-de/openid_auth_idp_config.htm) beschrieben konfigurieren.Um OIDC-Authentifizierung für Tableau Cloud und TCM zu aktivieren, ist eine separate Einrichtung und App-Integration erforderlich.
- Alternativ dazu können Sie OIDC-Authentifizierung für Tableau Cloud auch mithilfe der [OpenID Connect-Methoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_openid_connect.htm) aus der Tableau-REST API konfigurieren. **Hinweis:** Gilt nur für Tableau Cloud.
- Für Tableau Cloud wird OIDC-SSO (Single Sign-On) von der REST API und von tabcmd nicht unterstützt.Zum Verwenden von [tabcmd](https://help.tableau.com/current/online/de-de/tabcmd.htm) oder der [Tableau-REST API](https://help.tableau.com/current/api/rest_api/de-de/help.htm "Öffnet die Hilfe zur REST API in einer neuen Registerkarte.") müssen sich Benutzer mithilfe eines persönlichen Zugriffstokens (Personal Access Token, PAT) bei Tableau Cloud anmelden.
- Für TCM wird OIDC-SSO von der Tableau Cloud Manager-REST API nicht unterstützt.Zum Verwenden der [TCM-REST API](https://help.tableau.com/current/api/cloud-manager/de-de/index.html "Öffnet die Hilfe zur REST API in einer neuen Registerkarte") müssen sich Benutzer mit einem PAT bei TCM anmelden.

## Anforderungen

### Parameter

- **Client-ID:** Dieser Wert wird vom IdP ausgestellt und gibt eine Kennung für die registrierte Tableau Cloud oder TCM an.Dadurch kann der IdP erkennen, woher die Authentifizierungsanforderung kommt.
- **Client-Geheimnis:** Das ist ein Token, das von Tableau Cloud oder TCM verwendet wird, um die Authentizität der Antwort vom Identitätsanbieter (IdP) zu verifizieren.Dieser Wert sollte sicher aufbewahrt werden.
- **Konfigurations-URL:** Dieser Wert gibt die URL an, an die der IdP den Benutzer weiterleitet, nachdem dieser Benutzer authentifiziert wurde.Die URL muss den Host und das Protokoll enthalten (z. B. `https://admin.okta.com/oauth2/default/.well-known/openid-configuration`), während der Endpunkt der URL von Tableau bereitgestellt wird.Diese URL gibt den Speicherort des Discovery-Dokuments (Dokument zur Auffindung der Anbieterkonfiguration) an, das die OpenID-Anbieter-Metadaten enthält.
    
    **Hinweis:** Wenn Ihr IdP keine Konfigurations-URL bereitstellt, verwenden Sie eine URL, die mit `.well-known/openid-configuration` endet.Für Tableau Cloud sollten Sie die [OpenID Connect-Authentifizierungsmethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_openid_connect.htm) in der Tableau-REST API verwenden, um OIDC zu konfigurieren.

#### Optionale Parameter

**Hinweis:** Gilt nur für Tableau Cloud.

Die folgenden optionalen Parameter können mithilfe der [OpenID Connect-Authentifizierungsmethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_openid_connect.htm) aus der Tableau-REST API konfiguriert werden.

- **Eingabeaufforderung:** Fordert den Benutzer zur erneuten Authentifizierung und Einwilligung auf.In der Standardeinstellung ist die Benutzereinwilligung aktiviert.
- **Benutzerdefinierter Bereich:** Benutzerbezogener Wert des benutzerdefinierten Bereichs zum Abfragen des IdP.
- **Client-Authentifizierung:** Token-Endpunkt-Authentifizierungsmethode.Der Standardwert lautet `'client_secret_basic'`.Der Wert `'client_secret_post'` wird unterstützt.
- **Obligatorische ACR-Werte:** Liste der obligatorischen Werte der ACR-Klasse (Authentication Context Reference, Authentifizierungskontextreferenz), die für die Authentifizierung verwendet werden.
- **Fakultative ACR-Werte:** Liste der freiwilligen Werte der ACR-Klasse (Authentication Context Reference, Authentifizierungskontextreferenz), die für die Authentifizierung verwendet werden.

### Ansprüche

Für eine erfolgreiche Anmeldung in Tableau Cloud oder TCM muss der jeweilige Benutzer in OIDC-IdP (OpenID Connect) bereitgestellt und dann einem Benutzerkonto in Tableau Cloud oder TCM zugeordnet werden.OpenID verwendet eine Methode, die auf Ansprüchen basiert, um Benutzerkontoattribute mit anderen Anwendungen zu teilen.Tableau Cloud oder TCM ist auf den IdP-Anspruch angewiesen, um Benutzerkonten vom IdP zu Konten, die in Tableau Cloud oder TCM gehostet werden, zuordnen zu können.Ansprüche beinhalten Benutzerkontenattribute, wie beispielsweise die E-Mail-Adresse, der jeweilige Name usw. Informationen darüber, wie das Zuordnen von IdP-Ansprüchen zu Benutzerkonten in Tableau Cloud oder TCM erfolgt, finden Sie unter [Authentifizierungsübersicht](https://help.tableau.com/current/online/de-de/openid_auth.htm#overview).

**Hinweis:** Bei Ansprüchen ist auf die korrekte Groß-/Kleinschreibung zu achten.

- **Benutzername:** In der Standardeinstellung geht Tableau davon aus, dass der IdP den Anspruch „Benutzername“ weitergibt.Je nach Ihrem IdP müssen Sie Tableau Cloud möglicherweise für die Verwendung eines anderen IdP-Anspruchs konfigurieren.**Hinweis:** Der Benutzername in Tableau ist unveränderlich und kann zu keinem Zeitpunkt aktualisiert werden.
- **Name (Anspruch):** Sie können einen Namen oder einen Vor- und Nachnamen angeben, um den Anzeigenamen (DisplayName) für den Benutzer abzurufen.
- **E-Mail-Anspruch:** Optional können Sie seit Juli 2025 eine E-Mail-Adresse angeben, die sich vom Benutzernamen unterscheidet.Der Anspruch einer E-Mail-Adresse wird nur für Benachrichtigungszwecke und nicht für die Anmeldung verwendet.

## Aktivieren von OIDC für Single Sign-On

### Schritt 1: Konfigurieren von OpenID Connect

**Für Tableau Cloud**

1. Melden Sie sich bei Tableau Cloud als Site-Administrator an und wählen Sie Einstellungen > Authentifizierung aus.
2. Klicken Sie auf der Registerkarte "Authentifizierung" auf die Schaltfläche Neue Konfiguration, wählen Sie OpenID Connect (OIDC), und geben Sie einen Namen für die Konfiguration ein.
3. Folgen Sie den Schritten zum Konfigurieren von Tableau Cloud für OIDC-Authentifizierung, wie folgt beschrieben:
    
    1. Geben Sie in Schritt 1 die erforderlichen Informationen von Ihrem IdP ein (einschließlich Client-ID, Client-Geheimnis und Konfigurations-URL).
    2. Kopieren Sie in Schritt 2 die Tableau Cloud-Umleitungs-URL, die Sie im Portal Ihres IdP einfügen werden, um Benutzer nach der Authentifizierung umzuleiten.
    3. Geben Sie in Schritt 3 die Ansprüche ein, um eine korrekte Zuordnung von Benutzername und Anzeigename des Benutzers sicherzustellen.
    4. Aktivieren Sie in Schritt 4 optional SLO (Single Logout, einmaliges Abmelden), wenn Ihr IdP dies unterstützt.
    5. Wählen Sie in Schritt 5 optional aus, wie sich Benutzer beim Zugriff auf die eingebettete Ansicht authentifizieren: In einem separaten Pop-up-Fenster oder mithilfe eines Inline-iFrames.
        
        **Hinweis:** Sie können den Authentifizierungstyp für eingebettete Ansichten auf der Seite „Authentifizierung“ (unterhalb der OIDC-Konfigurationsschritte) unter dem Abschnitt Standardauthentifizierungstyp für eingebettete Ansichten auswählen.
4. Wenn Sie fertig sind, klicken Sie auf die Schaltfläche Änderungen speichern.

**Hinweis:** Beim Bearbeiten der OIDC-Konfiguration wird das Client-Geheimnis ausgeblendet und muss erneut eingegeben werden, bevor Änderungen gespeichert werden können.

**Für TCM**

1. Melden Sie sich bei TCM als Cloud-Administrator an, und wählen Sie Einstellungen > Authentifizierung aus.
2. Aktivieren Sie auf der Registerkarte „Authentifizierung“ das Kontrollkästchen Zusätzliche Authentifizierung verwenden.
3. Wählen Sie im Dropdown-Menü den Eintrag OpenID Connect (OIDC) aus, und klicken Sie auf den Dropdown-Pfeil Konfiguration (erforderlich).
4. Folgen Sie den Schritten zum Konfigurieren von TCM für OIDC-Authentifizierung auf die folgende Weise:
    
    1. Geben Sie in Schritt 1 die erforderlichen Informationen von Ihrem IdP ein (einschließlich Client-ID, Client-Geheimnis und Konfigurations-URL).
    2. Kopieren Sie in Schritt 2 die TCM-Umleitungs-URL, die Sie im Portal Ihres IdP einfügen werden, damit Benutzer nach der Authentifizierung umgeleitet werden.
    3. Geben Sie in Schritt 3 die Ansprüche ein, um eine korrekte Zuordnung von Benutzername und Anzeigename des Benutzers sicherzustellen.
    4. Aktivieren Sie in Schritt 4 optional SLO (Single Logout, einmaliges Abmelden), wenn Ihr IdP dies unterstützt.
5. Wenn Sie fertig sind, klicken Sie auf die Schaltfläche Änderungen speichern.

**Hinweis:** Beim Bearbeiten der OIDC-Konfiguration wird das Client-Geheimnis ausgeblendet und muss erneut eingegeben werden, bevor Änderungen gespeichert werden können.

### Schritt 2: Testen der Konfiguration

Wir empfehlen Ihnen dringend, die Konfiguration zu testen, um zu vermeiden, dass jemand versehentlich ausgesperrt wird.Durch Testen der Konfiguration können Sie sicherstellen, dass Sie OIDC korrekt konfiguriert haben, bevor Sie den Authentifizierungstyp Ihrer Benutzer in OIDC ändern.Um die Konfiguration erfolgreich zu testen, stellen Sie sicher, dass es mindestens einen Benutzer gibt, der bereits im IdP bereitgestellt ist und in Tableau Cloud oder TCM mit konfiguriertem OIDC-Authentifizierungstyp hinzugefügt wurde. Diesen Benutzer verwenden Sie dann zum Anmelden.

**Hinweis:** Wenn Sie nicht genau wissen, wie die Ansprüche lauten, schließen Sie die Konfiguration ab und testen Sie die Konfiguration.Beim Testen der Konfiguration wird ein neues Fenster mit Details der Anspruchszuordnungen geöffnet, einschließlich den Ansprüchen „Benutzername“ und „Anzeigename“.Einige IdPs ordnen möglicherweise die E-Mail-Adresse dem Tableau-Benutzernamen zu.

**Für Tableau Cloud**

1. Klicken Sie auf der Registerkarte „Authentifizierung“, während „OpenID Connect (OIDC)“ ausgewählt ist, unter Schritt 6, auf die Schaltfläche Konfiguration testen.Ein neues Fenster mit Details zu der Konfiguration wird angezeigt.
2. Wenn Sie fertig sind, schließen Sie die OIDC-Einrichtung ab, indem Sie Ihrer Site Benutzer hinzufügen, wie im folgenden Schritt beschrieben.

**Für TCM**

1. Klicken Sie auf der Registerkarte „Authentifizierung“, während „OpenID Connect (OIDC)“ ausgewählt ist, unter Schritt 6, auf die Schaltfläche Konfiguration testen.Ein neues Fenster mit Details zu der Konfiguration wird angezeigt.
2. Wenn Sie fertig sind, schließen Sie die OIDC-Einrichtung ab, indem Sie Ihrem Mandanten Benutzer hinzufügen, wie im folgenden Schritt beschrieben.

### Schritt 3: Hinzufügen von Benutzern zu der OpenID Connect-fähigen Tableau-Site oder TCM

Die in diesem Abschnitt beschriebenen Schritte werden in Tableau Cloud oder TCM auf der Seite Benutzer durchgeführt.

1. Nachdem Sie die oben genannten Schritte ausgeführt haben, kehren Sie zu Ihrer Tableau Cloud-Site oder TCM zurück.
2. Wählen Sie im linken Bereich die Seite Benutzer aus.
3. Folgen Sie den Vorgehensweisen, die in einem der folgenden Themen beschrieben werden:
    
    - Für Tableau Cloud siehe [Hinzufügen von Benutzern zu einer Site](https://help.tableau.com/current/online/de-de/sites_addusers.htm).
    - Für TCM: [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm)

### Problembehebung

Die folgenden Themen enthalten Informationen zur Behebung von Problemen mit OpenID Connect (OIDC) in Tableau Cloud oder TCM.

Das OIDC-Protokoll wird von vielen Identitätsanbietern unterstützt.Bei dem OIDC-Protokoll handelt es sich um einen offenen und flexiblen Standard. Nicht alle Implementierungen des Standards sind identisch.Die meisten Probleme, auf die Administratoren beim Konfigurieren von Tableau Cloud oder TCM für OIDC treffen, resultieren daraus, dass verschiedene Identitätsanbieter OIDC unterschiedlich implementieren.Wenn beim Einrichten von OIDC mit Tableau Probleme auftreten, wird empfohlen, sie gemeinsam mit Ihrem IdP zu lösen.

#### Anmelden über die Befehlszeile

**Für Tableau Cloud**

Auch wenn Tableau Cloud für die Verwendung von OIDC konfiguriert wurde, wird OIDC-Authentifizierung nicht verwendet, wenn Sie sich bei Tableau Cloud über [tabcmd](https://help.tableau.com/current/online/de-de/tabcmd.htm), die [Tableau-REST API](https://help.tableau.com/current/api/rest_api/de-de/help.htm) oder das [Befehlszeilenprogramm für Tableau-Datenextrakte](https://help.tableau.com/current/pro/online/de-de/help.htm) (im Lieferumfang von Tableau Desktop enthalten) anmelden.

**Für TCM**

Auch wenn TCM für die Verwendung von OIDC konfiguriert ist, wird beim Anmelden in der [Tableau Cloud Manager-REST API](https://help.tableau.com/current/api/cloud-manager/de-de/index.html "Öffnet die Hilfe zur TCM-REST-API in einer neuen Registerkarte") keine OIDC-Authentifizierung verwendet.

#### Fehler beim Anmelden

In einigen Fällen kann das Anmelden bei Tableau Cloud oder TCM mit der folgenden Meldung fehlschlagen:

_Anmeldefehler: IdP-Authentifizierung für Benutzer <Benutzername\_vom\_IdP> fehlgeschlagen.Der Benutzer konnte in Tableau Cloud nicht gefunden werden._

Dieser Fehler weist in der Regel darauf hin, dass ein Benutzername in Tableau und der vom IdP bereitgestellte Benutzername nicht übereinstimmen.Um dieses Problem zu beheben, stellen Sie sicher, dass die Benutzernamenwerte übereinstimmen.Beispiel: Wenn der Benutzername von Jana Schmidt beim Identitätsanbieter als „jschmidt@beispiel.de“ gespeichert ist, muss er in Tableau Cloud oder TCM ebenfalls als „jschmidt@beispiel.de“ gespeichert sein.

## Anpassen und Steuern des Datenzugriffs mithilfe von Benutzerattributen

Bei Benutzerattributen handelt es sich um von Ihrer Organisation definierte Benutzermetadaten. Benutzerattribute können verwendet werden, um den Zugriff in einem typischen attributbasierten Zugriffssteuerungsmodell (Attribute-Based Access Control, ABAC) zu bestimmen. Benutzerattribute können jegliche Aspekte des Benutzerprofils umfassen, einschließlich Aufgabenbereiche, Abteilungszugehörigkeit, Managementebene usw. Sie können aber auch auf Kontextinformationen zur aktuellen Sitzung basieren, wie z. B. von wo aus sich der Benutzer angemeldet oder welche Sprache er eingestellt hat.

Indem Sie Benutzerattribute in Ihren Workflow einbeziehen, können Sie mithilfe des Datenzugriffs und der Personalisierung die Benutzererfahrung steuern und anpassen.

- **Datenzugriff**: Benutzerattribute können verwendet werden, um Datensicherheitsrichtlinien durchzusetzen. Dadurch wird sichergestellt, dass Benutzer nur die Daten sehen können, zu deren Anzeige sie berechtigt sind.
- **Personalisierung**: Durch die Übergabe von Benutzerattributen (wie Standort und Rolle) können Ihre Inhalte so angepasst werden, dass nur die Informationen angezeigt werden, die für den jeweiligen Benutzer, der auf den Inhalt zugreift, relevant sind – so kann jeder Benutzer die Informationen leichter finden, die er benötigt.

**Zusammenfassung der Schritte zum Übergeben von Benutzerattributen**

Der Prozess zur Aktivierung von Benutzerattributen in einem Workflow sieht zusammengefasst so aus:

1. Aktivieren Sie die Benutzerattributeinstellung.
2. Einbeziehen von Benutzerattributen in die Assertion
3. Stellen Sie sicher, dass der Inhaltsautor Benutzerattributfunktionen und entsprechende Filter verwendet
4. Überprüfen Sie den Inhalt

### Schritt 1: Aktivieren Sie die Benutzerattributeinstellung

Aus Sicherheitsgründen werden Benutzerattribute in einem Authentifizierungsworkflow nur validiert, wenn die Benutzerattributeinstellung von einem Site-Administrator aktiviert wurde.

1. Melden Sie sich bei Tableau Cloud an, und klicken Sie auf Einstellungen > Authentifizierung.
2. Aktivieren Sie unter der Überschrift „Benutzerzugriff in Authentifizierungsworkflows steuern“ das Kontrollkästchen Erfassung von Benutzerattributen in Authentifizierungsworkflows aktivieren.

Weitere Informationen über Site-Einstellungen finden Sie in der [Benutzerzugriff in Authentifizierungsworkflows steuern](https://help.tableau.com/current/online/de-de/sites_add.htm#user-attributes).

### Schritt 2: Einbeziehen von Benutzerattributen in die Assertion

Stellen Sie sicher, dass die Assertion die Benutzerattribute enthält.

**Hinweis:** Attribute in der SAML-Antwort unterliegen der Längenbeschränkung von maximal 4.096 Zeichen, mit Ausnahme von `scope`\- oder `scp`\-Attributen. Wenn die Attribute in der Antwort – einschließlich der Benutzerattribute – dieses Limit überschreiten, entfernt Tableau die Attribute und übergibt stattdessen das Attribut `ExtraAttributesRemoved`. Der Inhaltsautor kann dann eine Berechnung mit dem Attribut `ExtraAttributesRemoved` erstellen, um zu bestimmen, wie der Inhalt den Benutzern angezeigt werden soll, wenn das Attribut erkannt wurde.

**Beispiel**

Angenommen, Ihr Mitarbeiter Fred Suzuki ist Manager der Region Süd. Sie möchten sicherstellen, dass Fred bei der Überprüfung von Berichten nur Daten für die Region Süd sehen kann. In solch einem Szenario können Sie das Benutzerattribut „Region“ in die SAML-Antwort einfügen, wie im folgenden Beispiel gezeigt.

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### Schritt 3: Sicherstellen, dass der Inhaltsautor Attributfunktionen mit einfügt

Stellen Sie sicher, dass der Inhaltsautor die Benutzerattributfunktionen und zugehörige Filter mit einfügt, um zu steuern, welche Daten in seinen Inhalten angezeigt werden können. Um sicherzustellen, dass die Benutzerattribut-Assertionen an Tableau übergeben werden, muss der Inhalt eine der folgenden Benutzerattributfunktionen enthalten:

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

Welche Funktion der Inhaltsautor verwendet, hängt davon ab, ob die Benutzerattribute einen einzelnen Wert oder mehrere Werte zurückgeben sollen. Weitere Informationen zu diesen Funktionen und Beispiele dazu finden Sie unter [Benutzerfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm#user_attributes) in der Tableau-Hilfe.

**Hinweise:**

- Eine Vorschau von Inhalten mit diesen Funktionen ist nicht verfügbar, wenn sie in Tableau Desktop oder Tableau Cloud verfasst werden. Die Funktion gibt in diesem Fall NULL oder FALSE zurück. Um sicherzustellen, dass die Benutzerfunktionen wie erwartet funktionieren, empfehlen wir dem Autor, die Funktionen nach Bereitstellung der Inhalte zu überprüfen.
- Um sicherzustellen, dass Inhalte wie erwartet dargestellt werden, kann der Inhaltsautor eine Berechnung einfügen, die das Attribut `ExtraAttributesRemoved` verwendet, um 1) zu prüfen, ob dieses Attribut überhaupt vorhanden ist, und 2) zu bestimmen, was in diesem Fall mit dem Inhalt geschehen soll, z. B. eine Meldung anzeigen. Tableau wird das Attribut `ExtraAttributesRemoved` nur dann hinzufügen und alle anderen Attribute (außer `scp` oder `scope`) entfernen, wenn die Attribute in der SAML-XML länger als 4.096 Zeichen sind. Dies dient dazu, eine optimale Leistung zu gewährleisten und Speicherbeschränkungen einzuhalten.

**Beispiel**

In Fortsetzung des oben in [Schritt 2: Einbeziehen von Benutzerattributen in die Assertion](#step_pass_user_attribute) aufgeführten Beispiels kann der Autor `USERATTRIBUTEINCLUDES`einfügen, um die Benutzerattribut-Assertion „Region“ an eine Arbeitsmappe zu übergeben. Beispiel: `USERATTRIBUTEINCLUDES('Region', [Region])`, wobei „Region“ das Benutzerattribut und \[Region\] eine Spalte in den Daten ist. Mithilfe der neuen Berechnung kann der Autor eine Tabelle mit Manager- und Vertriebsdaten erstellen. Wenn die Berechnung hinzugefügt wird, gibt die Arbeitsmappe wie erwartet „False“-Werte zurück.

![](/tableau/current/de-de/online/de-de/Img/uaf_calc_view.png)

Um nur die Daten anzuzeigen, die in der eingebetteten Arbeitsmappe der Region Süd zugeordnet sind, kann der Autor einen Filter erstellen und ihn so anpassen, dass Werte angezeigt werden, wenn für die Region Süd „True“ festgelegt ist. Wenn der Filter angewendet wird, bleibt die Arbeitsmappe wie erwartet leer, da die Funktion „False“-Werte zurückgibt und der Filter so eingestellt ist, dass nur „True“-Werte angezeigt werden.

![](/tableau/current/de-de/online/de-de/Img/uaf_filter_view.png)

### Schritt 4: Überprüfen Sie den Inhalt

Überprüfen und validieren Sie den Inhalt.

**Beispiel**

Abschluss des obigen Beispiels von [Schritt 3: Sicherstellen, dass der Inhaltsautor Attributfunktionen mit einfügt](#step_include_uaf) Sie sehen, dass die Umsatzdaten in der Ansicht an Fred Suzuki angepasst wurden, da sein Benutzerkontext die Region Süd ist.

![](/tableau/current/de-de/online/de-de/Img/uaf_embedded_view_south.png)

Die Manager für die in der Arbeitsmappe dargestellten Regionen sollten den jeweiligen Wert sehen, der ihrer Region zugeordnet ist. Beispielsweise sieht Sawdie Pawthorne aus der Region West Daten speziell für ihre Region.

![](/tableau/current/de-de/online/de-de/Img/uaf_embedded_view_west.png)

Manager, deren Regionen in der Arbeitsmappe nicht repräsentiert sind, sehen eine leere Arbeitsmappe.

### Bekannte Probleme und Einschränkungen

Es gibt einige bekannte Probleme und Einschränkungen, die Sie bei der Arbeit mit Benutzerattributfunktionen berücksichtigen sollten.

#### Leere Bilder bei Verwendung der Tableau REST-API

Die Tableau-REST API-Anforderungen [Vorschaubild abfragen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_workbooks_and_views.htm#query_view_with_preview), [Arbeitsmappenbild abfragen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_workbooks_and_views.htm#query_workbook_preview_image) und [Benutzerdefiniertes Ansichtsbild abrufen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_workbooks_and_views.htm#get_custom_view_image) erzeugen leere Bilder.

#### Einschränkungen

- Benutzerattributfunktionen in veröffentlichten Datenquellen (.pds) werden nicht unterstützt.
- Benutzerattributfunktionen in Tableau Bridge-Workflows werden nicht unterstützt.