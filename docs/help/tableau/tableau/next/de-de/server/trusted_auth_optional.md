---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 579a2a256af8e4c897298f8b76eea5cb015b7172093edd047a5ad13415d42620
title: "Optional: Konfigurieren des Client-IP-Abgleichs"
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/trusted_auth_optional.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0e0013dcd547ef8a5a60f4b1d676e800419e8d1c60d658b20beb5419437f1ac
description: Configure client IP matching for trusted authentication.
---
[Zum Hauptinhalt springen](#main-content)

# Optional: Konfigurieren des Client-IP-Abgleichs

Standardmäßig berücksichtigt Tableau Server die IP-Adresse des Clientwebbrowsers nicht, wenn Tickets erstellt oder eingelöst werden. Um dies zu ändern, führen Sie Folgendes aus: Geben Sie mit dem Parameter `client_ip` eine IP-Adresse in der POST-Anforderung an, die das Ticket abruft, und befolgen Sie die unten angegebenen Schritte zur Konfiguration von Tableau Server, um den Abgleich der Client-IP-Adressen zu erzwingen.

1. Öffnen Sie die TSM-Befehlszeile, und geben Sie den folgenden Befehl ein:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Geben Sie dann folgenden Befehl ein:
    
    tsm pending-changes apply 
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/v0.0/server/de-de/cli_pending-changes.htm#pending-changes-apply).