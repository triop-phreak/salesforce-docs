---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eaa3c8a27761699ba7fe125a7e7be287b015585ecdf44726e7335d1ae5b5b3f8
title: "Optional: Konfigurieren des Client-IP-Abgleichs"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server/de-de/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e195d1f4de022793989cd53a8bb405920dc6e58d1557054564e6c7bd54c6390a
description: Configure client IP matching for trusted authentication.
---
[Zum Hauptinhalt springen](#main-content)

# Optional: Konfigurieren des Client-IP-Abgleichs

Standardmäßig berücksichtigt Tableau Server die IP-Adresse des Clientwebbrowsers nicht, wenn Tickets erstellt oder eingelöst werden. Um dies zu ändern, führen Sie Folgendes aus: Geben Sie mit dem Parameter `client_ip` eine IP-Adresse in der POST-Anforderung an, die das Ticket abruft, und befolgen Sie die unten angegebenen Schritte zur Konfiguration von Tableau Server, um den Abgleich der Client-IP-Adressen zu erzwingen.

1. Öffnen Sie die TSM-Befehlszeile, und geben Sie den folgenden Befehl ein:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Geben Sie dann folgenden Befehl ein:
    
    tsm pending-changes apply 
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).