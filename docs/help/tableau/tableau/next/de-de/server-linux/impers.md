---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86a49bbd2ba7c8d2fc3643ec55c4b529614a878f74b613cea609f62dedeefd50
title: SQL Server-Identitätswechsel
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/impers.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6acd54e996530147bab89b2006a3d5679ceaaf0e68728f2d41512ce30946ea24
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[Zum Hauptinhalt springen](#main-content)

# SQL Server-Identitätswechsel

Im Zusammenhang mit Tableau Server spricht man von einem Identitätswechsel, wenn ein Benutzerkonto im Namen eines anderen Benutzerkontos agiert. Sie können Tableau und Microsoft SQL Server so konfigurieren, dass Identitätswechsel mit Datenbankbenutzern durchgeführt werden. Hierbei fragt das SQL Server-Datenbankkonto, das von Tableau Server verwendet wird, im Namen von SQL Server-Datenbankbenutzern, die auch Tableau-Benutzer sind, die Datenbank ab.

Der Hauptvorteil dieser Funktion besteht darin, dass sie Administratoren ermöglicht, ihre Datensicherheitsrichtlinie an einem zentralen Ort zu implementieren und zu steuern: in ihren Datenbanken. Wenn Tableau-Benutzer auf eine Ansicht mit einer Liveverbindung zu einer SQL Server-Datenbank zugreifen, wird in der Ansicht nur angezeigt, was gemäß den Datenbankberechtigungen des jeweiligen Benutzers zulässig ist. Ein weiterer Vorteil ist, dass die Benutzer auf keine Datenbankanmeldeaufforderung reagieren müssen, wenn sie die Ansicht öffnen. Arbeitsmappen-Publisher müssen zudem nicht auf benutzerspezifische Filter zurückgreifen, um die Anzeige der Ansichtsdaten zu beschränken.

## Andere Artikel in diesem Abschnitt