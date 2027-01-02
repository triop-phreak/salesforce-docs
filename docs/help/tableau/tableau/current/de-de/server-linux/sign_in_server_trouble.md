---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d8d49c8c896f18c9bb30459cc986aaebe5446294df0445c4a9d2e134fedd803
title: Fehlerbehebung bei Problemen mit der Serveranmeldung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8cb47bda39d2b0ee0613b552394e33163a7286b94b7305a528e448ad4362c2e
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung bei Problemen mit der Serveranmeldung

Es existieren verschiedene Anmeldeoptionen für (TSM) und Tableau Server.

- **TSM**: Wenn Sie sich nicht bei TSM anmelden können, stellen Sie sicher, dass Sie die Anmeldeinformationen für einen Benutzer verwenden, der über Administratorrechte für den Computer verfügt, auf dem TSM installiert ist. Dieser Benutzer kann gleichzeitig auch ein Tableau Server-Administrator sein oder nicht. Dies gilt unabhängig davon, ob Sie sich über die Webschnittstelle oder die Befehlszeile anmelden. Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).
- **Tableau Server**:
    
    - Administratoren: Wenn Sie sich als Administrator bei Tableau Server anmelden, müssen Sie Anmeldeinformationen für einen Benutzer verwenden, der eine Administratorrolle in Tableau Server innehat. Der ursprüngliche Administrator wird bei der Erstinstallation von Tableau erstellt. Sie können jedoch weitere Benutzer als Administratoren hinzufügen, sobald Tableau installiert wurde und ausgeführt wird. Weitere Informationen finden Sie unter [Anmelden beim Administrationsbereich von Tableau Server](https://help.tableau.com/current/server-linux/de-de/sign_in_server_admin.htm).
    - Benutzer ohne Administratorrechte: Wenn Sie sich als Benutzer bei Tableau Server anmelden, müssen Sie Anmeldeinformationen für einen Benutzer verwenden, der in Tableau Server hinzugefügt wurde. Weitere Informationen finden Sie unter [Anmelden bei Tableau Server oder Tableau Cloud](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm).
        
        **Hinweis:** Wenn sich Benutzer mit gültigen Anmeldeinformationen nicht bei Tableau Server anmelden können, stellen Sie sicher, dass Sie keinen Knoten hinzugefügt haben, ohne ausstehende Änderungen anzuwenden. Wenn ein ausstehender neuer Knoten vorhanden ist, ist die Anmeldung bei Tableau Server möglicherweise nicht möglich.

## Fehlerbehebungsszenarios