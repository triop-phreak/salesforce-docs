---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a68363aa0d2499f98b208a3a1167c9fea43cec74054ac880f6cfb3e52606221
title: Konfigurieren der serverweiten SAML
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/config_saml.md
canonical_url: https://help.tableau.com/current/server/de-de/config_saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e35c59b595c2774bc519b1ec4ff84883bc913ce10675fdcc69d1042bf142fbf6
description: Configure server-wide SAML so all SSO users authenticate through one SAML identity provider.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der serverweiten SAML

Konfigurieren Sie die serverweite SAML, wenn alle SSO-Benutzer in Tableau Server über einen einzelnen SAML-Identitätsanbieter (IdP) authentifiziert werden sollen oder als ersten Schritt bei der Konfiguration der Site-spezifischen SAML in einer Umgebung mit mehreren Sites.

Wenn Sie die serverweite SAML konfiguriert haben und Sie bereit zum Konfigurieren einer Site sind, schlagen Sie unter [Konfigurieren von standortspezifischer SAML](https://help.tableau.com/current/server/de-de/saml_site_specific.htm) nach.

Bei den von uns bereitgestellten SAML-Konfigurationsschritten wird von Folgendem ausgegangen:

- Sie sind mit den Optionen zur Konfiguration der SAML-Authentifizierung in Tableau Server vertraut, die im Abschnitt [SAML](https://help.tableau.com/current/server/de-de/saml.htm) beschrieben werden.
- Sie haben überprüft, ob Ihre Umgebung die [SAML-Anforderungen](https://help.tableau.com/current/server/de-de/saml_requ.htm) erfüllt und sich die in diesen Anforderungen beschriebenen SAML-Zertifikatdateien beschafft.

## Voraussetzungen

Als Teil Ihres Disaster Recovery-Plans empfehlen wir, eine Sicherung der Zertifikate und IdP-Dateien an einem sicheren Ort außerhalb des Tableau Servers vorzunehmen. Die SAML-Asset-Dateien, die Sie Tableau Server hinzufügen, werden vom Client-Dateidienst gespeichert und an andere Knoten verteilt. Diese Dateien werden jedoch nicht in einem wiederherstellbaren Format gespeichert. Siehe [Tableau Server-Clientdateidienst](https://help.tableau.com/current/server/de-de/server_process_cfs.htm).

**Hinweis:** Falls Sie dieselben Zertifikatdateien für SSL verwenden, könnten Sie alternativ den vorhandenen Zertifikatspeicherort zum Konfigurieren von SAML verwenden und die IdP-Metadatendatei in dieses Verzeichnis einfügen, wenn Sie diese später in diesem Verfahren herunterladen. Weitere Informationen finden Sie unter [Verwendung von SSL-Zertifikat und Schlüsseldateien für SAML](https://help.tableau.com/current/server/de-de/saml_requ.htm#Cert_Name) in den SAML-Anforderungen.

Wenn Sie Tableau Server in einem Cluster ausführen, werden die SAML-Zertifikate, -Schlüssel und -Metadatendateien automatisch auf die Knoten verteilt, wenn Sie SAML aktivieren.

Dieses Verfahren erfordert, dass Sie die SAML-Zertifikate zu TSM hochladen, damit sie in der Serverkonfiguration richtig gespeichert und verteilt werden. Die SAML-Dateien müssen für den Browser auf dem lokalen Computer verfügbar sein, auf dem Sie in diesem Verfahren die TSM-Webbenutzeroberfläche ausführen.

Wenn Sie die SAML-Dateien wie im vorherigen Abschnitt empfohlen auf Tableau Server gespeichert haben, führen Sie die TSM-Webbenutzeroberfläche auf dem Tableau Server-Computer aus, auf den Sie die Dateien kopiert haben.

Wenn Sie die TSM-Webbenutzeroberfläche von einem anderen Computer aus ausführen, müssen Sie alle SAML-Dateien lokal kopieren, bevor Sie fortfahren. Navigieren Sie wie folgt nach den Dateien auf dem lokalen Computer, um sie auf TSM hochzuladen.

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm).
2. Wählen Sie auf der Registerkarte Konfiguration die Option Benutzeridentität und Access und dann die Registerkarte Authentifizierungsmethode.
    
    ![Benutzerauthentifizierungseinstellungen für Tableau Services Manager](/tableau/current/de-de/server/de-de/Img/tsm-ui-user-auth.png "Bild")
3. Wählen Sie für Authentifizierungsmethode die Option SAML aus.
4. Schließen Sie im SAML-Abschnitt, der daraufhin angezeigt wird, auf der Benutzeroberfläche den ersten Schritt ab und geben Sie die folgenden Einstellungen ein (aktivieren Sie zu diesem Zeitpunkt noch nicht das Kontrollkästchen, um SAML für den Server zu aktivieren):
    
    - Tableau Server-Rückgabe-URL: Die URL, auf die Tableau Server\-Benutzer zugreifen, z. B. http://tableau\_server
        
        Die Nutzung von https://localhost oder einer URL mit einem nachgestellten Schrägstrich (Beispiel: http://tableau\_server/) wird nicht unterstützt.
    - SAML-Entitäts-ID: Die Entitäts-ID kennzeichnet Ihre Tableau Server\-Installation eindeutig beim IdP.
        
        Sie können Ihre Tableau Server\-URL hier erneut eingeben. Wenn Sie sitespezifische SAML zu einem späteren Zeitpunkt aktivieren möchten, können Sie diese URL auch als Grundlage für die eindeutige ID jeder Site nutzen.
    - SAML-Zertifikat und Schlüsseldateien – Klicken Sie auf Datei auswählen, um alle diese Dateien hochzuladen.
        
        Wenn Sie eine per PKCS#8-Passphrase-geschützte Schlüsseldatei verwenden, müssen Sie die Passphrase über die TSM-Befehlszeile eingeben:
        
        `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
        
        Nachdem Sie die für Schritt 1 erforderlichen Informationen über die Benutzeroberfläche bereitgestellt haben, wird die Schaltfläche XML-Metadaten-Datei herunterladen in Schritt 2 auf der Benutzeroberfläche verfügbar.
5. Aktivieren Sie nun das Kontrollkästchen SAML-Authentifizierung für den Server aktivieren oberhalb von Schritt 1 in der Benutzeroberfläche.
6. Schließen Sie die verbleibenden Einstellungen der SAML-Konfiguration ab.
    
    1. Für die Schritte 2 und 3 ist der Austausch der Metadaten zwischen Tableau Server und dem IdP erforderlich. (Das ist der Zeitpunkt, an dem Sie ggf. die Dokumentation des IdP zurate ziehen müssen.)
        
        Wählen Sie XML-Metadaten-Datei herunterladen und geben Sie den Speicherort für die Datei an.
        
        Wenn Sie SAML mit AD FS konfigurieren, können Sie zu [Schritt 3: Konfigurieren von AD FS zum Akzeptieren von Anmeldeanforderungen von Tableau Server](https://help.tableau.com/current/server/de-de/saml_config_adfs_server.htm#step3-config-adfs) unter "Konfigurieren von SAML mit AD FS auf Tableau Server" zurückkehren.
        
        Wenn Sie einen anderen IdP nutzen, rufen Sie Ihr IdP-Konto auf und fügen Sie Tableau Server (als Dienstanbieter) zu den Anwendungen hinzu. Geben Sie dabei die erforderlichen Tableau-Metadaten an.
        
        Befolgen Sie die Anweisungen auf der Website des IdP oder in der entsprechenden Dokumentation, um die IdP-Metadaten herunterzuladen. Speichern Sie die XML-Datei am gleichen Speicherort, an dem sich auch Ihr SAML-Zertifikat und die Schlüsseldateien befinden. Beispiel:
        
        `C:\Program Files\Tableau\Tableau Server\SAML\idp-metadata.xml`
    2. Kehren Sie zur TSM-Webschnittstelle zurück. Geben Sie für Schritt 4 auf der Benutzeroberfläche den Pfad zur IdP-Metadaten-Datei an und klicken Sie dann auf Datei auswählen.
        
        ![Screenshot, der den Bereich der TSM-Benutzeroberfläche hervorhebt, in dem die SAML-IdP-Metadaten hochgeladen werden](/tableau/current/de-de/server/de-de/Img/saml_config_upload_idp_metadata.png)
    3. Für Schritt 5 müssen Sie in einigen Fällen möglicherweise die Assertionswerte in der Tableau Server-Konfiguration so ändern, dass sie mit den Assertionsnamen übereinstimmen, die von Ihrem IdP übergeben werden.
        
        Assertionsnamen finden Sie in der SAML-Konfiguration des IdP. Wenn von Ihrem IdP verschiedene Assertionsnamen übergeben werden, müssen Sie Tableau Server aktualisieren, um den gleichen Assertionswert zu verwenden.
        
        **Tipp:** "Assertionen" sind eine zentrale SAML-Komponente, und das Konzept der Zuordnung von Assertionen kann anfangs etwas kompliziert sein. Es ist ggf. hilfreich, hier auf einen Tabellendatenkontext zurückzugreifen, in dem der Assertionsname (Attribut) einer Spaltenüberschrift in der Tabelle entspricht. Sie geben den Namen der "Überschrift" anstelle eines Beispiels für einen Wert ein, der ggf. in dieser Spalte dargestellt wird.
    4. Für Schritt 6 wählen Sie die Tableau-Anwendungen, in denen Sie Benutzern eine SSO-Erfahrung (Single Sign-On) ermöglichen möchten.
        
        **Hinweis**: Die Option zum Deaktivieren des mobilen Zugriffs wird von Geräten mit der Tableau Mobile-App ab Version 19.225.1731 ignoriert. Um SAML für Geräte mit diesen Versionen zu deaktivieren, müssen Sie SAML als Client-Anmeldeoption auf dem Tableau Server deaktivieren.
    5. Geben Sie für die SAML-Abmeldungsweiterleitung (sofern Ihr IdP SLO (Single Logout) unterstützt) die Seite ein, auf die Benutzer nach ihrer Abmeldung weitergeleitet werden sollen, und zwar in Bezug auf den Pfad, den Sie für die Tableau Server\-Rückgabe-URL eingegeben haben.
    6. (Optional) Gehen Sie für Schritt 7 wie folgt vor:
        
        - Fügen Sie einen durch Kommas getrennten Wert für das Attribut `AuthNContextClassRef`hinzu. Weitere Informationen zur Verwendung dieses Attributs finden Sie unter [Anforderungen und Hinweise zur SAML-Kompatibilität](https://help.tableau.com/current/server/de-de/saml_requ.htm#compatibility).
        - Geben Sie ein Domänenattribut an, wenn Sie die Domäne nicht als Teil des Benutzernamens senden (d. h. `domain\username`). Weitere Informationen finden Sie unter [Bei Ausführung mehrerer Domänen](https://help.tableau.com/current/server/de-de/saml_requ.htm#multiple_domains).
    7. (Optional) Aktivieren Sie für Schritt 8 das Kontrollkästchen Erfassung von Benutzerattributen während der SAML-Authentifizierung aktivieren. Weitere Informationen zu Benutzerattributen finden Sie unter [Anpassen und Steuern des Datenzugriffs mithilfe von Benutzerattributen](#user_attributes).
        
        ![](/tableau/current/de-de/server/de-de/Img/tsm_ui_saml_user_attributes.png)
7. Klicken Sie nach der Eingabe Ihrer Konfigurationsdaten auf Ausstehende Änderungen speichern.
8. Klicken Sie oben auf der Seite auf Ausstehende Änderungen:
    
    ![Die Symbolleiste von Tableau Server Manager, in der angezeigt wird, dass es ausstehende Änderungen gibt.](/tableau/current/de-de/server/de-de/Img/tsm-ui-pending-changes-btn.png)
9. Klicken Sie auf Änderungen anwenden und neu starten.

### Voraussetzungen

Bevor Sie beginnen, führen Sie bitte Folgendes durch:

- Rufen Sie die Website oder Anwendung Ihres IdP auf und exportieren Sie die Metadaten-XML-Datei des IdP.
    
    Vergewissern Sie sich, dass die vom IdP bereitgestellte Metadaten-XML ein SingleSignOnService\-Element enthält, in dem die Bindung wie in dem folgenden Beispiel auf `HTTP-POST` festgelegt ist:
    
    `<md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/SSO.saml2"/>`

- Sammeln Sie die Zertifikatsdateien und legen Sie sie in Tableau Server ab.
    
    Erstellen Sie im Tableau Server-Ordner einen neuen Ordner mit dem Namen "SAML" und speichern Sie darin Kopien der SAML-Zertifikatdateien. Beispiel:
    
    `C:\Program Files\Tableau\Tableau Server\SAML`
    
    Dies ist der empfohlene Speicherort, da das Benutzerkonto, unter dem Tableau Server ausgeführt wird, die notwendigen Zugriffsberechtigungen für diesen Ordner hat.

### Schritt 1: Rückgabe-URL und SAML-Entitäts-ID konfigurieren und Zertifikats- und Schlüsseldateien angeben

1. Öffnen Sie die Eingabeaufforderungsshell und konfigurieren Sie die SAML-Einstellungen für den Server (ersetzen Sie die Platzhalterwerte durch den Umgebungspfad und die Dateinamen).
    
    `tsm authentication saml configure --idp-entity-id https://tableau-server --idp-metadata "C:\Program Files\Tableau\Tableau Server\SAML\<metadata-file.xml>" --idp-return-url https://tableau-server --cert-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.crt>" --key-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.key>"`
    
    Für weitere Informationen. siehe `[tsm authentication saml configure](https://help.tableau.com/current/server/de-de/cli_authentication_tsm.htm#tsm-auth-saml-config)`.
2. Wenn Sie einen PKCS#8-Schlüssel verwenden, der mit einer Passphrase geschützt ist, geben Sie die Passphrase wie folgt ein:
    
    `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
3. Falls SAML nicht bereits für Tableau Server aktiviert ist, wenn Sie sie beispielsweise erstmals konfigurieren oder sie deaktiviert haben, sollten Sie sie nun aktivieren:
    
    `tsm authentication saml enable`
4. Übernehmen Sie die Änderungen:
    
    `tsm pending-changes apply`
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).

### Schritt 2: Tableau Server-Metadaten erzeugen und IdP konfigurieren

1. Führen Sie den folgenden Befehl aus, um die erforderliche XML-Metadatendatei für Tableau Server zu erzeugen.
    
    `tsm authentication saml export-metadata -f <file-name.xml>`
    
    Sie können einen Dateinamen angeben oder den Parameter `-f` auslassen, um eine Standarddatei mit dem Namen `samlmetadata.xml` zu erstellen.
2. Gehen Sie auf der Website Ihres Identitätsproviders oder der entsprechenden Anwendung wie folgt vor:
    
    - Fügen Sie Tableau Server als Internetanbieter hinzu.
        
        Wie Sie dies tun, können Sie Ihrer IdP-Dokumentation entnehmen. Im Rahmen der Konfiguration von Tableau Server als Internetanbieter importieren Sie die Tableau Server-Metadatendatei, die Sie mit dem Befehl `export-metadata` generiert haben.
    - Überprüfen Sie, ob der IdP username als Attribut für die Verifizierung der Benutzer verwendet.

### Schritt 3: Assertionen zuordnen

In einigen Fällen müssen Sie die Assertionswerte in der Tableau Server-Konfiguration ändern, um sie an die Assertionsnamen anzupassen, die von Ihrem IdP übergeben werden.

Assertionsnamen finden Sie in der SAML-Konfiguration des IdP. Wenn von Ihrem IdP verschiedene Assertionsnamen übergeben werden, müssen Sie Tableau Server aktualisieren, um den gleichen Assertionswert zu verwenden.

**Tipp:** "Assertionen" sind eine zentrale SAML-Komponente, und das Konzept der Zuordnung von Assertionen kann anfangs etwas kompliziert sein. Es ist ggf. hilfreich, hier auf einen Tabellendatenkontext zurückzugreifen, in dem der Assertionsname (Attribut) einer Spaltenüberschrift in der Tabelle entspricht. Sie geben den Namen der "Überschrift" anstelle eines Beispiels für einen Wert ein, der ggf. in dieser Spalte dargestellt wird.

Die folgende Tabelle zeigt die Standard-Assertionswerte und den Konfigurationsschlüssel, der den Wert speichert.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 34%;"></colgroup><tbody><tr><th>Assertion</th><th>Standardwert</th><th>Schlüssel</th></tr><tr><td>Benutzername</td><td><code>username</code></td><td><code>wgserver.saml.idpattribute.username</code></td></tr><tr><td>Anzeigename</td><td><code>displayName</code></td><td><p>Tableau unterstützt diesen Attributtyp nicht.</p></td></tr><tr><td>E-Mail</td><td><code>email</code></td><td><p>Tableau unterstützt diesen Attributtyp nicht.</p></td></tr><tr><td>Domäne</td><td>(standardmäßig nicht zugeordnet)</td><td><code>wgserver.saml.idpattribute.domain</code></td></tr></tbody></table>

Um einen bestimmten Wert zu ändern, führen Sie den Befehl `tsm configuration set` mit dem entsprechenden key:value-Paar aus.

Um beispielsweise die Assertion `username` auf den Wert `name` zu ändern, führen Sie die folgenden Befehle aus:

`tsm configuration set -k wgserver.saml.idpattribute.username -v name`

`tsm pending-changes apply`

Alternativ können Sie den Befehl `[tsm authentication saml map-assertions](https://help.tableau.com/current/server/de-de/cli_authentication_tsm.htm#TSMmap_assertions)` verwenden, um einen bestimmten Wert zu ändern.

Um beispielsweise die Domänen-Assertion auf einen Wert namens `domain` zu setzen und als Wert "example.myco.com" festzulegen, führen Sie die folgenden Befehle aus:

`tsm authentication saml map-assertions --domain example.myco.com`

`tsm pending-changes apply`

### Optional: Deaktivieren Sie Clienttypen für die Verwendung von SAML

Standardmäßig ermöglichen sowohl Tableau Desktop als auch die Tableau Mobile App eine SAML-Authentifizierung.

Wenn Ihr Identitätsanbieter diese Funktionalität nicht unterstützt, können Sie die SAML-Anmeldung für Tableau-Clients mithilfe der folgenden Befehle deaktivieren:

`tsm authentication saml configure --desktop-access disable`

`tsm authentication saml configure --mobile-access disable`

**Hinweis**: Die Option `--mobile-access disable` wird von Geräten mit der Tableau Mobile App Version 19.225.1731 und höher ignoriert. Um SAML für Geräte mit diesen Versionen zu deaktivieren, müssen Sie SAML als Client-Anmeldeoption auf dem Tableau Server deaktivieren.

`tsm pending-changes apply`

### Optional: Hinzufügen des AuthNContextClassRef-Werts

Fügen Sie einen durch Kommas getrennten Wert für das Attribut `AuthNContextClassRef`hinzu. Weitere Informationen zur Verwendung dieses Attributs finden Sie unter [Anforderungen und Hinweise zur SAML-Kompatibilität](https://help.tableau.com/current/server/de-de/saml_requ.htm#compatibility).

Führen Sie zum Festlegen des Attributs die folgenden Befehle aus:

`tsm configuration set -k wgserver.saml.authcontexts -v <value>`

`tsm pending-changes apply`

## Testen der Konfiguration

1. Öffnen Sie eine neue Seite oder eine neue Registerkarte in Ihrem Webbrowser, und geben Sie die Tableau Server\-URL-ein.
    
    ![In einem leeren Webbrowser-Fenster wird in der Adressleiste "http://tableau\_server" angezeigt.](/tableau/current/de-de/server/de-de/Img/saml_browser.png)
    
    Der Browser leitet Sie zum Anmeldeformular des IdP weiter.
2. Geben Sie Ihren Single Sign-on-Benutzernamen und das Kennwort ein.
    
    ![SAML-Anmeldedialog mit Feldern für Benutzername und Kennwort.](/tableau/current/de-de/server/de-de/Img/saml_idp_signon.png)
    
    Der IdP überprüft Ihre Anmeldeinformationen und leitet Sie zurück zu Ihrer Tableau Server\-Startseite.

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

Aus Sicherheitsgründen werden Benutzerattribute in einem Authentifizierungsworkflow nur validiert, wenn die Benutzerattributeinstellung von einem Server-Administrator aktiviert wurde.

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm).
2. Wählen Sie auf der Registerkarte KONFIGURATION Benutzeridentität und Zugriff (User Identity & Access) > Authentifizierungsmethode.
3. Wählen Sie im Dropdown-Menü unter Authentifizierungsmethode (Authentication Method) die Option SAML aus.
4. Aktivieren Sie in **Schritt 8** das Kontrollkästchen Erfassung von Benutzerattributen während der SAML-Authentifizierung aktivieren (Enable capture of user attributes during SAML authentication).
5. Wenn Sie fertig sind, gehen Sie wie folgt vor:
    
    1. Klicken Sie auf Ausstehende Änderungen speichern (Save Pending Changes).
    2. Klicken Sie oben auf der Seite auf die Schaltfläche Ausstehende Änderungen (Pending Changes).
    3. Klicken Sie auf Änderungen anwenden und neu starten (Apply Changes and Restart).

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

![](/tableau/current/de-de/server/de-de/Img/uaf_calc_view.png)

Um nur die Daten anzuzeigen, die in der eingebetteten Arbeitsmappe der Region Süd zugeordnet sind, kann der Autor einen Filter erstellen und ihn so anpassen, dass Werte angezeigt werden, wenn für die Region Süd „True“ festgelegt ist. Wenn der Filter angewendet wird, bleibt die Arbeitsmappe wie erwartet leer, da die Funktion „False“-Werte zurückgibt und der Filter so eingestellt ist, dass nur „True“-Werte angezeigt werden.

![](/tableau/current/de-de/server/de-de/Img/uaf_filter_view.png)

### Schritt 4: Überprüfen Sie den Inhalt

Überprüfen und validieren Sie den Inhalt.

**Beispiel**

Abschluss des obigen Beispiels von [Schritt 3: Sicherstellen, dass der Inhaltsautor Attributfunktionen mit einfügt](#step_include_uaf) Sie sehen, dass die Umsatzdaten in der Ansicht an Fred Suzuki angepasst wurden, da sein Benutzerkontext die Region Süd ist.

![](/tableau/current/de-de/server/de-de/Img/uaf_embedded_view_south.png)

Die Manager für die in der Arbeitsmappe dargestellten Regionen sollten den jeweiligen Wert sehen, der ihrer Region zugeordnet ist. Beispielsweise sieht Sawdie Pawthorne aus der Region West Daten speziell für ihre Region.

![](/tableau/current/de-de/server/de-de/Img/uaf_embedded_view_west.png)

Manager, deren Regionen in der Arbeitsmappe nicht repräsentiert sind, sehen eine leere Arbeitsmappe.

### Bekannte Probleme und Einschränkungen

Es gibt einige bekannte Probleme und Einschränkungen, die Sie bei der Arbeit mit Benutzerattributfunktionen berücksichtigen sollten.