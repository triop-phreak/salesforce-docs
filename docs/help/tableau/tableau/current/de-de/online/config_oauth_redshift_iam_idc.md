---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cf32968165296c0cf7739b00f43b304b5537abeb2acc0d8cdac6dafb9dd1101
title: Einrichten von Amazon Redshift IAM Identity Center OAuth
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/config_oauth_redshift_iam_idc.md
canonical_url: https://help.tableau.com/current/online/de-de/config_oauth_redshift_iam_idc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d445a110a2a6cad1965566df50cc598cd82694c50fe5d5e844529382f023d8a
description: Set up Amazon Redshift IAM Identity Center OAuth federation, with driver setup and troubleshooting.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Einrichten von Amazon Redshift IAM Identity Center OAuth

Diese Anweisungen gelten für den neueren AWS IAM IDC-Dienst. Informationen zur ursprünglichen IAM-Integration finden Sie unter [Einrichten von Amazon Redshift IAM OAuth](https://help.tableau.com/current/online/de-de/config_oauth_redshift_iam.htm).

Je nach Identitätsanbieter sind unterschiedliche Schritte zur Konfiguration der Integration erforderlich. Dies ist ein allgemeiner Überblick. Tableau kann keine detaillierten Anweisungen zur Konfiguration von AWS oder IDP bereitstellen – die allgemeine Vorgehensweise sieht jedoch wie folgt aus.

Einige detaillierte Beispiele zur Implementierung von Authentifizierung mit Redshift finden Sie unter [Integrate Tableau and Okta with Amazon Redshift using AWS IAM Identity Center](https://aws.amazon.com/de/blogs/big-data/integrate-tableau-and-okta-with-amazon-redshift-using-aws-iam-identity-center/) (Integrieren von Tableau und Okta mit Amazon Redshift per AWS IAM Identity Center) und [Integrate Tableau and Microsoft Entra ID with Amazon Redshift using AWS IAM Identity Center](https://aws.amazon.com/blogs/big-data/integrate-tableau-and-microsoft-entra-id-with-amazon-redshift-using-aws-iam-identity-center/) (Integrieren von Tableau und Microsoft Entra ID mit Amazon Redshift per AWS IAM Identity Center).

**Hinweis**: Einmalig zu verwendende Aktualisierungstoken (auch rollierende Aktualisierungstoken oder Aktualisierungstoken-Rotation genannt) werden für OAuth-Verbindungen mittels Tableau Bridge zu Tableau Cloud derzeit nicht unterstützt. Die Unterstützung dieser Token ist für eine zukünftige Version geplant.

## Schritt 1: Konfigurieren des IDP

1. Erstellen Sie OAuth-Clients bei dem IDP für Tableau Desktop und Tableau Server oder Tableau Cloud. Der Desktop-Client sollte `PKCE` aktivieren und `http://localhost`\-Weiterleitungen verwenden.
2. Fügen Sie benutzerdefinierte Ansprüche hinzu, die für die Autorisierung von Rollen verwendet werden sollen.
3. Erstellen Sie die Tableau-OAuth-Konfigurationsdateien. Informationen dazu finden Sie in der Dokumentation auf [Github](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Dokumentation auf GitHub zum Erstellen von Tableau-OAuth-Konfigurationsdateien.") und in den [Beispielen](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Beispiele auf GitHub zum Erstellen von Tableau-OAuth-Konfigurationsdateien."). Wir freuen uns über Beispiele für andere IDPs.
    
    1. Achten Sie darauf, den Tableau-OAuth-Konfigurations-IDs die Zeichenfolge „`custom_`“ voranzustellen.
        
        **Hinweis:** OAuth-Konfigurations-IDs dürfen maximal 36 Zeichen lang sein. IDs, die länger sind, führen vielleicht nicht zu Fehlern, funktionieren aber nicht.
    2. Wenn Ihr IDP den dynamischen Localhost-Port unterstützt, deaktivieren Sie `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. Wenn dies nicht der Fall ist, stellen Sie sicher, dass Sie diverse Localhost-Rückruf-URLs zur Zulassungsliste in der Konfigurationsdatei und bei dem IDP hinzufügen.
4. Installieren Sie die neuen Tableau-OAuth-Konfigurationsdateien in dem `OAuthConfigs`\-Ordner, der auf Desktop-Hosts mit den einzelnen Anwendungen (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) verknüpft ist, und auf jeder Tableau Server- und Tableau Cloud-Site, die OAuth verwenden wird.

## Schritt 2: Konfigurieren von IDP und Rollen in AWS

Wie das geht, erfahren Sie in Ihrer AWS-Dokumentation.

## Schritt 3: Herstellen einer Verbindung zu Redshift

1. Stellen Sie eine Verbindung zu Redshift her.
2. Wählen Sie als Authentifizierung „OAuth“ aus.
3. Wählen Sie als Zusammenführungstyp „Identity Center“ aus.
4. (Optional) Falls erforderlich, geben Sie den Identity Center-Namespace an.

![](/tableau/current/de-de/online/de-de/Img/redshift_oauth_idc_connect.png "Dialogfeld für Redshift-Verbindung")

Wenn ordnungsgemäß konfiguriert, werden Sie zu dem IDP weitergeleitet, um Token für Tableau zu authentifizieren und zu autorisieren. Tableau wird ein Zugriffstoken und Aktualisierungstoken erhalten. Das Zugriffstoken wird zur Authentifizierung an den Treiber gesendet.

## Token

In der Standardeinstellung übergibt Redshift OAuth to IAM IDC das Zugriffstoken an den Treiber. Für lokale Kunden – inklusive von Kunden, die Tableau Bridge verwenden – können Sie stattdessen eine TDC-Datei verwenden, um das ID-Token zu übergeben.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ID\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>

Weitere Informationen über das Konfigurieren und Installieren von TDC-Dateien finden Sie unter [Anpassen und Optimieren einer Verbindung](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm) und [Verwenden einer .tdc-Datei mit Tableau Server](https://help.salesforce.com/s/articleView?id=001458291&type=1).

## Okta

Wenn Sie Okta verwenden, ist es besser, einen „benutzerdefinierten Autorisierungsserver“ anstelle des „Organisations-Autorisierungsservers“ zu verwenden. Die benutzerdefinierten Autorisierungsserver sind flexibler. Ein benutzerdefinierter Autorisierungsserver wird standardmäßig erstellt und mit dem Namen „default“ (Standard) versehen. Die Autorisierungs-URL sollte wie folgt aussehen:

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/de-de/online/de-de/Img/redshift_oauth_idc_okta_800x332.png)

## Aktualisieren des Treibers

Für Redshift OAuth unter Verwendung des IAM IDC-Dienstes müssen Sie mindestens die Version 2.x des ODBC-Treibers verwenden. Laden Sie die neueste Version des Redshift ODBC-Treibers von der folgenden Stelle herunter: [https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Treiber-Download für Redshift ODBC Version 2"). Beachten Sie, dass es für OSX noch keinen v2-Treiber gibt.

## Fehlerbehebung bei Redshift IAM IDC OAuth

Diese Fehler lassen sich am besten untersuchen, indem Sie Tableau außen vor lassen. Sie können die Tests stattdessen mithilfe des Treibermanagers oder einem ähnlichen Tool durchführen. Dies gilt nur für die Fehlerbehebung – für die reguläre Verwendung dieses Features sollten Sie keinen DSN- oder „anderen ODBC“-Port verwenden. Damit der Test aussagekräftig ist, sollten die Parameter – mit Ausnahme der Cluster-, Datenbank-, Token- und Namespace-Informationen – dieselben sein wie unten aufgeführt.

Wenn der Treiber beim ersten Herstellen einer Verbindung eine Fehlermeldung bezüglich eines ungültigen/abgelaufenen Tokens zurückgibt (mit einem SQLState-Fehlercode wie \[28000\] oder \[08001\]), bedeutet dies, dass Tableau den OAuth-Ablauf erfolgreich abgeschlossen hat und der Fehler ist im Treiber vorliegt. Dies bedeutet, dass entweder bei AWS oder beim IDP eine fehlerhafte Konfiguration vorliegt. Möglicherweise werden vom Treiber auch Berechtigungs- oder Autorisierungsfehler zurückgegeben, was ebenfalls außerhalb der Kontrolle von Tableau liegt.

Vor Beginn des Tests müssen Sie ein Zugriffstoken (Standard für IAM IDC) oder ein Aktualisierungstoken (sofern angepasst) erhalten, das an den Treiber gesendet werden soll.

Hier ist ein Beispiel mit Okta. Fast alle IDPs bieten diese Möglichkeit, die bei allen sehr ähnlich ist. Beachten Sie, dass Sie zur Verwendung dieses Schemas den Kennwort-Gewährungstyp "Ressourcenbesitzer" aktiviert haben müssen. Ersetzen Sie die IDP-URL, den geheimen Clientschlüssel, die Client-ID, den Benutzernamen und das Kennwort.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

Sobald Sie das Token haben, können Sie einen DSN zum Testen verwenden. Unter Windows können Sie den ODBC-Treibermanager verwenden. Unter Linux können Sie das isql-Befehlszeilentool verwenden, das in Tableau Server im Ordner "customer-bin" verfügbar ist.

Tableau empfiehlt, zum Testen keine anderen Plug-Ins zu verwenden, da diese in einer Serverumgebung möglicherweise nicht funktionieren. Sie verwenden entweder ein festes AWS-Profil oder erfordern direkten Zugriff auf einen Browser.

Nachfolgend finden Sie ein Beispiel für die Verwendung des ODBC-Treibermanagers unter Windows.

![](/tableau/current/de-de/online/de-de/Img/redshift_oauth_idc_troubleshoot.png)