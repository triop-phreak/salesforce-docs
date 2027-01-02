---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0817cf157e2069d1304c8a3d09f34eadcbbf739211b28efdb0860d26fbc60c1
title: Parameter für die OpenID Connect-Authentifizierunganforderung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/openid_auth_parameters.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/openid_auth_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f36475fd01d713b3273a04bc337e6e66b8cd281f901bbf57d94127dbe4eef35
description: Reference for OpenID Connect authentication request parameters in Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Parameter für die OpenID Connect-Authentifizierunganforderung

In der von Tableau Server gesendeten OpenID-Authentifizierungsanforderung werden Informationen mit einem begrenzten Satz an Parametern übergeben, die in diesem Thema aufgeführt werden. Wenn Ihr OpenID-IdP Parameter erfordert, die nicht in der folgenden Liste enthalten sind, ist er nicht mit Tableau Server kompatibel.

- `scope`. Dieser Wert gibt ein Profil an, das dem IdP die zurückzugebenden Benutzerinformationsanforderungen mitteilt. Dieser Wert kann durch einen Tableau Server-Administrator konfiguriert werden. Der Standardwert lautet "openid email profile". Weitere Informationen finden Sie weiter unten in diesem Dokument unter [Konfigurieren des Scope-Werts](#configure-scope-value).
- `response_type`. OpenID Connect unterstützt zahlreiche Abläufe. Dieser Wert teilt dem IdP mit, welcher Ablauf von Tableau Server erwartet wird. Tableau unterstützt nur den Autorisierungscode-Ablauf und der Wert ist immer festgelegt auf "code".
- `client_id`. Dieser Wert gibt die ID des Servers an (Anbieter-Client-ID im Dialogfeld "Tableau Server-Konfiguration"), an der der IdP erkennt, woher die Anforderung stammt. Sie wird durch den IdP bereitgestellt, wenn der Dienst registriert wird. Der Wert kann durch einen Tableau Server\-Administrator konfiguriert werden.
- `redirect_uri`. Dieser Wert gibt die URL an, die der IdP an den Benutzer weiterleitet, nachdem er mit OpenID Connect authentifiziert wurde. Die URL muss den Host und das Protokoll enthalten (beispielsweise `http://example.tableau.com`), wobei Tableau jedoch den Endpunkt der URL bereitstellt.
- `nonce`. Tableau Server generiert eine vorläufige Zeichenfolge, um zu überprüfen, ob der Client, zu dem die Weiterleitung erfolgt ist, der Einheit entspricht, die vom IdP zurückgegeben wird.

## Konfigurieren des scope-Werts

Am `scope`\-Wert erkennt der IdP, welche Informationen Tableau Server über den Benutzer anfordert. Standardmäßig sendet Tableau Server den Wert "openid profile email". Dies gibt an, dass Tableau OpenID zur Authentifizierung verwendet (dieser Teil des `scope`\-Attributwerts muss immer enthalten sein) und dass Tableau Server das Benutzerprofil sowie die E-Mail-Informationen beim Austausch des Benutzerautorisierungscodes anfordert.

Wenn dieser standardmäßige Geltungsbereich in Ihrem Fall nicht angemessen ist, können Sie Tableau Server veranlassen, andere von Ihnen definierte Informationen zum Benutzer anzufordern. Dazu konfigurieren Sie den IdP mit einem benutzerdefinierten Profil (beispielsweise "tableau-scope"). Sie können Tableau Server so konfigurieren, dass die Scope-Anforderung unter Verwendung des benutzerdefinierten Profilnamens gesendet wird.

Um den scope-Wert zu ändern, den Tableau Server anfordert, verwenden Sie den folgenden TSM CLI-Befehl:

`tsm authentication openid configure --custom-scope-name custom-scope-name`

**Hinweise:**

- Tableau Server schließt immer "openid" als Teil des "scope"-Werts ein (auch wenn Sie dies in der Einstellung `custom_scope` nicht mit angeben).
- Die TSM-Befehle für die Authentifizierungskonfiguration gelten nur für OIDC-Authentifizierung, die während der Einrichtung von Tableau Server in TSM konfiguriert wurde. Um Änderungen an der OIDC-Authentifizierungskonfiguration für Identitätspools vorzunehmen, können Sie den Endpunkt [Authentifizierungskonfiguration aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/TAG/index.html#operation/AuthnService_UpdateAuthConfiguration) mithilfe der Tableau REST OpenAPI verwenden.