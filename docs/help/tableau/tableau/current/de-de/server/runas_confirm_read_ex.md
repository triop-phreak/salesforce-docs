---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ad0c92e5bf907d327c74128912acf3532b4b36ea83818f962bef774ca2b4e03
title: Prüfen der Ordnerberechtigungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/de-de/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d2477e1ecfdbb20c8b50d81dee5a49f5577d501e3822d6b43febba403afbb25
description: Understand folder permissions required by the Run As service account.
---
[Zum Hauptinhalt springen](#main-content)

# Prüfen der Ordnerberechtigungen

Das Konto, unter dem der Tableau Server\-Dienst ausgeführt wird, wird als "Als Dienst ausführen"-Konto bezeichnet. Das Konto "Als Dienst ausführen" benötigt Berechtigungen für bestimmte Ordnerressourcen auf dem Windows-Computer.

Inhalt dieses Themas:

- Ein Bericht über die Berechtigungen, die für das "Run As Sevice"-Konto erforderlich sind.
- Informationen zum Installieren von Tableau Server an nicht standardmäßigen Speicherorten.
- Erneutes Anwenden von Berechtigungen auf ein vorhandenes "Run As Service"-Konto mithilfe von TSM.

Dieses Thema bezeichnet das Laufwerk, auf dem Windows installiert ist, als das _Systemlaufwerk_. Das Systemlaufwerk entspricht der Windows-Umgebungsvariable `%WINDIR%`. Das Laufwerk, auf dem Tableau Server installiert ist, wird als _Installationslaufwerk_ bezeichnet.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Ressource</th><th>System- oder Installationslaufwerk</th><th>Dateipfad</th><th>Erforderliche Berechtigungen</th></tr><tr><td>.</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>Lesen, Auflisten von Ordnerinhalt</td></tr><tr><td>ausführbare Datei</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>Lesen und Ausführen</td></tr><tr><td>Laufwerksstamm</td><td>Installationslaufwerk</td><td>Stamm, zum Beispiel <code>Local Disk (C:)</code></td><td>Lesen, Auflisten von Ordnerinhalt</td></tr><tr><td>.</td><td>Installationslaufwerk</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>Ändern</td></tr><tr><td>.</td><td>Installieren (auf Systemlaufwerk)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>Ändern</td></tr><tr><td>.</td><td>Installieren (auf Nichtsystemlaufwerk)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>Ändern</td></tr></tbody></table>

Wenn Sie das Run As Dienstkonto in TSM aktualisieren, konfiguriert ein Hintergrundprozess die Ordnerberechtigungen auf dem Tableau-Computer für das von Ihnen angegebene Run As Dienstkonto.

In diesem Fall, wenn Sie auf dem Systemlaufwerk in den Standardordner (C:\\Program Files\\Tableau) installieren, wird die Konfiguration der Ordnerrechte von TSM durchgeführt. Sie müssen die Ordnerberechtigungen für dieses Szenario weder verifizieren noch ändern. Wenn Sie Tableau Server auf einem anderen Laufwerk installieren, müssen Sie einige Berechtigungen manuell konfigurieren.

## Installation an einem nicht standardmäßigen Speicherort

Wenn Sie Tableau Server an einem nicht standardmäßigen Speicherort auf einem anderen Laufwerk installiert haben, müssen Sie die Berechtigungen für den Installationsordner für das Konto "Als Dienst ausführen" sowie die vordefinierten lokalen Konten konfigurieren: Netzwerkdienst, lokaler Dienst und System.

In der folgenden Tabelle werden die Berechtigungen beschrieben, die angewendet werden, wenn Sie Tableau Server auf einem Laufwerk installieren, das nicht dem standardmäßigen Speicherort entspricht. Alle diese Berechtigungen werden für den Installationsordner festgelegt und an die Unterordner und Dateien im Installationsordner vererbt. Diese Berechtigungen werden vom Installationsprogramm von Tableau konfiguriert und werden bei jeder Aktualisierung von Tableau Server auf eine neue Version neu konfiguriert. Das Ändern von Berechtigungen für diese Ordner kann die Funktionalität beeinträchtigen.

Weitere Informationen zu verschiedenen Konten, die von Tableau Server verwendet werden, finden Sie unter [Windows- Accounts und -Berechtigungen](https://help.tableau.com/current/server/de-de/security_windows_accounts_perms.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Berechtigungen für dieses Konto festlegen:</th><th>Erforderliche Berechtigungen</th></tr><tr><td>Das Benutzerkonto, das zum Installieren und Aktualisieren von Tableau Server verwendet wird</td><td>Vollzugriff</td></tr><tr><td>Das Benutzerkonto, das zum Ausführen von TSM-Befehlen verwendet wird</td><td>Vollzugriff</td></tr><tr><td>Systemkonto</td><td>Vollzugriff</td></tr><tr><td>Dienstkonto "Ausführen als", Netzwerkdienst und lokaler Dienst</td><td>Lesen und Ausführen</td></tr></tbody></table>

## Erneutes Anwenden von Ordnerberechtigungen

In einigen Organisationen werden die Gruppenrichtlinie oder andere Systemverwaltungslösungen verwendet, um Berechtigungen und Konten auf Anwendungsservern zu standardisieren. Wenn Ihre Organisation eine solche Lösung ausführt, müssen Sie das System so konfigurieren, dass die Ordnerberechtigungen enthalten sind, die für das Konto "Als Dienst ausführen" erforderlich sind. Wenn die Ordnerberechtigungen für das Run As Dienstkonto geändert wurden, können Sie TSM verwenden, um die Berechtigungen erneut anzuwenden. Siehe [Ändern eines vorhandenen Domänen-Kontos "Als Dienst ausführen" zu einem anderen Konto](https://help.tableau.com/current/server/de-de/runas_acct.htm#Reapplyi).