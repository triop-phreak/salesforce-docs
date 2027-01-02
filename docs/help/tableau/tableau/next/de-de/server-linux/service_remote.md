---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 977c02adfeea2d0b8f4d21ed90532f6a05b0aef857a81385332391a943f814b2
title: Remotezugriff auf den Status
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/service_remote.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/service_remote.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfbe1c3539ff1e95e61d6999028fa3b5a9c5acba5618c125bc807c4822107fef
description: Grant remote access to the Tableau Server status page.
---
[Zum Hauptinhalt springen](#main-content)

# Remotezugriff auf den Status

**Hinweis**: Die Informationen in diesem Artikel beziehen sich auf die Tableau Server-Statusseite. Informationen zur Tableau Server-Statusseite und zur TSM-Statusseite finden Sie unter [Anzeigen des Status eines Serverprozesses](https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm).

Die Seite "Server-Status" wird nur für Tableau Server\-Administratoren angezeigt. Sie können jedoch für andere Computer Remotezugriff einrichten und Benutzern ohne Administratorberechtigungen und Computern, die sich nicht auf dem Tableau Server\-Ausgangsknoten befinden, so den Zugriff auf eine maschinenlesbare Version (XML) der Tabelle "Status" ermöglichen. Dieser Schritt ist ggf. im Rahmen eines Remoteüberwachungsprozesses erforderlich.

So gewähren Sie Remotezugriff auf den Tableau Server-Status:

1. Öffnen Sie als Administrator eine Eingabeaufforderung, und geben Sie Folgendes ein:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v <ip address>
    ```
    
    Im obigen Befehl steht `<ip address>` für die IPv4-Adresse des Computers, für den Sie den Fernzugriff auf die Tableau Server-Status-XML aktivieren möchten.
    
    Beispiel:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31
    ```
    
    Wenn Sie den Fernzugriff für mehr als einen Computer aktivieren, verwenden Sie Kommas zum Trennen der IP-Adressen.
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31,10.32.139.35
    ```
2. Nehmen Sie die Konfigurationsänderung vor:
    
    tsm pending-changes apply
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).
    
    Nun können die Benutzer auf den Computern, deren IP-Adressen Sie hinzugefügt haben, den Tableau-Prozessstatus anzeigen, indem Sie die URL `http://<server>/admin/systeminfo.xml` in einen Browser oder über eine Befehlszeile (beispielsweise `curl http://jsmith/admin/systeminfo.xml`) eingeben.
    
    Wenn Tableau Server für die Verwendung eines Lastausgleichs oder Proxyservers konfiguriert wurde, verwenden Sie den Hostnamen oder die IP-Adresse des ursprünglichen Tableau Server-Knotens, um auf die XML-Version der Statusseite zuzugreifen.

Ausführliche Informationen zu der XML-Datei, die zurückgegeben wird, finden Sie unter [Abrufen des Prozessstatus als XML](https://help.tableau.com/v0.0/server-linux/de-de/service_status_xml.htm).