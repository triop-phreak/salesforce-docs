---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dd56e48dccc1864e1033a933e6b56574b5f5aaac48c5ac9d77e420cebcc9cc1
title: Benutzerfunktionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0091a62d4e91757e582e277cfecffc05701ba65eec20a5e28367957819446e7d
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Benutzerfunktionen

In diesem Artikel werden Benutzerfunktionen und deren Verwendung in Tableau vorgestellt. Außerdem wird das Erstellen einer Benutzerberechnung anhand eines Beispiels dargestellt.

## Warum werden Benutzerfunktionen verwendet?

Benutzerfunktionen können zum Erstellen von Benutzerfiltern oder Sicherheitsfiltern auf Zeilenebene verwendet werden, die Visualisierungen beeinflussen, die in Tableau Server oder Tableau Cloud veröffentlicht werden, sodass nur bestimmte Personen Ihre Visualisierung sehen können.

Wenn Sie beispielsweise eine in Tableau Server oder Tableau Cloud veröffentlichte Visualisierung haben, die die Vertriebsperformance von jedem Mitarbeiter in Ihrer Abteilung zeigt, möchten Sie unter Umständen, dass die Mitarbeiter nur ihre eigenen Umsatzzahlen sehen können, wenn sie diese Visualisierung aufrufen.

In diesem Fall können Sie die Funktion ISMEMBEROF verwenden, um ein Feld zu erstellen, das "true" zurückgibt, wenn der Benutzername der beim Server angemeldeten Person ein Mitglied einer bestimmten Gruppe (auf dem Server) ist, wie z. B. der Gruppe "Manager". Wenn Sie dann die Ansicht mithilfe dieses berechneten Felds filtern, können nur Personen, die Mitglied dieser Gruppe sind, die Daten sehen.

Die Berechnung sieht in diesem Fall in etwa wie folgt aus:

ISMEMBEROF('Managers')

Hinweis: Wenn Ihre Gruppen- oder Benutzernamen nichtalphanumerische Zeichen enthalten, müssen Sie bei der Verwendung der nachstehend aufgeführten Funktionen die HTML-URL-Codierung für die Sonderzeichen verwenden.

Einige Sonderzeichen sind ohne HTML-URL-Kodierung zulässig, z. B. Unterstriche, Klammern und Ausrufezeichen. `_ ( ) !` Viele andere Zeichen müssen kodiert werden.

