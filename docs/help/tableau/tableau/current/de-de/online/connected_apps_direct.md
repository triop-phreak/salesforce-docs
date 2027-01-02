---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b3261888bc88f847646e265850ec9aaf927a75f480cc2148698c1e0ec5c14ec
title: Konfigurieren von verbundenen Apps mit direkter Vertrauensstellung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/de-de/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54448f66c5aedeaef166774eeeb15ebc5fe285d2a9bf7e421be5ec3e505e8439
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von verbundenen Apps mit direkter Vertrauensstellung

Ab Anfang Januar 2022 ermöglichen mit Tableau verbundene Apps eine nahtlose und sichere Authentifizierung, indem sie eine explizite Vertrauensstellung zwischen Ihrer Tableau Cloud\-Site und externen Anwendungen ermöglichen.

**Hinweis:** Damit das Sitzungs-Token gültig ist, müssen die Uhren der externen Anwendung und des Servers, der die externe Anwendung hostet, auf koordinierte Weltzeit (UTC) eingestellt sein. Wenn eine der Uhren einen anderen Standard verwendet, wird der verbundenen App nicht vertraut.

## Wie mit Tableau verbundene Apps mit direkter Vertrauensstellung funktionieren

Die Vertrauensbeziehung zwischen Ihrer Tableau Cloud\-Site und Ihrer externen Anwendung wird durch ein Authentifizierungstoken im JSON Web Token (JWT)-Standard hergestellt und überprüft. Dabei wird ein gemeinsames Geheimnis verwendet, das von der mit Tableau verbundenen App bereitgestellt und von Ihrer benutzerdefinierten Anwendung signiert wird.

### Hauptkomponenten einer verbundenen App

Die folgenden Komponenten der verbundenen App greifen mit dem JWT in Ihrer externen Anwendung ineinander, um Benutzer zu authentifizieren und eingebettete Inhalte anzuzeigen.

- **Geheimnisse:** Geheimnisse sind Schlüssel, die von Tableau und Ihrer externen Anwendung gemeinsam genutzt werden. Sie werden in Signaturen verwendet, die das JWT bilden. Ein Geheimnis ist erforderlich, wenn verbundene Apps zur Einbettung der Authentifizierung oder der REST-API-Autorisierung verwendet werden. Geheimnisse können in einer verbundenen App erstellt werden, laufen nicht ab und bleiben gültig, bis sie gelöscht werden.
- **Domänenzulassungsliste (nur beim Einbetten von Workflows):** Sie können in jeder verbundenen App eine Liste der zulässigen Domänen angeben. Über eine verbundene App eingebettete Tableau-Inhalte sind nur unter den angegebenen Domänen zulässig. Auf diese Weise wird sichergestellt, dass Inhalte unter den von Ihrem Unternehmen gesicherten und genehmigten Domänen bereitgestellt werden.
- **Zugriffsebene (nur beim Einbetten von Workflows):** Sie können festlegen, welche Inhalte über eine verbundene App eingebettet werden können, indem Sie eine verbundene App einem Projekt oder allen Projekten zuordnen. Wenn Sie ein Projekt angeben, können nur die Inhalte des ausgewählten Projekts über die verbundene App eingebettet werden. Wenn Sie mehrere Projekte angeben möchten, müssen Sie die Tableau-REST API verwenden.

### Workflow für verbundene Apps

#### Einbettungs-Workflows

Das folgende Diagramm zeigt, wie die Authentifizierung zwischen Ihrer externen Anwendung (Webserver und Webseite) und der verbundenen App funktioniert.

![Ein Diagramm, das den Datenfluss zwischen einer Webseite, einer externen Anwendung und Tableau veranschaulicht.](/tableau/current/de-de/online/de-de/Img/connectedapp_how.png)

