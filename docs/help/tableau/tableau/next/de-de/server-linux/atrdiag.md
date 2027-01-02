---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db7fd22d0bde69a2f9c03ae4aa32dd3c9fc802d5c3ddc605aa692b4fe5157aa5
title: ATRDiag.exe-Befehlszeilenreferenz
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ea3b437352a550ed1890c2f6eed2d3a1db9c2bd810e8f9ff49ea3768a8e914f
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[Zum Hauptinhalt springen](#main-content)

# ATRDiag.exe-Befehlszeilenreferenz

Sie können das Befehlszeilenprogramm ATRDiag verwenden, um Lizenzierungsprobleme im Zusammenhang mit den Anmeldungsbasierte Lizenzverwaltung\- und ATR-Funktionen zu verwalten.

## Synopse

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-container -serverDataPath {path}`

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off] -status -deleteAllATRs`

`-deleteInvalidATRs -deleteATR {atrIdToDelete}`

`-enableATRFeature -disableATRFeature -enableLBLMFeature -disableLBLMFeature`

`-requireLBLMFeature -setDuration {seconds`}

**Hinweis:** Bei allen ATRDiag-Optionen wird nicht zwischen Groß- und Kleinschreibung unterschieden.

## Optionen

`-dumpATR`

Zeigen Sie eine gültige ATR an der Eingabeaufforderung an (falls vorhanden). Verwenden Sie `-version/-product/-subProduct/-version`, um zu steuern, welches ATR ausgegeben wird, wenn mehr als eines gültig ist.

`-showAll`

Dabei wird der Inhalt der Registrierung durchsucht, um die verfügbaren ATRs zu finden (von denen einige möglicherweise nicht gültig sind).

`-showVerbose`

Der Registrierung wird durchsucht und `-version/-product/-subProduct/-version` verwendet, um pro Produkt zu liefern.

`-product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

Standards für "Tableau Desktop". Muss "Tableau Server" angeben, um Server-ATR anzuzeigen.

Beispiel: `atrdiag -product "Tableau Server"`

![Eingabeaufforderungsfenster mit Attributdetails.](/tableau/next/de-de/server-linux/de-de/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

Standards für "Professional".

`-container`

Containermodus, nur für Tableau Server. Muss `-product "Tableau Server"` angeben.

`-serverDataPath`

Speicherort der Serverdaten im Containermodus. Ist standardmäßig festgelegt auf `"/var/opt/tableau/tableau_server/"`.

`-version {version}`

Kein Standard; ein gültiger Wert für dieses Feld ist "Tableau 2021.1".

`-setVersion {version}`

Ein Standardwert für -Version wird beibehalten.

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off]`

Anzeige von ATR-Protokollinformationen.

`-status`

Gibt den Status der ATR-Funktion (aktiviert oder deaktiviert), den Lizenzserver und das Abbild des ATR an.

`-deleteAllATRs`

Entfernt alle ATRs, die auf dem Gerät vorhanden sind.

`-deleteInvalidATRs`

Entfernt alle ungültigen ATRs.

`-deleteATR {atrIdToDelete}`

Entfernt einen ATR nach ID.

`-enableATRFeature`

Schaltet die ATR-Funktion ein. Kann nur von einen Administrator ausgeführt werden. Nur zur Verwendung in Tableau Desktop.

`-disableATRFeature`

Deaktiviert die ATR-Funktion. Kann nur von einen Administrator ausgeführt werden. Nur zur Verwendung in Tableau Desktop.

`-enableLBLMFeature`

Schaltet Anmeldungsbasierte Lizenzverwaltung (LBLM) ein. Kann nur von einen Administrator ausgeführt werden.

`-disableLBLMFeature`

Schaltet Anmeldungsbasierte Lizenzverwaltung (LBLM) aus. Kann nur von einen Administrator ausgeführt werden.

`-requireLBLMFeature`

Legt Anmeldungsbasierte Lizenzverwaltung (LBLM) auf erforderlich fest. Kann nur von einen Administrator ausgeführt werden.

`-setDuration {seconds}`

Stellt `ATRRequestedDurationSeconds` auf Sekunden ein. Kann nur von einen Administrator ausgeführt werden.

## Globale Optionen

`-h, --help`

Optional.

Hilfe zum Befehl anzeigen.