Die Funktion `ISMEMBEROF("USERS+")` muss beispielsweise als `ISMEMBEROF("USERS%2B")` geschrieben werden, weil das "%2B" die HTML-URL-Codierung für das Symbol "+" ist. Informationen zur HTML-URL-Codierung finden Sie unter [HTML-URL-Codierungsreferenz](https://www.w3schools.com/tags/ref_urlencode.asp) auf der W3schools-Webentwickler-Site.

### Benutzerattributfunktionen zur Steuerung und Anpassung des Datenzugriffs

Unter den Benutzerfunktionen in Tableau gibt es eine Untergruppe von Funktionen, die als Benutzerattributfunktionen bezeichnet werden. Mit ihnen können abhängig von der Person, die auf Inhalte zugreift, Inhalte ein- oder ausgeblendet werden. Damit die Benutzerattributfunktionen verfügbar sind, müssen während des Authentifizierungsworkflows Benutzerattribute zur Laufzeit an Tableau übermittelt werden.

Überlegungen bei der Dokumenterstellung:

- Benutzerattributfunktionen können in Inhalte eingefügt werden, die in Tableau Desktop, Tableau Cloud oder Tableau Server erstellt werden.
- Benutzerattributfunktionen in Inhalten, auf die über OIDC- oder SAML-SSO-Workflows zugegriffen wird, werden nur in Tableau Cloud und Tableau Server unterstützt.
- Eine Vorschau der Inhalte mit diesen Funktionen ist nicht verfügbar, wenn das Erstellen in Tableau Desktop oder Tableau Server erfolgt. Benutzerattributfunktionen geben NULL- oder FALSE-Werte zurück. Um sicherzustellen, dass Benutzerattributfunktionen wie erwartet funktionieren, empfehlen wir, den Inhalt zu überprüfen, nachdem er verfügbar gemacht wurde. Weitere Informationen über Workflows, die diese Benutzerfunktionen enthalten, finden Sie in der Hilfe zur [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html) sowie den Tableau Cloud-Themen zu [OIDC](https://help.tableau.com/current/online/de-de/openid_auth_server_config.htm#user_attributes) oder [SAML](https://help.tableau.com/current/online/de-de/saml_config_site.htm#user_attributes) oder in den Tableau Server-Themen zu [OIDC](https://help.tableau.com/current/server/de-de/openid_auth_requirements.htm#user_attributes) oder [SAML](https://help.tableau.com/current/server/de-de/config_saml.htm#user_attributes).
- Benutzerattributfunktionen können nicht in Workflows verwendet werden, die auf Tableau Bridge basieren.

#### Workflow 1: Einbetten von Workflows (JWT und mit Tableau verbundene Apps oder Unified Access Tokens)

Benutzerattributfunktionen (USERATTRIBUTE und USERATTRIBUTEINCLUDES) in eingebetteten Inhalten können aktiviert werden, indem Benutzerattribute in einem JSON-Webtoken (JWT) übergeben werden, und zwar durch:

- [Mit Tableau verbundenen Apps](https://help.tableau.com/current/online/de-de/connected_apps.htm) in Tableau Cloud
- [Mit Tableau verbundenen Apps](https://help.tableau.com/current/online/de-de/connected_apps.htm) auf Tableau Server 2025.1 und höher
- [Unified Access Tokens](https://help.tableau.com/current/api/cloud-manager/de-de/docs/unified_access_tokens.html) (UATs) in Tableau Cloud ab Dezember 2025

Wenn Benutzerattribute aus JWT übergeben werden, kann mit eingebetteten Inhalten, die mit diesen Funktionen erstellt wurden, gesteuert und festgelegt werden, welche Daten den Benutzern angezeigt werden.

**Hinweise:**

- Überprüfen Sie, ob in der Hilfe zu [Embedding API v3](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html#known-issues) _Bekannte Probleme_ und _Einschränkungen_ aufgeführt sind, die Ihren Workflow beeinträchtigen könnten.
- Damit das Benutzerattribut funktioniert, ist Folgendes notwendig:
    
    - In Tableau Cloud muss der Site-Administrator 1.) die Einstellung Benutzerzugriff in Authentifizierungsworkflows steuern aktivieren, 2.) die verbundene App bzw. das Unified Access Token mit den Anspruchswerten der Benutzerattribute im JWT konfigurieren, und 3.) muss der Inhaltsautor eine Benutzerattributfunktion (USERATTRIBUTE oder USERATTRIBUTEINCLUDES) erstellen.
    - In Tableau Server muss der Server-Administrator 1.) die Benutzerattributfunktion über die Methode [Site aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_site.htm#update_site) mithilfe der Tableau REST-API aktivieren und optional die TSM-Option [features.VizDataServiceClientEnable](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm#uaf) aktivieren, 2.) die verbundene App mit den Anspruchswerten des Benutzerattributs im JWT konfigurieren, und 3.) muss der Inhaltsautor eine [Benutzerattributfunktion](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm#user_attributes) erstellen.
        
        Weitere Informationen finden Sie unter [Anpassen und Steuern des Datenzugriffs mithilfe von Benutzerattributen](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html) in der Hilfe zur Tableau Embedding API v3.

#### Workflow 2: Inhalts-Workflows mit direkter SAML- oder OIDC-Anmeldung

Zusätzlich zu dem oben beschriebenen Einbettungs-Workflow wird das Feature „Benutzerattributfunktionen“ auf weitere Einbettungs- und Nicht-Einbettungs-Workflows ausgebaut. Benutzerattributfunktionen in Inhalten können durch Benutzerattribute aktiviert werden, die in OIDC-Ansprüchen übergeben werden, oder durch SAML-Assertionen, die erfasst werden, wenn sich Benutzer anmelden, um auf die Inhalte zuzugreifen, wenn sie zum Anmelden mittels OIDC- oder SAML-SSO konfiguriert sind. Wenn Attribute aus den Claims oder Assertions übergeben werden, kann mit Inhalten, die mit diesen Funktionen (USERATTRIBUTE und USERATTRIBUTEINCLUDES) erstellt wurden, gesteuert und festgelegt werden, welche Daten den Benutzern angezeigt werden.

**Hinweise:**

- Bekannte Probleme und Einschränkungen, die sich auf Ihren Workflow auswirken könnten, finden Sie in den Tableau Cloud-Themen zu [OIDC](https://help.tableau.com/current/online/de-de/openid_auth_server_config.htm#user_attributes_known_issues) oder [SAML](https://help.tableau.com/current/online/bzw./saml_config_site.htm#user_attributes_known_issues) oder in den Tableau Server-Themen zu [OIDC](https://help.tableau.com/current/server/de-de/openid_auth_requirements.htm#user_attributes) oder [SAML](https://help.tableau.com/current/server/de-de/config_saml.htm#user_attributes) (ab Tableau Server 2026.2).
- Damit das Benutzerattribut funktioniert, muss der Administrator die Benutzerattribute in die OIDC-Ansprüche oder SAML-Assertionen aufnehmen, und der Inhaltsautor muss eine Benutzerattributfunktion (USERATTRIBUTE oder USERATTRIBUTEINCLUDES)erstellen.

## In Tableau verfügbare Benutzerfunktionen

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FULLNAME( )</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td><p>Gibt den vollständigen Namen des aktuellen Benutzers zurück.</p></td></tr><tr><td>Beispiel</td><td><pre>FULLNAME( )</pre><p>Gibt den vollständigen Namen des angemeldeten Benutzers zurück, z.&nbsp;B. "Hamlin Myrer".</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>Wenn der Manager namens Hamlin Myrer angemeldet ist, wird in diesem Beispiel nur dann der Wert "TRUE" zurückgegeben, wenn das Feld "Manager" in der Ansicht ebenfalls "Hamlin Myrer" enthält.</p></td></tr><tr><td>Hinweise</td><td><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: den vollständigen Namen des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den vollständigen lokalen oder Netzwerknamen des Benutzers</li></ul><p><b>Benutzerfilter</b></p><p>Ein berechnetes Feld, das als Filter verwendet wird, z.&nbsp;B. <code>[Username field] = FULLNAME( )</code>, kann als Benutzerfilter eingesetzt werden, der nur die Daten anzeigt, die für die am Server angemeldete Person relevant sind.</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td><p>Gibt <code>TRUE</code> zurück, wenn der vollständige Name des aktuellen Benutzers der angegebene vollständige Name ist. Andernfalls wird <code>FALSE</code> zurückgegeben.</p></td></tr><tr><td>Beispiel</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>Hinweise</td><td><p>Das Argument <code>&lt;"User Full Name"&gt;</code> muss eine literale Zeichenfolge sein, kein Feldwert.</p><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: den vollständigen Namen des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den vollständigen lokalen oder Netzwerknamen des Benutzers</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>Ausgabe</td><td>Boolescher Wert oder Null</td></tr><tr><td>Definition</td><td><p>Gibt <code>TRUE</code> zurück, wenn die Person, die gerade Tableau verwendet, Mitglied einer Gruppe ist, die mit der angegebenen Zeichenfolge übereinstimmt, und <code>FALSE</code>, wenn sie kein Mitglied ist, und <code>NULL</code>, wenn sie nicht angemeldet ist.</p></td></tr><tr><td>Beispiel</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>Hinweise</td><td><p>Das Argument <code>&lt;"Group Full Name"&gt;</code> muss eine literale Zeichenfolge sein, kein Feldwert.</p><p>Wenn der Benutzer in <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> oder <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> angemeldet ist, wird die Gruppenmitgliedschaft durch Tableau-Gruppen bestimmt. Die Funktion gibt "TRUE" zurück, wenn die angegebene Zeichenfolge "Alle Benutzer" lautet.</p><p>Die Funktion <code>ISMEMBEROF( )</code> akzeptiert auch Active Directory-Domänen. Die Active Directory-Domäne muss in der Berechnung mit dem Gruppennamen angegeben werden.</p><p>Wenn die Gruppenzugehörigkeit eines Benutzers geändert wird, wird die Änderung der Daten, die auf der Gruppenzugehörigkeit basieren, in einer Arbeitsmappe oder einer Ansicht mit einer neuen Sitzung wiedergegeben. In der vorhandenen Sitzung werden veraltete Daten angezeigt.</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td>Gibt <code>TRUE</code> zurück, wenn der Benutzername des aktuellen Benutzers dem angegebenen Benutzernamen entspricht. Andernfalls wird <code>FALSE</code> zurückgegeben.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>Hinweise</td><td><p>Das Argument <code>&lt;"username"&gt;</code> muss eine literale Zeichenfolge sein, kein Feldwert.</p><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: den Benutzernamen des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den lokalen oder Netzwerk-Benutzernamen für den Benutzer</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt die Domäne des aktuellen Benutzers zurück.</td></tr><tr><td>Hinweise</td><td><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: die Benutzerdomäne des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: die lokale Domäne, wenn der Benutzer eine Domäne verwendet</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERNAME( )</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt den Benutzernamen des aktuellen Benutzers zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">USERNAME( )</pre><p>Gibt den Benutzernamen des angemeldeten Benutzers zurück, z.&nbsp;B. "hmyrer".</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>Wenn der Manager "hmyrer" angemeldet ist, wird in diesem Beispiel nur dann der Wert "TRUE" zurückgegeben, wenn das Feld "Manager" in der Ansicht ebenfalls "hmyrer" enthält.</p></td></tr><tr><td>Hinweise</td><td><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: den Benutzernamen des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den lokalen oder Netzwerk-Benutzernamen für den Benutzer</li></ul><p><b>Benutzerfilter</b></p><p>Ein berechnetes Feld, das als Filter verwendet wird, z.&nbsp;B. <code>[Username field] = USERNAME( )</code>, kann als Benutzerfilter eingesetzt werden, der nur die Daten anzeigt, die für die am Server angemeldete Person relevant sind.</p></td></tr></tbody></table>

### USERATTRIBUTE

**Hinweis**: Bevor Sie diese Funktion verwenden, informieren Sie sich über die [Benutzerattributfunktionen zur Steuerung und Anpassung des Datenzugriffs](#user_attributes). Weitere Informationen finden Sie je nach Ihrem Workflow unter [Authentifizierung und eingebettete Ansichten](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_auth.html) in der Hilfe zur Embedding API v3, in den [OIDC](https://help.tableau.com/current/online/de-de/openid_auth_server_config.htm#user_attributes)\- oder [SAML](https://help.tableau.com/current/online/de-de/saml_config_site.htm#user_attributes)\-Artikeln von Tableau Cloud oder in den [OIDC](https://help.tableau.com/current/server/de-de/openid_auth_requirements.htm#user_attributes)\- oder [SAML](https://help.tableau.com/current/server/de-de/config_saml.htm#user_attributes)\-Artikeln von Tableau Server.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge oder Null</td></tr><tr><td>Definition</td><td><p>Wenn <code>&lt;'attribute_name'&gt;</code> Teil des an Tableau übergebenen JWT-Webtokens (über verbundene Apps, UAT, OIDC-Claim) oder der SAML-XML-Antwort ist, gibt die Berechnung den ersten Wert von <code>&lt;'attribute_name'&gt;</code> zurück.</p><p>Gibt NULL zurück, wenn <code>&lt;'attribute_name'&gt;</code> nicht vorhanden ist.</p></td></tr><tr><td>Beispiel</td><td><p>Angenommen, „Region“ ist das Benutzerattribut, das in der JWT- oder SAML-Antwort enthalten ist und an Tableau übergeben wird.</p><p>Als Autor der Arbeitsmappe können Sie Ihre Visualisierung so einrichten, dass Daten basierend auf einer bestimmten Region gefiltert werden. In diesem Filter können Sie auf die folgende Berechnung verweisen.</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>Wenn Benutzer&nbsp;2 aus der Region "West" die eingebettete Visualisierung aufruft, zeigt Tableau nur die entsprechenden Daten für die Region "West" an.</p></td></tr><tr><td>Hinweise</td><td>Sie können die Funktion <code>USERATTRIBUTEINCLUDES</code> verwenden, wenn zu erwarten ist, dass <code>&lt;'attribute_name'&gt;</code> mehrere Werte zurückgibt.</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**Hinweis**: Bevor Sie diese Funktion verwenden, informieren Sie sich über die [Benutzerattributfunktionen zur Steuerung und Anpassung des Datenzugriffs](#user_attributes). Weitere Informationen finden Sie je nach Ihrem Workflow unter [Authentifizierung und eingebettete Ansichten](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_auth.html) in der Hilfe zur Embedding API v3, in den [OIDC](https://help.tableau.com/current/online/de-de/openid_auth_server_config.htm#user_attributes)\- oder [SAML](https://help.tableau.com/current/online/de-de/saml_config_site.htm#user_attributes)\-Artikeln von Tableau Cloud oder in den [OIDC](https://help.tableau.com/current/server/de-de/openid_auth_requirements.htm#user_attributes)\- oder [SAML](https://help.tableau.com/current/server/de-de/config_saml.htm#user_attributes)\-Artikeln von Tableau Server.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td><p>Gibt <code>TRUE</code> zurück, wenn beide der folgenden Aussagen zutreffen:</p><ul><li><code>&lt;'attribute_name'&gt;</code> ist Teil der Antwort von JWT (über eine verbundene App, UAT, OIDC-Anspruch) oder SAML XML, die an Tableau übergeben wird</li><li>Einer der <code>&lt;'attribute_name'&gt;</code>-Werte ist gleich <code>&lt;'expected_value'&gt;</code>.</li></ul><p>Andernfalls wird <code>FALSE</code> zurückgegeben.</p></td></tr><tr><td>Beispiel</td><td><p>Angenommen, „Region“ ist das Benutzerattribut, das in der JWT- oder SAML-Antwort enthalten ist und an Tableau übergeben wird.</p><p>Als Autor der Arbeitsmappe können Sie Ihre Visualisierung so einrichten, dass Daten basierend auf einer bestimmten Region gefiltert werden. In diesem Filter können Sie auf die folgende Berechnung verweisen.</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>Wenn Benutzer&nbsp;2 aus der Region "West" auf die eingebettete Visualisierung zugreift, prüft Tableau, ob das Benutzerattribut "Region" mit einem der Feldwerte "[Region]" übereinstimmt. Wenn ja, zeigt die Visualisierung die entsprechenden Daten an.</p><p>Wenn Benutzer&nbsp;3 aus der Region "Nord" auf dieselbe Visualisierung zugreift, werden keine Daten angezeigt, da es keine Übereinstimmung mit [Region]-Feldwerten gibt.</p></td></tr></tbody></table>

## Erstellen einer Benutzerberechnung

Benutzerberechnungen arbeiten direkt mit den Benutzern und Gruppen, die Sie in Tableau Server oder Tableau Cloud eingerichtet haben. Sie können Benutzerberechnungen erstellen, die Sie als Filter verwenden, damit Benutzer nur die für sie relevanten Daten sehen können.

Wenn Sie beispielsweise eine Kartenvisualisierung wie die folgende haben, die die Vertriebsdaten von 48 US-Staaten anzeigt, können Sie eine Benutzerberechtigung erstellen, um nur die Teile der Karte anzuzeigen, die für den jeweiligen Benutzer relevant sind, wie z. B. die Daten, die relevant sind für einen Regionalmanager, im Gegensatz zu den Daten für einen bundesweit agierenden Manager. (Ein national agierender Manager sollte in der Lage sein, die Daten für das ganze Land zu sehen, während ein Regionalmanager nur die Daten für die von ihm verwaltete Region sehen sollte.)

Wenn sich ein bundesweit agierender Manager anmeldet, sollte er die folgende Visualisierung sehen:

![Eine ausgefüllte Karte der Vereinigten Staaten zeigt den Gesamtumsatz nach Regionen.](/tableau/current/de-de/pro/desktop/de-de/Img/userfunctions1.png)

Wenn sich ein Regionalmanager für die westliche Region anmeldet, sollte er nur die Umsätze dieser Region sehen:

![Eine farbcodierte Karte des Westens der Vereinigten Staaten, wobei Kalifornien mit dem höchsten Verkaufsvolumen hervorsticht.](/tableau/current/de-de/pro/desktop/de-de/Img/userfunctions2.png)

Führen Sie die nachfolgenden Schritte aus, um eine Benutzerfunktion zu erstellen, die Ergebnisse wie in diesem Beispiel liefert.

### Voraussetzungen

Um die Schritte in diesem Beispiel ausführen zu können, müssen Sie auf Tableau Server oder Tableau Cloud zugreifen können. Sie müssen ein Server- oder Site-Administrator sein.

### Schritt 1: Erstellen von Benutzern und Gruppen

1. Melden Sie sich bei Tableau Server oder Tableau Cloud an.
2. Fügen Sie in Tableau Server oder Tableau Cloud die folgenden Benutzer hinzu:
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    Weitere Informationen finden Sie unter [Hinzufügen von Benutzern zu einer Site](http://onlinehelp.tableau.com/current/server/de-de/sites_addusers.htm) in der Tableau Server-Hilfe.
3. Erstellen Sie eine neue Gruppe mit dem Namen **Bundesweit agierende Manager**.
    
    Weitere Informationen finden Sie unter [Erstellen einer lokalen Gruppe](http://onlinehelp.tableau.com/current/server/de-de/groups_create_local.htm) in der Tableau Server-Hilfe.
4. Fügen Sie sich selbst der Gruppe "Bundesweit agierende Manager" hinzu.
    
    Weitere Informationen finden Sie unter [Hinzufügen von Benutzern zu einer Gruppe](http://onlinehelp.tableau.com/current/server/de-de/users_add_group.htm) in der Tableau Server-Hilfe.

### Schritt 2: Erstellen der Visualisierung

1. Öffnen Sie Tableau Desktop und stellen Sie eine Verbindung zur standardmäßig in Tableau enthaltenen Datenquelle **Beispiel – Superstore** her.
2. Klicken Sie in der unteren linken Ecke des Arbeitsbereichs auf die Registerkarte "Datenquelle".
3. Ziehen Sie das Blatt "Person" aus dem Bereich "Verbindungen" links auf der Seite "Datenquelle" in den Verknüpfungsbereich.
4. Klicken Sie auf das Symbol "Verknüpfen" und wählen Sie die Option Links aus.
    
    ![Erstellen Sie eine Verknüpfung nach links.](/tableau/current/de-de/pro/desktop/de-de/Img/user_functions1.gif)
5. Navigieren Sie zu einem neuen Arbeitsblatt.
6. Doppelklicken Sie im Bereich **Daten** unter "Dimensionen" auf State (Bundesland/Kanton).
    
    Es wird eine Kartenansicht erstellt.
7. Ziehen Sie den Wert Umsatz aus dem Bereich **Daten** unter "Kennzahlen" in den Bereich Farbe auf der Karte "Markierungen".
8. Wählen Sie das Feld „Längengrad“ im Spalten-Container aus und halten Sie die Strg-Taste (Command bei einem Mac) auf Ihrer Tastatur gedrückt, um es zu kopieren. Ziehen Sie die Kopie rechts neben das Original im Spalten-Container.
    
    ![Erstellen Sie eine zweiachsige Karte Tableau.](/tableau/current/de-de/pro/desktop/de-de/Img/user_functions2.gif)
9. Klicken Sie auf der Karte "Markierungen" auf die zweite Registerkarte **Längengrad**.
10. Ziehen Sie den Wert Region aus dem Bereich **Daten** in den Bereich Farbe auf der Karte "Markierungen".
    
    Die Kartenansicht auf der rechten Seite wird aktualisiert und zeigt die neuen Farben an.
    
    ![Eine Kartenansicht mit der neuen Farbpalette.](/tableau/current/de-de/pro/desktop/de-de/Img/user_functions3.png)
11. Klicken Sie auf der Karte „Markierungen“ auf die Dropdown-Liste „Markierungstyp“ und wählen Sie **Karte** aus.
    
    ![Die Markierungskarte mit ausgewählter Karte.](/tableau/current/de-de/pro/desktop/de-de/Img/user_functions4.png)
12. Klicken Sie auf der Karte "Markierungen" auf **Farbe** und stellen Sie den Schieberegler unter "Opazität" auf 50 % ein.
13. Klicken Sie auf der Karte "Markierungen" auf die erste Registerkarte **Längengrad**.
14. Klicken Sie auf der Karte „Markierungen“ auf Farbe \> Farbe bearbeiten und wählen Sie dann **Grau** aus der Dropdown-Liste der Farbpalette aus.
    
    Die Kartenansicht auf der linken Seite wird aktualisiert.
    
    ![Eine Kartenansicht mit der neuen Farbpalette.](/tableau/current/de-de/pro/desktop/de-de/Img/user_functions5.png)
15. Klicken Sie im Spalten-Container mit der rechten Maustaste auf das Feld **Längengrad** auf der rechten Seite und wählen Sie Doppelachse aus.
    
    ![Das Menü „Spalten“ mit ausgewählter Doppelachse.](/tableau/current/de-de/pro/desktop/de-de/Img/user_functions7.png)

Die Karte sieht dann wie folgt aus:

![Eine Kartenansicht mit den angewendeten neuen Spalten.](/tableau/current/de-de/pro/desktop/de-de/Img/user_functions6.png)

### Schritt 3: Erstellen der Benutzerberechnung

1. Wählen Sie Analyse > Berechnetes Feld erstellen aus.
2. Gehen Sie in dem Berechnungs-Editor, der daraufhin geöffnet wird, wie folgt vor:

- Geben Sie dem berechneten Feld den Namen "Berechnungsfilter".
- Geben Sie die folgende Formel ein:
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    Mithilfe dieser Berechnung prüfen Sie, ob eine Person im Feld "Region (Person)" oder in der Gruppe "Bundesweit agierende Manager" enthalten ist. Ist dies der Fall, wird "true" zurückgegeben.
- Klicken Sie auf OK, wenn Sie fertig sind.

Die neue Benutzerberechnung wird im Datenbereich unter "Dimensionen" angezeigt. Wie bei Ihren anderen Feldern ist die Verwendung in mindestens einer Visualisierung möglich.

### Schritt 4: Hinzufügen der Benutzerberechnung zum Filter-Container

1. Ziehen Sie den Wert "Benutzerfilter" aus dem Bereich "Daten" unter "Dimensionen" in den Filter-Container.
2. Wählen Sie im daraufhin geöffneten Filter-Dialogfeld den Wert True aus und klicken Sie dann auf OK.
    
    **Hinweis**: Wenn Sie nicht bei Tableau Server oder Tableau Cloud angemeldet sind, wird die Option "True" nicht angezeigt. Melden Sie sich über Tableau Desktop bei Tableau Server oder Tableau Cloud an, um diese Option auszuwählen. Weitere Informationen dazu finden Sie unter [Anmelden bei Tableau Server oder Tableau Cloud über Tableau Desktop](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm).

### Schritt 5: Testen der Berechnung

1. Klicken Sie in Tableau Desktop in der unteren rechten Ecke des Arbeitsbereichs auf das Dropdown-Menü "Als Benutzer filtern" und ändern Sie den Benutzer in Sadie Pawthorne.
    
    Die Karte wird aktualisiert und zeigt nur die westliche Region der USA an, da Sadie auf dem Blatt "Person" der Region "Westen" zugewiesen ist.
2. Wählen Sie das Dropdown-Menü "Als Benutzer filtern" erneut aus und ändern Sie den Benutzer in "Roxanne Rodriguez".
    
    Die Karte wird aktualisiert und zeigt nur die mittlere Region der USA an, da Roxanne auf dem Blatt "Person" der Region "Mitte" zugewiesen ist.
3. Wählen Sie das Dropdown-Menü "Als Benutzer filtern" erneut aus und ändern Sie den Benutzer in "Chuck Magee".
    
    Die Karte wird aktualisiert und zeigt nur die östliche Region der USA an, da Chuck auf dem Blatt "Person" der Region "Osten" zugewiesen ist.
4. Wählen Sie das Dropdown-Menü "Als Benutzer filtern" erneut aus und ändern Sie den Benutzer in "Fred Suzuki".
    
    Die Karte wird aktualisiert und zeigt nur die südliche Region der USA an, da Fred auf dem Blatt "Person" der Region "Süden" zugewiesen ist.
5. Wählen Sie das Dropdown-Menü "Als Benutzer filtern" ein letztes Mal aus und wählen Sie wieder sich selbst als Benutzer aus.
    
    Die Karte wird aktualisiert und zeigt alle Daten an, da Sie Mitglieder der Gruppe "Bundesweit agierende Manager" auf dem Server sind.

Dieses Verhalten bleibt auch bestehen, wenn Sie die Ansicht in Tableau Server oder Tableau Cloud veröffentlichen. Nicht in der Gruppe "Bundesweit agierende Manager" oder auf dem Blatt "Personen" in der Datenquelle "Beispiel – Superstore" aufgeführte Benutzer sehen hingegen nur eine leere Visualisierung.

## Siehe auch

[Funktionen in Tableau](https://help.tableau.com/current/pro/desktop/de-de/functions.htm)

[Tableau-Funktionen (nach Kategorie)](https://help.tableau.com/current/pro/desktop/de-de/functions_all_categories.htm)

[Tableau-Funktionen (alphabetisch)](https://help.tableau.com/current/pro/desktop/de-de/functions_all_alphabetical.htm)