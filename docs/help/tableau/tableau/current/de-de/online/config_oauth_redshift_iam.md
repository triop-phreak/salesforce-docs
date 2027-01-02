---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4185e76c66f3d0f0e60fdc2357d1b0a5e431b19e19febdd6a4d83e5fe275bc91
title: Einrichten von Amazon Redshift IAM OAuth
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/config_oauth_redshift_iam.md
canonical_url: https://help.tableau.com/current/online/de-de/config_oauth_redshift_iam.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0a5c56f441d8e774d8a8428e2996cc079474b404a83f3ba24474b1fde5301ba
description: Set up Amazon Redshift IAM OAuth identity federation from an external IdP for Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Einrichten von Amazon Redshift IAM OAuth

Diese Anweisungen gelten für den älteren AWS-IAM-Service.Informationen zur IAM-IDC-Integration finden Sie unter [Einrichten von Amazon Redshift IAM Identity Center OAuth](https://help.tableau.com/current/online/de-de/config_oauth_redshift_iam_idc.htm).

Je nach Identitätsanbieter sind unterschiedliche Schritte zur Konfiguration der Integration erforderlich.Dies ist ein allgemeiner Überblick.Tableau kann keine detaillierten Anweisungen zur Konfiguration von AWS oder vom Identitätsanbieter bereitstellen, eine allgemeine Vorgehensweise wird aber unten beschrieben.

**Hinweis**: Einmalig zu verwendende Aktualisierungstoken (auch rollierende Aktualisierungstoken oder Aktualisierungstoken-Rotation genannt) werden für OAuth-Verbindungen mittels Tableau Bridge zu Tableau Cloud derzeit nicht unterstützt. Die Unterstützung dieser Token ist für eine zukünftige Version geplant.

## Schritt 1: Konfigurieren des IDP

1. Erstellen Sie OAuth-Clients auf dem IDP für Tableau Desktop und Tableau Server oder Tableau Cloud.Der Desktop-Client sollte `PKCE` aktivieren und `http://localhost`\-Weiterleitungen verwenden.
2. Fügen Sie benutzerdefinierte Ansprüche für die Autorisierung von Rollen hinzu.Insbesondere wenn Sie das Original-IAM verwenden, möchten Sie möglicherweise Ansprüche für `DbUser` und `DbGroups` hinzufügen.Diese können später in Ihren IAM-Richtlinien verwendet werden.
3. Erstellen Sie die Tableau-OAuth-Konfigurationsdateien.Siehe die Dokumentation zu [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-Dokumentation auf GitHub") und [diese Beispiele](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "OAuth-Beispiele auf GitHub.").Wir freuen uns über Beispiele für andere IDPs.
    
    1. Achten Sie darauf, den Tableau-OAuth-Konfigurations-IDs die Zeichenfolge „`custom_`“ voranzustellen.
        
        **Hinweis:** OAuth-Konfigurations-IDs dürfen maximal 36 Zeichen lang sein.IDs, die länger sind, führen vielleicht nicht zu Fehlern, funktionieren aber nicht.
    2. Wenn Ihr IDP den dynamischen Localhost-Port unterstützt, deaktivieren Sie `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Wenn Ihr IdP dies nicht unterstützt, fügen Sie mehrere Localhost-Rückruf-URLs zur Zulassungsliste in der Konfigurationsdatei und auf dem IdP hinzu.
4. Installieren Sie die neuen Tableau-OAuth-Konfigurationsdateien in dem `OAuthConfigs`\-Ordner, der auf Desktop-Hosts mit den einzelnen Anwendungen (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) verknüpft ist, und auf jeder Tableau Server- und Tableau Cloud-Site, die OAuth verwenden wird.

## Konfigurieren des IDP auf AWS

1.Erstellen Sie das IDP-Modell auf AWS.Siehe die Amazon-Dokumente [Web Identity Federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html "AWS-Dokumentation zur Web Identity Federation") und [Erstellen eines OIDC-Identitätsanbieters](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html "AWS-Dokumentation zum Erstellen eines OIDC-Identitätsanbieters").

2.Erstellen Sie Rollen und Richtlinien speziell für den IDP.Siehe [Erstellen einer Rolle für OIDC](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html "AWS-Dokumentation zum Erstellen von Rollen für OIDC") in der AWS-Dokumentation.

## Konfigurieren von Rollen für Redshift-Benutzer

Fügen Sie die für Redshift erforderlichen Richtlinien bei.Sie können benutzerdefinierte Ansprüche vom Token verwenden, um Rollen zu autorisieren.Es gibt mehrere Beispiele mit SAML in der [AWS-Dokumentation](https://docs.aws.amazon.com/redshift/latest/mgmt/options-for-providing-iam-credentials.html "AWS-Dokumentation zur Bereitstellung von IAM-Anmeldeinformationen").Diese können einfach an OAuth angepasst werden.Im Fall von OAuth lauten die Ansprüche einfach „`DbUser`“, „`DbGroups`“ usw.

Hier ist ein Beispiel der Richtlinie in der AWS-Dokumentation:

{  
"Version": "2012-10-17",  
"Statement": \[  
{  
"Effect": "Allow",  
"Action": "redshift:GetClusterCredentials",  
"Resource": \[  
"arn:aws:redshift:us-west-1:123456789012:dbname:cluster-identifier/dev",  
"arn:aws:redshift:us-west-1:123456789012:dbuser:cluster-identifier/${redshift:DbUser}",  
"arn:aws:redshift:us-west-1:123456789012:cluster:cluster-identifier"  
\],  
"Condition": {  
"StringEquals": {  
"aws:userid": "AROAJ2UCCR6DPCEXAMPLE:${redshift:DbUser}@example.com"  
}  
}  
},  
{  
"Effect": "Allow"  
"Action": "redshift:CreateClusterUser",  
"Resource": "arn:aws:redshift:us-west-1:12345:dbuser:cluster-identifier/${redshift:DbUser}"  
},  
{  
"Effect": "Allow",  
"Action": "redshift:JoinGroup",  
"Resource": "arn:aws:redshift:us-west-1:12345:dbgroup:cluster-identifier/my\_dbgroup"  
},  
{  
"Effect": "Allow",  
"Action": \[  
"redshift:DescribeClusters",  
"iam:ListRoles"  
\],  
"Resource": "\*"  
}  
\]  
}

## Verbinden mit Redshift

Der Benutzer muss den zu übernehmenden Rollen-ARN angeben und die zuvor installierte OAuth-Konfiguration auswählen.

![](/tableau/current/de-de/online/de-de/Img/redshift_oauth__iam_connect.png)

Bei ordnungsgemäßer Konfiguration wird der Benutzer zum IDP weitergeleitet, um Token für Tableau zu authentifizieren und zu autorisieren.Tableau erhält OpenID- und Refresh-Token.AWS ist in der Lage, das Token und die Signatur vom IDP zu validieren, die Ansprüche vom Token zu extrahieren, die Zuordnung von Ansprüchen zur IAM-Rolle abzurufen und Tableau die Übernahme der Rolle im Namen des Benutzers entweder zu erlauben oder zu blockieren.(mit anderen Worten: [AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html "AWS-Dokumentation für AssumeRoleWithWebIdentity")).

## Token

In der Standardeinstellung übergibt Redshift OAuth IAM das ID-Token an den Treiber.Für lokale Kunden – inklusive von Kunden, die Tableau Bridge verwenden – können Sie stattdessen eine TDC-Datei verwenden, um das Zugriffstoken zu übergeben.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ACCESS\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>
		

Weitere Informationen über das Konfigurieren und Installieren von TDC-Dateien finden Sie unter [Anpassen und Optimieren einer Verbindung](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm) und [Verwenden einer .tdc-Datei mit Tableau Server](https://help.salesforce.com/s/articleView?id=001458291&type=1).

## Über Group Federation

Wenn Sie die OAuth-Authentifizierung mit einer IAM-Rolle verwenden, können Sie auswählen, ob Sie die Group Federation verwenden oder nicht.Dadurch ändert sich die Art, wie der Connector mit der Authentifizierungs-API interagiert, um eine Verbindung zu Redshift herzustellen.

- Wenn beim Herstellen der Verbindung das Kontrollkästchen „Gruppenzusammenführung“ (ab den Versionen 2025.1 verfügbar) aktiviert ist, wird der Redshift-Treiber die [`getClusterCredentialsWithIAM`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentialsWithIAM.html)\-API verwenden, um die Anmeldeinformationen in bereitgestellten Clustern abzurufen.
- Wenn das Kontrollkästchen „Group Federation“ nicht aktiviert ist, wird stattdessen die API [`getClusterCredentials`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentials.html) verwendet.

Diese beiden APIs geben IAM-Token mit leicht unterschiedlichen Eigenschaften zurück.Weitere Informationen finden Sie in der oben angegebenen AWS-API-Dokumentation und unter [ODBC-Treiberoptionen](https://docs.aws.amazon.com/redshift/latest/mgmt/odbc20-configuration-options.html "Informationen zum Konfigurieren von ODBC 2.0 mit AWS").

#### Hinweise zur Verwendung

- Für Tableau Desktop und Tableau Prep Builder vor der Version 2024.3 kann dies im Feld „Erweiterte Treiberkonfiguration“ mittels „group\_federation=1“ festgelegt werden.Auch die Verwendung einer TDC-Datei ist möglich, um benutzerdefinierte Verbindungseigenschaften zu definieren.Weitere Informationen zur Verwendung einer TDC-Datei finden Sie unter [Anpassen und Optimieren von Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm).
- Ab Version 2024.3 gibt es bei lokalen Installationen (Tableau Desktop, Tableau Prep Builder und Tableau Server) im Verbindungsdialogfeld ein Feld namens „group\_federation“.In Tableau Cloud wird dieses Feld ab 2025.1 (im Februar 2025) verfügbar sein.
- Um Group Federatoin mit Tableau Server zu verwenden, muss „group\_federation“ zur ODBC-extras-Zulassungsliste hinzugefügt werden.Weitere Informationen finden Sie unter [Anpassen der Verbindungszeichenfolge für native Connectoren](https://help.tableau.com/current/pro/desktop/de-de/connect_string_custom.htm).

## Okta

Wenn Sie Okta verwenden, ist es besser, einen "benutzerdefinierten Autorisierungsserver" anstelle des "Organisationsautorisierungsservers" zu verwenden.Die benutzerdefinierten Autorisierungsserver sind flexibler.Standardmäßig wird ein benutzerdefinierter Autorisierungsserver erstellt, der "Standard" heißt.Die Autorisierungs-URL sollte folgendermaßen aussehen:

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/de-de/online/de-de/Img/redshift_oauth_iam_okta_800x332.png)

## Aktualisieren von Treibern

Wenn Redshift OAuth den ursprünglichen IAM-Dienst verwendet, können Sie einen dieser Treiber verwenden:

- Redshift-Treiber ODBC v1 ab Version 1.59, der unter [https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-connection.html](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-connection.html "Den Redshift-Treiber ODBC V1 von Amazon herunterladen") heruntergeladen werden kann.
- Redshift-Treiber ODBC v2 ab Version 2.0.1.0, der unter [https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Den Redshift-Treiber ODBC V2 von Amazon herunterladen") heruntergeladen werden kann.Beachten Sie, dass es für OSX keinen v2-Treiber gibt.

## Problembehebung

Diese Fehler lassen sich am besten untersuchen, indem Sie Tableau außen vor lassen.Sie können die Tests stattdessen mithilfe des Treibermanagers oder einem ähnlichen Tool durchführen.Dies gilt nur für die Fehlerbehebung – für die reguläre Verwendung dieses Features sollten Sie keinen DSN- oder „anderen ODBC“-Port verwenden.Damit der Test aussagekräftig ist, sollten die Parameter – mit Ausnahme der Cluster-, Datenbank-, Token- und Namespace-Informationen – dieselben sein wie unten aufgeführt.

**Hinweis:** Geben Sie beim Testen nicht „DbUser“ oder „DbGroups“ in der Verbindungszeichenfolge des DSN an, da Tableau keinen Zugriff auf diese hat und sie nicht in die Verbindungszeichenfolge aufnehmen kann.Sie können sie in die Tokenansprüche mit aufnehmen.

Wenn der Treiber beim ersten Herstellen einer Verbindung eine Fehlermeldung bezüglich eines ungültigen/abgelaufenen Tokens zurückgibt (mit einem SQLState-Fehlercode wie \[28000\] oder \[08001\]), bedeutet dies, dass Tableau den OAuth-Ablauf erfolgreich abgeschlossen hat und der Fehler ist im Treiber vorliegt.Dies bedeutet, dass entweder bei AWS oder beim IDP eine fehlerhafte Konfiguration vorliegt.Möglicherweise werden vom Treiber auch Berechtigungs- oder Autorisierungsfehler zurückgegeben, was ebenfalls außerhalb der Kontrolle von Tableau liegt.

Vor Beginn des Tests müssen Sie ein Zugriffstoken (Standard für IAM IDC) oder ein Aktualisierungstoken (sofern angepasst) erhalten, das an den Treiber gesendet werden soll.

Hier ist ein Beispiel mit Okta.Fast alle IDPs bieten diese Möglichkeit, die bei allen sehr ähnlich ist.Beachten Sie, dass Sie zur Verwendung dieses Schemas den Kennwort-Gewährungstyp "Ressourcenbesitzer" aktiviert haben müssen.Ersetzen Sie die IDP-URL, den geheimen Clientschlüssel, die Client-ID, den Benutzernamen und das Kennwort.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

Sobald Sie das Token haben, können Sie einen DSN zum Testen verwenden.Unter Windows können Sie den ODBC-Treibermanager verwenden.Auf einem Mac können Sie die Benutzeroberfläche des iODBC-Treibermanagers verwenden.Unter Linux können Sie das isql-Befehlszeilentool verwenden, das in Tableau Server im Ordner "customer-bin" verfügbar ist.

Die Plug-ins, die ein festes AWS-Profil verwenden, werden nur dann funktionieren, wenn Sie dasselbe Profil für alle Benutzer für diese Verbindung verwenden möchten.Die anderen OAuth-Plug-ins erfordern direkten Zugriff auf den Systembrowser, was serverseitig nicht funktioniert.

Nachfolgend finden Sie ein Beispiel für die Verwendung des ODBC-Treibermanagers unter Windows.

![](/tableau/current/de-de/online/de-de/Img/redshift_oauth_iam_troubleshoot.jpg)