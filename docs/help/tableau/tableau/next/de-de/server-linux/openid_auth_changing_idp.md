---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 481069e695ff6eded3b90f52d58c74267d4dfd2f918fc2715d95fcb80ab863ba
title: Ändern von Identitätsanbietern in Tableau Server für OpenID Connect
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7be01a7cdf92b47f611d024d510c739d1f4cbe18575a595d94e7418dd748acfd
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Ändern von Identitätsanbietern in Tableau Server für OpenID Connect

In diesem Thema wird beschrieben, wie Sie einen Identitätsanbieter (Identity Provider, IdP) ändern, wenn Sie Tableau Server für die Verwendung von OpenID Connect konfiguriert haben.

## Ändern von Anbietern

Sie können den Identitätsanbieter, den Tableau Server gemäß Konfiguration verwendet, ändern. Befolgen Sie dazu die Schritte, die Sie zum Konfigurieren des ersten Identitätsanbieters ausgeführt haben: Richten Sie ein Konto ein, rufen Sie eine Kunden-ID und einen geheimen Schlüssel ab, konfigurieren Sie Tableau Server mit diesen Informationen und geben Sie den Identitätsanbieter mit der Weiterleitungs-URL für Tableau Server an. Weitere Informationen finden Sie unter [Konfigurieren von Tableau Server für OpenID Connect](https://help.tableau.com/v0.0/server-linux/de-de/openid_auth_server_config.htm).

### Zurücksetzen von Benutzer-IDs

Sie müssen darüber hinaus einen weiteren Schritt ausführen: Sie müssen Benutzer-IDs (`sub`\-Werte oder -Ansprüche) löschen, die Tableau Server-Benutzern bereits zugewiesen wurden. Der neue Identitätsanbieter hat verschiedene `sub`\-Werte für jeden Benutzer, und Sie müssen die vorhandenen löschen, damit Tableau Server einen neuen `sub`\-Wert speichern kann, wenn der Benutzer sich unter Verwendung des neuen Identitätsanbieters anmeldet.

Verwenden Sie den Befehl `tabcmd reset_openid_sub` zum Löschen von "sub"-Werten für Benutzer. Sie können `sub`\-Werte für einen einzelnen Benutzer wie im folgenden Beispiel gezeigt zurücksetzen (d. h. löschen):

`tabcmd reset_openid_sub --target-username jsmith`

Sie können den "sub"-Wert für alle Benutzer auch mithilfe dieses Befehls löschen:

`tabcmd reset_openid_sub --all`

**Hinweis:** Das Löschen von Benutzerbezeichnern für Mitglieder eines [Identitätspools](https://help.tableau.com/v0.0/server-linux/de-de/identity_pools.htm) wird nicht unterstützt.