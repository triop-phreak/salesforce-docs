---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 596fc6ea0e708fdfb9f0b18886517f7ebf13ceb1ea3676318e0598b1f4a08085
title: Tableau Resource Monitoring Tool - Vorfälle
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f7f86bc9910bb75f461141749f03577072851e2bed02d856256ff6a4df1df32
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Resource Monitoring Tool - Vorfälle

Vorfälle werden gemeldet, wenn sie ungewöhnlich sind und möglicherweise das Eingreifen von Personen erfordern. Vorfälle können für eine Vielzahl von Ereignissen entweder auf globaler Ebene konfiguriert oder für jede Umgebung angepasst werden.

Um die aktuell gemeldeten Vorfälle für eine Umgebung zu sehen, wählen Sie nach der Auswahl einer Umgebung im Menü Vorfälle die Option Alle Vorfälle, um eine Liste aller protokollierten und gemeldeten Vorfälle anzuzeigen.

Abhängig von Ihren Einstellungen für Benachrichtigungen erhalten Sie möglicherweise auch eine Benachrichtigung per E-Mail oder Slack. Weitere Informationen zur Funktionsweise von Benachrichtigungen finden Sie unter [Benachrichtigungen](https://help.tableau.com/current/server-linux/de-de/rmt-config-configGui.htm#notifications).

Im Allgemeinen lassen sich zwei Arten von Vorfällen unterscheiden:

1. Vorfälle, die standardmäßig eingestellt sind und nicht geändert werden können. Wir bezeichnen diese als **"systemdefinierte Vorfälle"**.
2. Vorfälle, die von Ihnen konfiguriert werden können. Wir bezeichnen diese als **"konfigurierbare Vorfälle"**.

Alle Vorfälle weisen einen bestimmten Schweregrad auf. Der Schweregrad ist etwas, das spezifisch definiert wird. Für systemdefinierte Vorfälle legt Resource Monitoring Tool die Schweregrade fest und für konfigurierbare Vorfälle legen Sie den Schweregrad entsprechend den Anforderungen Ihrer Umgebung fest.

Nachfolgend finden Sie die Liste der Schweregrade:

| Schweregrad | Schlüssel | Beschreibung |
| --- | --- | --- |
| Info | `information` | Wenn Sie über einen Vorfall informiert werden möchten, der keine Unterbrechung des Dienstes verursacht. |
| Warnung | `warning` | Vorfälle, die zu einer Unterbrechung des Dienstes führen können. |
| Kritisch | `critical` | Vorfälle, die zu einer erheblichen Unterbrechung des Dienstes führen oder einen vollständigen Ausfall des Dienstes zur Folge haben. |

## Systemdefinierte Vorfälle

Nachfolgend finden Sie eine Liste von Systemvorfällen, die standardmäßig eingestellt sind und nicht geändert werden können.

<table class="simple-table"><thead><tr class="header"><th style="text-align: left;">Vorfall</th><th style="text-align: left;">Vorfallstufe</th><th style="text-align: left;">Beschreibung</th></tr></thead><tbody><tr class="odd"><td style="text-align: left;">Agent ausgefallen</td><td style="text-align: left;"><p><code>warning</code></p></td><td style="text-align: left;">Ein Vorfall wird protokolliert und gemeldet, wenn ein oder mehrere Agenten ausgefallen sind und der RMT-Server mit dem Agent nicht kommunizieren kann.</td></tr><tr class="odd"><td style="text-align: left;">Agent nicht lizenziert</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;"><p>Dies kann der Fall sein, wenn Tableau Server nicht ordnungsgemäß für die Verwendung des Tableau Resource Monitoring Tools lizenziert ist oder Verbindungsprobleme auftreten. Weitere Informationen zu den möglichen Ursachen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/rmt-incidents-agents-unlicensed.htm" class="xref">Agent-Vorfälle</a>.</p></td></tr><tr class="even"><td style="text-align: left;">Environment Down</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;">Ein Vorfall wird protokolliert und gemeldet, wenn Tableau Server offline ist.</td></tr></tbody></table>

## Konfigurierbare Vorfälle

Diese Vorfälle können basierend auf den Merkmalen Ihrer Umgebung und den Prioritäten Ihrer Organisation konfiguriert werden. Im Folgenden sind die Ereignisse aufgeführt, für die Sie Schweregrade und Schwellenwerte konfigurieren können. Über die Links erhalten Sie weitere Informationen zu den Konfigurationsmöglichkeiten für die einzelnen Ereignisse.

- [Extraktfehler-Vorfälle](https://help.tableau.com/current/server-linux/de-de/rmt-incidents-extract-failure.htm)
- [Hardware-Vorfälle](https://help.tableau.com/current/server-linux/de-de/rmt-incidents-hardware.htm): Umfasst die CPU- und Arbeitsspeicherauslastung, die Arbeitsspeicherverfügbarkeit, den Datenträgerspeicherplatz und die Länge der Datenträgerwarteschlange.
- [Hyper-Spooling-Vorfälle](https://help.tableau.com/current/server-linux/de-de/rmt-incidents-hyper-spooling.htm)
- [Vorfälle mit langsamer Abfrage](https://help.tableau.com/current/server-linux/de-de/rmt-incidents-slow-query.htm)
- [Vorfälle mit langsamer Ansicht](https://help.tableau.com/current/server-linux/de-de/rmt-incidents-slow-view.htm)

So konfigurieren Sie Vorfälle auf globaler Ebene:

1. Wählen Sie im Menü Admin die Option "Globale Konfiguration" aus.
2. Konfigurieren Sie auf der Registerkarte Vorfälle die Schwellenwerte und Schweregrade für die Vorfälle.

Globale Konfigurationen werden auf vorhandene Umgebungen oder neu erstellte Umgebungen angewendet, es sei denn, die Umgebung verwendet benutzerdefinierte Schwellenwerte.

## Andere Artikel in diesem Abschnitt