1. **Benutzer besucht die Webseite:** Wenn ein Benutzer den eingebetteten Inhalt einer Webseite aufruft, sendet die Webseite eine GET-Anfrage an Ihre externe Anwendung, um den HTML-Code auf dieser Webseite abzurufen.
2. **Externe Anwendung erstellt ein Authentifizierungstoken:** Die externe Anwendung erstellt ein JWT, das ein Geheimnis der verbundenen App (siehe Schritt 3 unten für zusätzliche JWT-Anforderungen) und den Umfang des Benutzerzugriffs für den eingebetteten Inhalt enthält. Das Geheimnis wird von der externen Anwendung signiert und in einem späteren Schritt zur Überprüfung der Vertrauensbeziehung verwendet.
3. **Externe Anwendung antwortet mit Authentifizierungstoken:** Die externe Anwendung antwortet auf die Seite mit dem JWT in der URL des eingebetteten Inhalts, die von der Webseite aufgerufen wird.
4. **Webseite fordert Inhalt von Tableau an**: Bei dem Versuch, den eingebetteten Inhalt zu laden, ruft die Webseite die URL des eingebetteten Inhalts auf, die eine GET-Anforderung an Tableau sendet.
5. **Tableau validiert das Token:** Tableau empfängt das JWT und prüft die Vertrauensbeziehung mit der externen Anwendung, indem es die verbundene App und das im JWT verwendete gemeinsame Geheimnis identifiziert. Anschließend erstellt Tableau eine Sitzung für den Benutzer. Die Sitzung beachtet nicht nur die im JWT definierten Einbettungsbereiche, sondern auch die in der verbundenen App festgelegten Einschränkungen, einschließlich der zulässigen Domänen und Projekte.
6. **Tableau gibt den Inhalt basierend auf dem eingeschränkten Einbettungskontext zurück:** Der eingebettete Inhalt wird nur geladen, wenn sich die Seite unter einer zulässigen Domain befindet und der Inhalt in einem zulässigen Projekt veröffentlicht wurde (falls zutreffend). Der authentifizierte Benutzer kann nur in dem im JWT definierten Bereich mit den eingebetteten Inhalten interagieren.

## Erstellen einer verbundenen App

### Schritt 1: Erstellen einer verbundenen App

Erstellen Sie über die Einstellungsseite von Tableau Cloud eine verbundene App.

