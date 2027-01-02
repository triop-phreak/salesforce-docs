---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9095a7b5c78e7387603eaad5b250b96cf03b6507542426a1a062c8621ad4d308
title: Zugriffsbereiche für verbundene Apps
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/connected_apps_scopes.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/connected_apps_scopes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2687035861ac5296d8c33d67552b9a88a3a5241090fc689863eff4d6b759ff5
description: Reference of access scopes that authorize REST API methods for connected apps via JWT.
---
[Zum Hauptinhalt springen](#main-content)

# Zugriffsbereiche für verbundene Apps

Seit Tableau Server\-Version 2022.3 können Sie mit verbundenen Tableau-Apps über Ihre benutzerdefinierte Anwendung im Namen von Tableau Server\-Benutzern die Tableau-REST API programmgesteuert aufrufen und darauf zugreifen. Der Zugriff auf die REST API wird durch ein JSON Web Token (JWT) ermöglicht, das im Rahmen der anfänglichen Anmeldeanforderung definiert wird. Das JWT muss Bereiche enthalten, die die REST API-Methoden definieren, die für Ihre benutzerdefinierte Anwendung und deren Benutzer über die verbundene App verfügbar sind.

Den Zugriff auf die REST API mithilfe verbundener Apps autorisieren Sie aus den folgenden Gründen:

- Erhöhte Sicherheit – die Verwendung eines JWT als Bearer-Token ist von Natur aus sicherer als das Speichern und Verwalten von Admin-Benutzerkennwörtern über .env-Dateien in Tresoren
- Steigerung der Effizienz – Die Verwendung eines JWT als Trägertoken ermöglicht einen vereinfachten Identitätswechsel mit einer einzigen Anfrage an den Anmeldungsendpunkt anstelle von zwei Anfragen.
- Erweiterung und Automatisierung komplexer Tableau-Integrationen und Backend-Abfragen – Dazu gehören zum Beispiel das dynamische Abrufen von Inhalten und erweitertes Filtern.

## Bereichs-Aktionen

Verbundene Apps verwenden Bereiche, die Zugriff auf Aktionen für Inhalte oder administrative Aktion über die [REST API-Methoden, die JWT-Autorisierung unterstützen](#scopes) (siehe unten). Ein Bereich ist eine durch Doppelpunkte unterteilte Zeichenfolge, die mit dem Namespace `tableau` beginnt, gefolgt von der Tableau-Ressource, auf die Zugriff gewährt wird (z. B. `datasources`), und am Schluss ist die Aktion aufgeführt, die für die Ressource erlaubt ist (z. B. `update`).

Zu den Aktionen, die ein Bereich ausführen kann, gehören:

- `create`
- `read`
- `run`
- `update`
- `download`
- `delete`

Ein Bereich, der es Ihrer benutzerdefinierten Anwendung ermöglicht, die [Update Data Source](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_data_sources.htm#update_data_source)\-Methode aufzurufen, würde zum Beispiel so aussehen: `tableau:datasources:update`

## Typen von Bereichen

Welche Art von Bereich Sie verwenden, hängt von den Inhalten oder administrativen Aktionen ab, die Sie aktivieren möchten. Bereiche fallen im Allgemeinen in einen der folgenden Typen: Inhalt gelesen, individuell, Platzhalter und kategorieübergreifend.

- Inhaltslesebereich **:** Der Inhaltslesebereich, `tableau:content:read`, aktiviert unterstützte GET-Methoden für Tableau-Inhalte. Wenn Sie diesen Bereich verwenden, aktivieren Sie Aktionen in allen REST-API-Kategorien. Genauer gesagt aktivieren Sie mit diesem Bereich GET-Methoden für Datenquellen, Metriken, Ansichten, Arbeitsmappen, Projekte und Websites. SeitTableau Server 2023.3 geben Sie diesen Bereich auch in einem JWT an, das zum Erstellen eines Anmeldeinformationstokens zur Verwendung mit der [Metadaten-API](https://help.tableau.com/current/api/metadata_api/de-de/docs/meta_api_auth.html) verwendet wird. Seit Tableau Server 2025.1 geben Sie diesen Bereich auch in einem JWT an, das zum Erstellen eines Anmeldeinformationstokens zur Verwendung mit dem [VizQL Datendiens](https://help.tableau.com/current/api/vizql-data-service/de-de/index.html) verwendet wird.
    
    **Hinweis:** Um GET-Methoden für administrative Aktionen wie Benutzer und Gruppen zu aktivieren, können Sie ihre individuellen Geltungsbereiche verwenden.
- **Individuelle Geltungsbereiche:** Um unterstützte Inhalte und Verwaltungsaktionen zu aktivieren, können Sie ihre individuellen Geltungsbereiche verwenden. Ein individueller Geltungsbereich ist im Allgemeinen einer einzelnen Methode und REST-API-Kategorie zugeordnet.
    
    Beispiele:
    
    - Um die Aktion zum Veröffentlichen oder Aktualisieren einer Datenquelle zu aktivieren, können Sie den individuellen Geltungsbereich `tableau:datasources:create` oder `tableau:datasources:update` verwenden.
    - Für administrative Aktionen wie das Hinzufügen oder Entfernen von Benutzern können Sie die den individuellen Geltungsbereich `tableau:users:create` oder `tableau:users:delete` verwenden
    
    **Hinweis:** Es gibt einige einzelne Bereiche, die Aktionen über REST-API-Kategorien hinweg ermöglichen können. Zum Beispiel ermöglicht `tableau:views:download` Aktionen in den REST-API-Kategorien zum Anzeigen von Daten und Arbeitsmappen.
- **[Platzhalterbereiche:](#wildcard)** Für bestimmte Bereiche können Sie die Aktion durch das Platzhalterzeichen (\*) ersetzen, um unterstützte Aktionen innerhalb einer bestimmten REST-API-Kategorie zu aktivieren.
    
    Beispiele:
    
    - Sie können den Platzhalterbereich `tableau:projects:*` dazu benutzen, die Aktionen zum Erstellen, Löschen und Aktualisieren in der REST-API-Kategorie des Projekts zu aktivieren.
    - Sie können den Platzhalterbereich `tableau:users:*` dazu benutzen, die Aktionen zum Abfragen/Auflisten, Hinzufügen, Löschen und Aktualisieren in der REST-API-Kategorie für Benutzer zu aktivieren.
    - Sie können den Platzhalterbereich `tableau:tasks:*` dazu benutzen, die Aktionen zum Abfragen/Auflisten, Hinzufügen, Löschen, Aktualisieren und Ausführen der REST-API-Kategorien für Extrakte und Abonnements zu aktivieren. Darüber hinaus ermöglicht dieser Bereich die Aktualisierung der Datenquelle (sofern es sich um einen Extrakt handelt) und die Aktualisierung der Arbeitsmappe.
- **[Kategorieübergreifende Bereiche:](#cross)** Zusätzlich zum Inhaltslesebereich gibt es einige zusätzliche Bereiche, die, wenn sie verwendet werden, unterstützte Aktionen über verschiedene REST-API-Kategorien hinweg ermöglichen.
    
    Beispiele:
    
    - Bei Verwendung des Bereichs `tableau:tasks:run` aktivieren Sie Aktionen in den REST-API-Kategorien für Datenquellen und Arbeitsmappen.
    - Oder bei Verwendung des Bereichs `tableau:views:download` aktivieren Sie Aktionen in den REST-API-Kategorien für die Anzeige von Daten und Arbeitsmappen.
    - Bei Verwendung von Berechtigungsbereichen wie`tableau:permissions:update` oder`tableau:permissions:delete` aktivieren Sie Aktionen in den REST-API-Kategorien für Datenquellen, Arbeitsmappen und Projekte.

## Zusammenfassung zur Autorisierung von Zugriff mithilfe der REST API

In der folgenden Liste sind die Schritte zusammengefasst, mit denen der Zugriff auf die REST API über ein JWT angefordert wird:

1. **Erstellen Sie eine verbundene App** auf eine der folgenden Weisen:
    - [Konfigurieren von verbundenen Apps mit direkter Vertrauensstellung](https://help.tableau.com/current/server-linux/de-de/connected_apps_direct.htm)
    - [Konfigurieren von verbundenen Apps mit OAuth 2.0-Vertrauensstellung](https://help.tableau.com/current/server-linux/de-de/connected_apps_eas.htm)
2. **Generieren eines gültigen JWTs** – Ihre benutzerdefinierte App generiert zur Laufzeit ein gültiges JWT, das mit den von Ihnen eingetragenen Bereichen konfiguriert ist.
3. **Stellen einer [Anmeldeanforderung](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_authentication.htm#sign_in)** – Ihre benutzerdefinierte Anwendung stellt mit dem JWT eine Anmeldeanforderung, damit ein Tableau-Zugangstoken und eine Site-ID (LUID) zurückgegeben wird.
4. **Verwenden des Tableau-Zugangstokens in nachfolgenden Anforderungen** – In darauf folgenden REST API-Aufrufen verwenden Sie 1.) das Tableau-Zugangstoken als Headerwert für [`X-Tableau-Auth`](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#using_auth_token) und 2.) die Site-ID (LUID) im Anforderungs-URI.

### Beispiel

Sie erstellen eine verbundene App mittels direkter Vertrauensstellung. Bei direkter Vertrauensstellung generiert Ihre benutzerdefinierte App, die die REST API aufruft, ein gültiges JWT unter Verwendung der Client-ID und des geheimen Clientschlüssels, die von der verbundenen App generiert wurden.

**Bereiche im JWT**

Um Zugriff auf die REST API erfolgreich zu autorisieren, muss das JWT auch die Bereiche enthalten, die die REST API-Funktionen definieren. Um beispielsweise verschiedene datenquellenbezogene Methoden zu aktivieren, könnten Sie die folgenden Bereiche in das JWT aufnehmen:

`"tableau:content:read","tableau:datasources:create","tableau:datasources:update","tableau:datasources:download","tableau:tasks:run"`

Oder

`"tableau:content:read","tableau:datasources:*","tableau:tasks:run"`

**Hinweis:** Werte müssen als ein Listentyp übergeben werden.

**Anmeldeanforderungs-URI**

Um die REST API aufzurufen, muss Ihre benutzerdefinierte Anwendung zuerst eine Anmeldeanforderung stellen, damit ein Tableau-Anmeldeinformationen-Token generiert wird.

```
POST https://myco/api/3.17/auth/signin
```

**Anforderungstext**

Um REST API-Zugriff mithilfe eines JWT zu autorisieren, muss der Textteil der Anmeldeanforderung das gültige JWT enthalten, wie im folgenden Beispiel gezeigt.

```
<tsRequest>
   <credentials jwt="eyJpc3MiOiI4ZTFiNzE3Mi0zOWMzLTRhMzItODg3ZS1mYzJiNDExOWY1NmQiLCJhbGciOiJIUzI1NiIsImtpZCI6ImIwMTE1YmY5LTNhNGItNGM5MS1iMDA5LWNmMGMxNzBiMWE1NiJ9.eyJhdWQiOiJ0YWJsZWF1Iiwic3ViIjoicm1vaGFuQHRhYmxlYXUuY29tIiwic2NwIjpbInRhYmxlYXU6c2l0ZXM6cmVhZCJdLCJpc3MiOiI4ZTFiNzE3Mi0zOWMzLTRhMzItODg3ZS1mYzJiNDExOWY1NmQiLCJleHAiOjE2NDg2Njg0MzksImp0aSI6IjY1ZWFmMmYxLTNmZTgtNDc5Ny1hZmRiLTMyODMzZDVmZGJkYSJ9.mUv2o4gtBTrMVLEXY5XTpzDQTGvfE2LGi-3O2vdGfT8">
    <site contentUrl="mycodotcom"/>
   </credentials>
</tsRequest>
```

**Antworttext**

Die Anmeldeanforderung erzeugt den folgenden Antworttext, der das Tableau-Anmeldeinformationen-Token enthält.

```
<tsResponse>
   <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
    <site id="9a8b7c6d5-e4f3-a2b1-c0d9-e8f7a6b5c4d" contentUrl=""/>
    <user id="9f9e9d9c-8b8a-8f8e-7d7c-7b7a6f6d6e6d" />
   </credentials>
</tsResponse>
```

Nachdem das Tableau-Anmeldeinformationen-Token generiert wurde, fügen Sie es dem Header aller nachfolgenden REST API-Anforderungen hinzu.

**Header**

X-Tableau-Auth:12ab34cd56ef78ab90cd12ef34ab56cd

Alle nachfolgenden REST API-Anforderungen, die das Tableau-Zugangstoken verwenden, werden dann durch die Bereiche im JWT begrenzt.

## REST API-Methoden, die JWT-Autorisierung unterstützen

Bereiche für verbundene Apps gewähren Ihrer benutzerdefinierten Anwendung im Namen der Benutzer Zugriff auf Tableau REST API-Funktionen

### So finden Sie Bereiche

Den erforderlichen Umfang für eine JWT-unterstützte Methode finden Sie in ihrem Eigenschaftenblock in der [Tableau REST API-Hilfe](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api.htm). Wenn ein Bereich nicht im Eigenschaftenblock der Methode aufgeführt ist, kann der Zugriff auf diese Methode nicht durch ein JWT gesteuert werden.

Ein Bereich, der es Ihnen beispielsweise ermöglicht, die [Abfrage-Site-Methode](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_site.htm#query_site) in der Tableau-REST-API aufzurufen, ist `tableau:sites:read`.

**Hinweise:**

- Beide Methoden zum [Anmelden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_authentication.htm#sign_in) und [Abmelden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_authentication.htm#sign_out) werden von der JWT-Autorisierung unterstützt, erfordern jedoch seit Tableau Server 2023.3 nicht die Verwendung von Bereichen.
- Informationen zu Bereichen, die von der Embedding-API v3 unterstützt werden, finden Sie an einer der folgenden beiden Stellen:
    - [Konfigurieren von verbundenen Apps mit direkter Vertrauensstellung](https://help.tableau.com/current/server-linux/de-de/connected_apps_direct.htm)
    - [Konfigurieren von verbundenen Apps mit OAuth 2.0-Vertrauensstellung](https://help.tableau.com/current/server-linux/de-de/connected_apps_eas.htm)
- Ab Tableau Server 2025.3 unterstützt eine Teilmenge der aufgelisteten Bereiche auch die REST-API-Autorisierung über Unified Access Tokens (UATs). Das bedeutet, dass verbundene Apps und UAT-Bereiche identisch sind.

### Bereichtypen

#### Über Platzhalter(\*)-Bereiche

Platzhalterbereiche verwenden das Platzhalterzeichen (\*) anstelle einer bestimmten Aktion, um mehrere unterstützte Aktionen innerhalb einer bestimmten Tableau REST-API-Kategorie zu ermöglichen.

#### Beispiele

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 25%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 75%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Bereich</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Methoden aktiviert</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:datasources:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ermöglicht Methoden zum Erstellen, Aktualisieren und Aktualisieren der Verbindung von Datenquellen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:metrics:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ermöglicht das Abfragen, Aktualisieren und Löschen von Metrikaktionen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:workbooks:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aktiviert Aktionen zum Veröffentlichen, Aktualisieren, Herunterladen und zur Vorschau von Bildarbeitsmappen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:groups:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aktiviert Aktionen zum Erstellen, Abfragen, Aktualisieren und Löschen von Gruppen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:projects:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aktiviert die Methoden zum Erstellen, Löschen und Aktualisieren von Projekten.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:users:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aktiviert die Methoden zum Abrufen/Auflisten, Hinzufügen, Löschen und Aktualisieren von Benutzern.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tableau:tasks:*</code><p><b>Hinweis:</b> Dieser Geltungsbereich ist auch kategorieübergreifend.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ermöglicht Methoden zum Abrufen/Auflisten, Hinzufügen, Löschen, Aktualisieren und Ausführen für Extrakte und Abonnementaufgaben.<p>Aktiviert Aktualisierungsmethoden für Datenquellen für Arbeitsmappen.</p></td></tr></tbody></table>

#### Über kategorieübergreifende Bereiche

Kategorieübergreifende Bereiche ermöglichen mehrere unterstützte Aktionen über mehrere Tableau REST-API-Kategorien hinweg.

#### Beispiele

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 25%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 75%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Bereich</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Methoden aktiviert</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:content:read</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ermöglicht Lese-/Auflistungsmethoden für Tableau-Inhalte, einschließlich Datenquellen, Metriken, Ansichten, Arbeitsmappen, Projekte und Websites.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:tasks:run</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aktiviert Ausführungsmethoden für Datenquellen, Arbeitsmappen und Extrakte.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:views:download</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ermöglicht Download-Methoden für Ansichtsdaten und Arbeitsmappen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tableau:tasks:*</code><p><b>Hinweis:</b> Dieser Bereich ist auch ein Platzhalter.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ermöglicht Methoden zum Abrufen/Auflisten, Hinzufügen, Löschen, Aktualisieren und Ausführen für Extrakte und Abonnementaufgaben.<p>Aktiviert Aktualisierungsmethoden für Datenquellen für Arbeitsmappen.</p></td></tr></tbody></table>

## Fehlerbehebung für Bereiche

### 401001 - Anmeldefehler

Wenn der Fehler 401001 auftritt, wird an den **Anmelde**\-Antworttext einer der folgenden zusätzlichen spezifischen Fehlercodes für verbundene Apps angehängt: 16, 10084 oder 10085.

Im folgenden Antworttext ist beispielsweise "10084" der Fehlercode für verbundene Apps, den Sie verwenden können, um Probleme bei der Anmeldung bei Tableau Server unter Verwendung eines JWT für die REST-API-Autorisierung zu beheben.

<error code="401001">  
  "summary": "Signin Error",
  "detail": "Error signing in to Tableau Cloud (10084)"
</error>

Informationen zur Behebung des Problems finden Sie in der Beschreibung des entsprechenden Fehlercodes und seiner möglichen Ursachen.

- **16: Benutzer konnte nicht gefunden werden** – Dieser Fehler kann auftreten, weil die falsche "`sub`" (Benutzername) angegeben wurde

- **10084: Zugangstoken konnte nicht geparst werden** – Dieser Fehler kann aus folgenden Gründen auftreten:
    
    - Das JWT ist ungültig oder es ist ein unerwartetes Problem aufgetreten
    - Falsches "`aud`" (Publikum) wurde angegeben
    - Bei direktem Vertrauen gab es ein Problem beim Signieren des Geheimnisses
- **10085: Geheimnis zum Verifizieren der Signatur für die Client-ID konnte nicht abgerufen werden** – Dieser Fehler kann aus folgenden Gründen auftreten:
    
    - Falsche Client-ID in "`iss`" angegeben
    - Für direktes Vertrauen wurde eine falsche "`kid`" (geheime ID) angegeben
    - Für EAS können Schlüssel nicht von der JWKSource abgerufen werden

### 401002 – Fehler wegen nicht autorisiertem Zugriff

Wenn der Fehler 401002 auftritt und Sie bestätigt haben, dass Sie über die erforderlichen Berechtigungen zum Stellen der Anforderung verfügen, stellen Sie sicher, dass der im JWT enthaltene Bereich korrekt ist und mit der Anforderung übereinstimmt, die Sie zu stellen versuchen. Eine Liste der Endpunkte und unterstützten Bereiche finden Sie im Abschnitt [REST API-Methoden, die JWT-Autorisierung unterstützen](#scopes) oben.