1. Melden Sie sich als Site--Administrator bei Tableau Cloud an.
2. Wählen Sie im linken Bereich Einstellungen > Verbundene Apps aus.
3. Klicken Sie auf den Dropdown-Pfeil der Schaltfläche „Neue verbundene App“ und wählen Sie Direkte Vertrauensstellung aus.
4. Führen Sie im Dialogfeld "Verbundene App erstellen" _eine_ der folgenden Aktionen durch:
    - Geben Sie bei _REST API-Autorisierungsworkflows (einschließlich Metadaten-API-Workflows, die die REST API zur Authentifizierung verwenden)_ im Textfeld „Name der verbundenen App“ einen Namen für die verbundene App ein und klicken Sie auf die Schaltfläche Erstellen.
        
        **Hinweis:** Sie können die Zugriffsebene und die Domänenzulassungsliste ignorieren, wenn Sie eine verbundene Anwendung für die Autorisierung über die REST-API und die Metadaten-API konfigurieren.
    - Gehen Sie zum _Einbetten von Workflows_ wie folgt vor:
        1. Geben Sie im Textfeld für den Namen der verbundenen App einen Namen für die verbundene App ein.
        2. Wählen Sie im Dropdown-Menü "Gilt für" die Option Alle Projekte oder Nur ein Projekt, um festzulegen, welche Ansichten oder Metriken eingebettet werden können. Wenn Sie die Option "Nur ein Projekt" auswählen, wählen Sie das Projekt aus, das Sie in den Geltungsbereich aufnehmen möchten. Weitere Informationen zu diesen beiden Optionen finden Sie unter [Zugriffsebene (nur Einbettungs-Workflows)](#projects).
            
            **Hinweise:** 
            
            - Im Oktober 2023 (Tableau 2023.3) hat Tableau die Möglichkeit zum Einbetten von Metriken eingestellt.
            - Im Februar 2024 (Tableau 2024.1) können Sie mithilfe der Tableau-REST API mehrere Projekte angeben. Weitere Informationen finden Sie unter den Methoden [Verbundene App erstellen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_connected_app.htm#create_connectedapp) und [Verbundene App aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_connected_app.htm#update_connectedapp) in der REST API-Hilfe.
        3. Geben Sie in der Domänenzulassungsliste gemäß den unter [Domänenformatierung](#domain_formatting) beschriebenen Regeln die Domänen an, um zu steuern, wo Ansichten oder Metriken eingebettet werden können.
            
            **Wichtig:** Zur Sicherheit empfehlen wir als Best Practice die Verwendung der Domänen-Zulassungsliste, um sicherzustellen, dass Tableau-Inhalte nur an Stellen eingebettet werden, die Sie erlauben.
        4. Wenn Sie fertig sind, klicken Sie auf die Schaltfläche Erstellen.
            
            ![Ein Formular zum Erstellen einer verbundenen App, einschließlich Feldern für den App-Namen, die Zugriffsebene und die Domänen-Zulassungsliste.](/tableau/current/de-de/online/de-de/Img/connectedapp_create.png)
5. Klicken Sie auf das Aktionsmenü neben dem Namen der verbundenen App und wählen Sie Aktivieren aus. Aus Sicherheitsgründen wird eine verbundene App beim Erstellen standardmäßig auf "Deaktiviert" gesetzt.
    
    ![Dialogfeld zum Aktivieren, Bearbeiten oder Löschen von verbundenen Apps.](/tableau/current/de-de/online/de-de/Img/connectedapp_action_menu.png)
6. Notieren Sie sich die ID der verbundenen App (die auch als "Client-ID" bezeichnet wird), um sie in Schritt 3 zu verwenden.
    
    ![Ihre Kunden-ID und die Schaltfläche "Kopieren".](/tableau/current/de-de/online/de-de/Img/connectedapp_clientid.png)

### Schritt 2: Generieren eines Geheimnisses

Sie können für jede verbundene App insgesamt zwei Geheimnisse generieren. Das zweite Geheimnis kann für die Rotation des Geheimnisses verwendet werden, um sich vor Problemen zu schützen, wenn ein Geheimnis kompromittiert wird.

1. Klicken Sie auf der Detailseite der verbundenen App, die Sie in Schritt 1 erstellt haben, auf die Schaltfläche Neues Geheimnis generieren.
2. Notieren Sie sich die Geheimnis-ID und den Wert des Geheimnisses, die in Schritt 3 unten verwendet werden.
    
    ![Erstellungsdatum, ID und Wert einer Aktion.](/tableau/current/de-de/online/de-de/Img/connectedapp_secret.png)

### Schritt 3: Konfigurieren des JWT

Nachdem Sie ein Geheimnis erzeugt haben, müssen Sie Ihre externe Anwendung in die Lage versetzen, ein gültiges JWT zu senden. JWT ist ein Standard für die sichere Übertragung von Informationen zwischen zwei Parteien. Das JWT wird von Ihrer externen Anwendung signiert, um Informationen sicher an Tableau Cloud zu senden. Das JWT bezieht sich auf die verbundene App, den Benutzer, für den die Sitzung erstellt wird, und die Zugriffsebene, die der Benutzer haben soll.

Ein gültiges JWT enthält die folgenden Informationen:

- ID der verbundenen App, auch Client-ID genannt, aus Schritt 1
- Geheimnis-ID und Wert des Geheimnisses, die in Schritt 2 generiert wurden
- Registrierte Ansprüche und Header:<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Anspruch</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Name</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Beschreibung oder erforderlicher Wert</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Geheimnis-ID (Secret ID)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Erforderlich (im Header). Die geheime Schlüsselkennung der verbundenen App.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Aussteller (Issuer)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Erforderlich (im Header). Eindeutige Issuer-URI, die die vertrauenswürdige verbundene App und ihren Signierschlüssel identifiziert.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algorithmus (Algorithm)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Erforderlich (im Header). JWT-Signaturalgorithmus. Nur HS256 wird unterstützt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Betreff (Subject)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Benutzername (E-Mail-Adresse) des authentifizierten <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>-Benutzers.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zielgruppe (Audience)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Muss den Wert "<code>tableau</code>" haben.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ablaufzeit (Expiration Time)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ein gültiges JWT darf nicht abgelaufen sein. Die Ablaufzeit (in UTC) des JWT muss innerhalb der konfigurierten maximalen Gültigkeitsdauer liegen, die 10&nbsp;Minuten beträgt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT-ID (JWT ID)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Als Anspruch erforderlich. Der JWT-ID-Anspruch stellt einen eindeutigen Bezeichner für das JWT bereit und unterscheidet zwischen Groß- und Kleinschreibung.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code>"<p><b style="font-style: normal;">Wichtig:</b> Verwenden Sie nicht "<code>scope</code>".</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bereich (Scope)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Zu den unterstützten Werten für <i>Einbettungs-Workflows</i> gehören:<p>"<code>tableau:views:embed</code>"<br>"<code>tableau:views:embed_authoring</code>" <br>"<code>tableau:metrics:embed</code>" (Im Oktober&nbsp;2023 (Tableau&nbsp;2023.3) eingestellt)<br>"<code>tableau:ask_data:embed</code>" (Im Februar&nbsp;2024 (Tableau&nbsp;2024.1) eingestellt)</p><p><b>Hinweise:</b></p><ul><li>Werte müssen als ein Listentyp übergeben werden.</li><li>Bei <code>tableau:views:embed</code> und <code>tableau:views:embed_authoring</code> berücksichtigt der Bereich die bereits in <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> konfigurierten Benutzerberechtigungen und ermöglicht den Benutzern die Interaktion mit den Tools in der eingebetteten Ansicht, wenn diese in der ursprünglichen Ansicht verfügbar sind.</li><li>Wir empfehlen, den Parameter für die Symbolleiste im Einbettungscode nicht zu verwenden. Weitere Informationen finden Sie weiter unten unter <a href="#known_issues" class="xref">Bekannte Probleme (nur Einbettungs-Workflows)</a>.</li></ul><p>Informationen zu <i>REST&nbsp;API-Autorisierungs-Workflows</i> finden Sie unter <a href="https://help.tableau.com/current/online/de-de/connected_apps_scopes.htm#scopes" class="xref">REST&nbsp;API-Methoden, die JWT-Autorisierung unterstützen</a>.</p><p>Für <i>Metadaten-API-Workflows, die die REST-API zur Authentifizierung verwenden</i>, ist der einzige unterstützte Bereich <code>tableau:content:read</code>.</p><p>Für <i>VizQL Data Service-Workflows, die die REST-API zur Authentifizierung verwenden</i>, ist der einzige unterstützte Bereich <code>tableau:viz_data_service:read</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">On-Demand-Zugriff – Anspruch (Funktion aktivieren)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nur für <i>Einbettungs-Workflows</i>.<p>Der Wert muss "<code>true</code>" sein, und eine oder mehrere Tableau Cloud-Gruppen müssen angegeben werden (siehe nächste Zeile). Weitere Informationen, einschließlich Voraussetzungen (wie die Lizenz für eingebettete Analytics oder kapazitätsbasierte Viewer-Blöcke), finden Sie unter <a href="https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Anpassen und Steuern des Datenzugriffs</a> in der Hilfe zur Tableau Embedding API&nbsp;v3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">On-Demand-Zugriff – Anspruch (Gruppennamen angeben)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nur für <i>Einbettungs-Workflows</i>.<p>Der Wert muss mit dem Namen einer oder mehrerer Gruppen in Tableau Cloud übereinstimmen. Weitere Informationen, einschließlich Voraussetzungen (wie die Lizenz für eingebettete Analytics oder kapazitätsbasierte Viewer-Blöcke), finden Sie unter <a href="https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Anpassen und Steuern des Datenzugriffs</a> in der Hilfe zur Tableau Embedding API&nbsp;v3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dynamische Gruppenmitgliedschaft</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nur für <i>Einbettungs-Workflows</i>.<p>Der Wert muss mit dem Namen einer oder mehrerer Gruppen in Tableau Cloud übereinstimmen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/to_add_users_groups.htm#assertions" class="xref">Dynamische Gruppenmitgliedschaft mithilfe von Assertionen</a>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Benutzerattribut)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Benutzerattributwerte)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Nur für <i>Einbettungs-Workflows</i>.<p>Sie können Benutzerattribute in das JWT einfügen. Wenn Benutzerattributfunktionen dann in eingebetteten Inhalten verwendet werden, überprüft Tableau den Kontext des authentifizierten Benutzers und stellt fest, welche Daten zur Laufzeit angezeigt werden können.</p><p><b>Hinweise:</b></p><ul><li><p>Überprüfen Sie, ob in der Hilfe zu <a href="https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Embedding API&nbsp;v3</a> <i>Bekannte Probleme</i> und <i>Einschränkungen</i> aufgeführt sind, die Ihren Workflow beeinträchtigen könnten.</p></li><li><p>Damit das Benutzerattribut funktioniert, müssen Sie 1.) die Einstellung <span class="uicontrol">Benutzerzugriff in Authentifizierungsworkflows steuern</span> aktivieren, und 2.) der Inhaltsautor muss eine <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm#user_attributes" target="_blank">Benutzerattributfunktion</a> erstellen.</p></li><li>Bei Benutzerattributen wird die Groß-/Kleinschreibung berücksichtigt.</li></ul></td></tr></tbody></table>

#### Beispiel-JWTs

Hier sind Beispiel-JWTs in den Sprachen Java und Python. Die Java- und Python-Beispiele verwenden die Bibliothek "nimbus-jose-jwt" bzw. die Bibliothek "PyJWT".

**Java**

import com.nimbusds.jose.\*;
import com.nimbusds.jose.crypto.\*;
import com.nimbusds.jwt.\*;

import java.util.\*;

...

String secret = "secretvalue";
	String kid = "connectedAppSecretId";
	String clientId = "connectedAppClientId";
	List<String> scopes = new
ArrayList<>(Arrays.asList("tableau:views:embed"));
	String username = "user@domain.com";
	JWSSigner signer = new MACSigner(secret);
	JWSHeader header = new
JWSHeader.Builder(JWSAlgorithm.HS256).keyID(kid).customParam("iss", clientId).build();
	JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
		.issuer(clientId)
		.expirationTime(new Date(new Date().getTime() + 60 \* 1000)) //expires in 1 minute
		.jwtID(UUID.randomUUID().toString())
		.audience("tableau")
		.subject("username")
		.claim("scp", scopes)
		.claim("https://tableau.com/oda", "true")
		.claim("https://tableau.com/groups", "Contractors", "Team C", "Group1", "Group2")
		.claim("Region", "East")
		.build();
	SignedJWT signedJWT = new SignedJWT(header, claimsSet);
	signedJWT.sign(signer);
	model.addAttribute("token", signedJWT.serialize());

**Python**

import jwt

token = jwt.encode(
	{
		"iss": connectedAppClientId,
		"exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=5),
		"jti": str(uuid.uuid4()),
		"aud": "tableau",
		"sub": user,
		"scp": \["tableau:views:embed", "tableau:metrics:embed"\],
		        "https://tableau.com/oda":"true",
		        "https://tableau.com/groups": \["Contractors", "Team C", "Group1", "Group2"\],
		        "Region": "East"
	},
		connectedAppSecretKey,
		algorithm = "HS256",
		headers = {
		'kid': connectedAppSecretId,
		'iss': connectedAppClientId
        }
  )

Nachdem Sie das JWT konfiguriert haben, wird bei der Ausführung des Codes durch Ihre externe Anwendung ein Token erzeugt.

### Schritt 4: Nächste Schritte

#### Für Einbettungs-Workflows

Nachdem Sie das JWT konfiguriert haben, müssen Sie Ihrer externen Anwendung einen Einbettungscode hinzufügen. Stellen Sie sicher, dass Sie das gültige JWT, das Sie in Schritt 3 oben konfiguriert haben, in die Webkomponente aufnehmen, die Ihre externe Anwendung aufruft.

Weitere Informationen zum Einbetten von Tableau-Inhalten und -Funktionen, die in Einbettungs-Workflows unterstützt werden, finden Sie hier:

- Betten Sie Tableaucontent mithilfe der [Tableau Embedding-API v3](https://help.tableau.com/current/api/embedding_api/de-de/index.html) ein.
- Benutzerattribute für die attributbasierte Zugriffssteuerung (ABAC), den On-Demand-Zugriff und die dynamische Gruppenmitgliedschaft finden Sie unter [Anpassen und Steuern des Datenzugriffs](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html) in der Tableau Embedding API v3.
- Informationen zum Einbetten von Metriken finden Sie unter dem Thema [Einbetten von Metriken in Webseiten](https://help.tableau.com/current/pro/desktop/de-de/embed_metrics.htm) in der Tableau-Hilfe. (In Oktober 2023 (Tableau 2023.3) hat Tableau die Möglichkeit zum Einbetten von Metriken eingestellt.)

**Hinweis:** Damit Benutzer beim Zugriff auf eingebettete Inhalte erfolgreich authentifiziert werden, müssen Browser so konfiguriert sein, dass sie Cookies von Drittanbietern zulassen.

#### Für REST API-Autorisierungs-Workflows

Nachdem das JWT konfiguriert wurde, müssen Sie das gültige JWT der REST API-Anmeldeanforderung für autorisierten Zugriff hinzufügen. Weitere Informationen finden Sie unter [Zugriffsbereiche für verbundene Apps](https://help.tableau.com/current/online/de-de/connected_apps_scopes.htm).

#### Für Metadaten-API-Workflows

Nachdem das JWT konfiguriert wurde, müssen Sie das gültige JWT der REST API-Anmeldeanforderung hinzufügen. Weitere Informationen finden Sie unter [Zugriffsbereiche für verbundene Apps](https://help.tableau.com/current/online/de-de/connected_apps_scopes.htm).

#### Für externe Token für SCIM-Workflows

Nachdem Sie das JWT konfiguriert haben, müssen Sie SAML-Authentifizierung konfiguriert und die SCIM-Funktion aktiviert haben. Weitere Informationen finden Sie unter [Konfigurieren von verbundenen Apps mit direkter Vertrauensstellung](#scim).

## Verwalten einer verbundenen App

Auf der Seite "Verbundene Apps" können Sie alle verbundenen Apps für Ihre Site verwalten. Sie können Aufgaben wie das Erstellen, Löschen und Deaktivieren verbundener Anwendungen sowie das Widerrufen oder Erstellen neuer Geheimnisse durchführen, wenn bestehende Geheimnisse kompromittiert wurden.

1. Melden Sie sich als Site--Administrator bei Tableau Cloud an.
2. Wählen Sie im linken Bereich Einstellungen > Verbundene Apps aus.
3. Aktivieren Sie das Kontrollkästchen neben der verbundenen App, die Sie verwalten möchten, und führen Sie einen oder mehrere der folgenden Schritte aus:
    
    - **Generieren Sie ein neues Geheimnis** gemäß der von den Sicherheitsrichtlinien Ihres Unternehmens festgelegten Rotationszeit. Um ein zusätzliches Geheimnis zu generieren, klicken Sie auf den Namen der verbundenen App und dann auf die Schaltfläche Neues Geheimnis generieren. Eine verbundene App kann maximal über zwei Geheimnisse verfügen. Beide Geheimnisse können gleichzeitig aktiv sein, laufen nicht ab und bleiben gültig, bis sie gelöscht werden.
    - **Überprüfen Sie die Details der verbundenen App,** indem Sie auf den Namen der verbundenen App klicken, um zu sehen, wann die verbundene App erstellt wurde, und wie ihre ID, Projekt- und Domänenbereiche sowie ihre Geheimnisse lauten.
    - **Ändern Sie Projektbereich oder -domäne,** indem Sie im Aktionsmenü die Option Bearbeiten auswählen. Nehmen Sie die gewünschten Änderungen vor und wählen Sie Aktualisieren aus.
        
        **Hinweis:** Wenn Sie den Projekt- oder Domänenbereich ändern und der eingebettete Inhalt weder im neuen Projekt noch in der neuen Domäne vorhanden ist, kann die eingebettete Ansicht oder Metrik nicht angezeigt werden und die Benutzer erhalten beim Zugriff auf den eingebetteten Inhalt eine Fehlermeldung.
    - **Löschen Sie ein Geheimnis,** indem Sie den Namen der verbundenen App auswählen. Klicken Sie auf der Seite der verbundenen App neben dem Geheimnis auf Aktionen und wählen Sie Löschen aus. Wählen Sie im Bestätigungsdialogfenster erneut Löschen aus.
        
        **Hinweis:** Wenn das Geheimnis der verbundenen App von einer externen Anwendung verwendet wird, kann die eingebettete Ansicht oder Metrik nicht mehr angezeigt werden, nachdem das Geheimnis gelöscht wurde. Weitere Informationen finden Sie unten unter [Auswirkungen des Deaktivierens oder Löschens einer verbundenen App oder des Löschens eines Geheimnisses](#effects).
    - **Deaktivieren Sie eine verbundene App,** indem Sie im Aktionsmenü die Option Deaktivieren auswählen. Wenn die verbundene App von einer externen Anwendung verwendet wird, kann die eingebettete Ansicht oder Metrik nicht mehr angezeigt werden, nachdem die verbundene App deaktiviert wurde. Weitere Informationen finden Sie unten unter [Auswirkungen des Deaktivierens oder Löschens einer verbundenen App oder des Löschens eines Geheimnisses](#effects).
    
    ![Ein Formular mit zwei zufällig generierten Kundencodes.](/tableau/current/de-de/online/de-de/Img/connectedapp_details.png)

### Auswirkungen des Deaktivierens oder Löschens einer verbundenen App oder des Löschens eines Geheimnisses

Um Ihrem Nutzer eingebettete Inhalte anzuzeigen oder den REST-API-Zugriff über eine verbundene App zu ermöglichen, muss die verbundene App aktiviert und ihr Geheimnis generiert werden. Wenn die verbundene App in Ihrer externen Anwendung verwendet wird und entweder deaktiviert oder gelöscht wird oder ihr Geheimnis gelöscht oder ersetzt wird, erhalten die Benutzer einen 403-Fehler.

Um dieses Problem zu vermeiden, stellen Sie sicher, dass die verbundene App aktiviert ist und das JWT die richtige Geheimnis-ID und den richtigen Geheimniswert verwendet.

### Zugriffsebene (nur Einbettungs-Workflows)

Sie können einen von zwei Projekttypen auswählen, wenn Sie die Zugriffsebene einer verbundenen Anwendung konfigurieren. Die Zugriffsebene steuert, welche Inhalte eingebettet werden können.

- **Alle Projekte:** Diese Option ermöglicht das Einbetten der Inhalte in allen Projekten.
- **Nur ein Projekt:** Diese Option ermöglicht nur das Einbetten der Inhalte im angegebenen Projekt. Wenn das angegebene Projekt verschachtelte Projekte enthält, ist das Einbetten von Inhalten in diese verschachtelten Projekte nicht aktiviert.

**Über mehrere Projekte**

Seit Februar 2024 (Tableau 2024.1) können Sie den Inhalt in mehreren Projekten für eine verbundene Anwendung nur mithilfe der Tableau-REST API aktivieren. Zum Angeben der Projekte verwenden Sie die „Projekt-IDs“ in entweder der Methode [Erstellen einer verbundenen App](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_connected_app.htm#create_connectedapp) oder [Aktualisieren einer verbundenen App](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_connected_app.htm#update_connectedapp).

**Hinweis:** Wenn für Ihre verbundene App mehrere Projekte konfiguriert sind, zeigt Tableau als Zugriffsebene der verbundenen App **Mehrere Projekte** an. Wenn Sie entweder Nur ein Projekt oder Alle Projekte auswählen und die verbundene App aktualisieren, wird die Option „Mehrere Projekte“ nicht mehr angezeigt. Wenn Sie die verbundene App wieder für mehrere Projekte konfigurieren möchten, müssen Sie die REST API verwenden.

### Regeln für die Domänenzulassungsliste (nur beim Einbetten von Workflows)

Mit der Domänenzulassungsliste der verbundenen App können Sie den Zugriff auf eingebettete Tableau-Inhalte auf alle Domänen oder einige Domänen beschränken oder einige Domänen ausschließen oder alle Domänen blockieren.

**Wichtig:** Zur Sicherheit empfehlen wir als Best Practice die Verwendung der Domänen-Zulassungsliste, um sicherzustellen, dass Tableau-Inhalte nur an Stellen eingebettet werden, die Sie erlauben.

#### Domänenoptionen

Sie können eine von zwei Optionen wählen, wenn Sie die Domänenzulassungsliste einer verbundenen App konfigurieren:

- **Alle Domänen:** Als Standardoption ermöglicht diese Option den uneingeschränkten Zugriff auf eingebettete Inhalte.
- **Nur bestimmte Domänen:** Mit dieser Option können Sie den Zugriff auf eingebettete Inhalte einschränken. Wenn Sie diese Option verwenden, befolgen Sie die Formatierungsregeln, die im folgenden Abschnitt [Domänenformatierung](#domain_formatting) angegeben sind.

#### Domänenformatierung

In das Textfeld für die Domänenzulassungsliste können Sie eine oder mehrere Domänen unter Verwendung der nachstehenden Formatierungsbeispiele eingeben.

**Hinweis:** Die Regeln für die Domänenformatierung gelten auch bei der Verwendung der [Methoden für verbundene Apps](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_connected_app.htm) in der Tableau REST API.

Hier sind einige Formatierungsbeispiele, die auf gängigen Szenarien basieren:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Spezifizieren von ...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beispiel</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Einbettungszugriff</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domänenbereich</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Eingebettete Inhalte sind von allen Subdomänen unter myco.com zugänglich.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle Ports</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Eingebettete Inhalte sind von allen Ports unter myco.com zugänglich.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Spezifischer Port</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Eingebettete Inhalte sind nur vom Port&nbsp;8080 unter myco.com zugänglich.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mehrere diskrete Domänen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Die eingebetteten Inhalte sind von allen drei Domänen aus zugänglich.</p><p><b>Hinweis:</b> Wenn Sie mehrere Domänen angeben, geben Sie jede Domäne in einer neuen Zeile ein oder trennen Sie die Domänen durch ein Leerzeichen. Für die REST-API müssen Domänen durch ein Leerzeichen getrennt werden.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nur sicherer Datenverkehr</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Eingebettete Inhalte sind unabhängig von der Domäne sicher zugänglich.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sicherer Datenverkehr zu allen Ports für einen Bereich von Domänen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://*myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Eingebettete Inhalte sind von allen Ports in allen Subdomänen unter myco.com sicher zugänglich.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Keine Domänen</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[no domains]</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Der Zugriff auf eingebettete Inhalte ist gesperrt.</td></tr></tbody></table>

### Bekannte Probleme (nur Einbettungs-Workflows)

Bei der Verwendung von verbundenen Apps gibt es einige bekannte Probleme, die in einer zukünftigen Version behoben werden.

- **Symbolleistenfeatures:** Wenn für eingebettete Inhalte der Symbolleistenparameter definiert ist, funktionieren manche Symbolleistenfeatures nicht. Um dieses Problem zu umgehen, empfehlen wir Ihnen, den Symbolleistenparameter (wie im folgenden Beispiel gezeigt) auszublenden.
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Veröffentlichte Datenquellen:** Veröffentlichte Datenquellen, für die festgelegt ist, dass Benutzer Datenbankanmeldeinformationen eingeben müssen, werden nicht angezeigt. Um dieses Problem zu umgehen, empfehlen wir, dass Datenquellenbesitzer stattdessen ihre eigenen Datenbankanmeldeinformationen einbetten (sofern möglich).

- **"Frag die Daten"-Objekte in eingebetteten Dashboards:** "Frag die Daten"-Objekte in eingebetteten Dashboards werden nicht geladen. (Im Februar 2024 (Tableau 2024.1) wurde „Frag die Daten“ (Ask Data) von Tableau eingestellt.)
- **Metriken und Domain-Zulassungslisten:** Eingebettete Metrikansichten werden trotz Zugriffsbeschränkungen angezeigt, die möglicherweise in den Domain-Zulassungslisten der verbundenen Apps angegeben sind. **Hinweis:** Metrikdaten, auf die über Symbolleisten eingebetteter Ansichten zugegriffen wird, funktionieren wie erwartet. (In Oktober 2023 (Tableau 2023.3) hat Tableau die Möglichkeit zum Einbetten von Metriken eingestellt.)

## Problembehebung

Weitere Informationen finden Sie unter [Fehlerbehebung bei verbundenen Apps – Direkte Vertrauensstellung](https://help.tableau.com/current/online/de-de/connected_apps_troubleshoot.htm) für Fehler, die möglicherweise mit der verbundenen App zusammenhängen können, und Vorschläge für Schritte zur Fehlerbehebung.