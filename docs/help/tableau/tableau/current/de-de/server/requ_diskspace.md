---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 470b7b9acd99850efae780f5e3e225b27892b8aee3047089e44c3a59b58e568f
title: Festplattenanforderungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/de-de/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4387f6d098c224e8bcf4dd3dfea46b53ca140e3814ba9c4bd7181d7d76ecc77c
description: Understand disk space requirements for Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Festplattenspeicheranforderungen

Bei der Abschätzung des zusätzlichen Festplattenspeichers, der für die tägliche Tableau Server-Nutzung zugewiesen werden soll, gilt es zu beachten, ob Extrakte in Tableau Server veröffentlicht werden oder nicht. Zudem sollten Sie die erwartete Anzahl Arbeitsmappen berücksichtigen, die in Tableau Server veröffentlicht wird. Wenn Sie davon ausgehen, dass Extrakte verwendet werden, empfiehlt Tableau, mit ein paar hundert Gigabyte (GB) zu beginnen. Wenn die Verwendung von Extrakten unwahrscheinlich ist, benötigen Sie ca. 50 GB, um die Nutzungsanforderungen zu erfüllen. Informationen zum Einrichten von Warnmeldungen zum Festplattenspeicher finden Sie unter [Benachrichtigung über Serverereignisse konfigurieren](https://help.tableau.com/current/server/de-de/email.htm#drive-space).

Suchen Sie nach Tableau Server für Linux? Siehe [Festplattenspeicheranforderungen](https://help.tableau.com/current/server-linux/de-de/requ_diskspace.htm).

Tableau Server muss über ausreichend Speicherplatz verfügen. Wenn in einer Tableau Server-Installation auf einem beliebigen Knoten nicht genügend Speicherplatz zur Verfügung steht, kann die Leistung unregelmäßig ausfallen. Dabei kann es auch sein, dass Sie nicht auf Tableau Server oder die TSM-Webbenutzeroberfläche zugreifen können. Schritte zur Fehlerbehebung finden Sie unter [Problembehebung bei der Datenträgerspeichernutzung auf Tableau Server-Knoten](https://help.tableau.com/current/server/de-de/trouble_disk_space.htm) in der Tableau Knowledgebase.

Im Folgenden wird erläutert, welche Faktoren sich auf den Speicherplatzbedarf auswirken. Außerdem wird erläutert, wo Sie Tableau Server installieren können:

## Laufwerksgröße und Partitionstyp

Der Partitionstyp, der auf dem Tableau Server-Laufwerk verwendet wird, kann Auswirkungen auf den verfügbaren Speicherplatz für die Tableau Server-Installation auswirken.

- MBR-Partitionen (Master Boot Record) unterstützen Partitionen und Festplatten bis zu 2 Terabyte (2T) und können auf Boot-Laufwerken verwendet werden.
- GPT-Partitionen (GUID Partition Table) unterstützen Partitionen und Festplatten mit einer Größe von bis zu 18 Exabyte, sie können jedoch nicht auf Boot-Laufwerken verwendet werden. Das ist eine gute Wahl bei der Installation von Tableau Server auf einem zusätzlichen Laufwerk, da diese Partitionen ausreichend Speicherplatz bieten und Unternehmen im Laufe der Zeit die Möglichkeit zur Skalierung haben.

## Veröffentlichen von Extrakten in Tableau Server

Berücksichtigen Sie die Anzahl Extrakte, die in Tableau Server veröffentlicht wird, sowie die Größe der einzelnen Extrakte. Testen Sie die Anforderungen, indem Sie verschiedene Extrakte in Tableau Server veröffentlichen und dann den verwendeten Festplattenspeicher prüfen. Mithilfe dieses Festplattenspeicherwerts können Sie ermitteln, wie viele Extrakte im Lauf der Zeit in Tableau Server veröffentlicht werden und inwieweit die Größe der einzelnen vorhandenen Extrakte zunimmt.

## Aktualisieren von Extrakten

Berücksichtigen Sie den vom temp-Verzeichnis benötigten Speicherplatz bei einer Extraktaktualisierung. Für das temp-Verzeichnis, wo ein Extrakt während einer Aktualisierung gespeichert wird, kann die dreifache Größe der finalen Extraktdatei erforderlich sein.

## Erstellen einer Vielzahl von Arbeitsmappen

Berücksichtigen Sie bei der Verwendung von Arbeitsmappen die Anzahl Arbeitsmappen, die in Tableau Server veröffentlicht wird. Einzelne Arbeitsmappen nehmen tendenziell nur wenig Festplattenspeicher in Anspruch. Wenn Sie jedoch davon ausgehen, dass mehrere tausend Arbeitsmappen veröffentlicht werden, sollten Sie zusätzlichen Speicherplatz zuweisen, um diese Arbeitsmappen unterzubringen.

## Protokollierung

Um die tägliche Verwaltung und Fehlerbehebung zu unterstützen, erstellt Tableau Server Protokolldateien im Rahmen der normalen Vorgänge. Je nach Konfigurationsstufe der Protokollierung kann sie den auf dem Tableau Server-Computer benötigten Festplattenspeicher stark beeinflussen.

## Sicherungs- und Wiederherstellungsprozesse

Der für die Erstellung einer Sicherung erforderliche freie Festplattenspeicherplatz hängt von der Datenmenge im Tableau Server-Repository und den Dateispeicherdiensten sowie von deren Zuordnung zum tabadmincontroller-Dienst ab. Bei Sicherungen werden die Hintergrundaufgaben zur Bereinigung alter Extrakte vorübergehend pausiert. Das bedeutet, dass für die Dauer des Sicherungsprozesses, Extrakt-Aktualisierungen zusätzliche Dateien abspeichern, was die Festplattennutzung weiter erhöht. Wenn Ihre Sicherung lange dauert oder wenn Ihre Organisation viele Extrakte verwendet, die regelmäßig aktualisiert werden, kann dies zu einer erheblichen Nutzung des temporären Festplattenspeicherplatzes führen. Diese temporären Dateien werden nach Abschluss der Sicherung entfernt.

In der folgenden Tabelle wird die Speicherplatzanforderungen für die Sicherung aufgeführt, abhängig davon, ob der Knoten das Repository, den Dateispeicher, den Controller oder eine Kombination davon beherbergt. In Tableau Server-Umgebungen mit mehreren Knoten müssen Sie den auf jedem Knoten erforderlichen Speicherplatz abschätzen.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Repository</th><th>Dateispeicher</th><th>Controller</th><th>Erforderlicher Festplattenspeicher</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3x Repository-Daten + 250&nbsp;MB</p><p>Um eine Schätzung der Repository-Daten zu erhalten, überprüfen Sie die Größe des Verzeichnisses <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Um die genaue Größe der Repository-Daten zu erhalten, öffnen Sie die Sicherungsdatei, und verwenden Sie die Größe der Datei "workgroup.pg_dump".</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>&nbsp;</td><td><p>1.5x Dateispeicher-Daten</p><p>Um eine Schätzung der Daten des Dateispeichers (Extrakte, Schemas, usw.) zu erhalten, überprüfen Sie die Größe des Verzeichnisses <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>3x Repository-Daten + 250&nbsp;MB + 2,5x Dateispeicher-Daten</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>&nbsp;</td><td>3x Repository-Daten + 250&nbsp;MB + 1,5x Dateispeicher-Daten</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>3x Repository-Daten + 250&nbsp;MB + 1,5x Dateispeicher-Daten</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>3x Repository-Daten + 250&nbsp;MB + 2,5x Dateispeicher-Daten</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>3x Repository-Daten + 250&nbsp;MB + 1,5x Dateispeicher-Daten</td></tr></tbody></table>

#### Wiederherstellen von Speicherplatzanforderungen

Sie müssen über ausreichend Festplattenspeicherplatz verfügen, damit die Wiederherstellung der Datenbank erfolgreich ausgeführt werden kann.

Um Tableau Server wiederherzustellen:

- Auf Controller-Knoten benötigen Sie freien Speicherplatz, der mindestens der Größe des Sicherungsarchivs entspricht.
- Auf Repository-Knotenpunkten benötigen Sie freien Speicherplatz, der mindestens der dreifachen Größe der Repository-Daten im Sicherungsarchiv entspricht, plus 250 MB, plus Größe des pgsql-Datenverzeichnisses.
- Auf Dateispeicherknoten benötigen Sie freien Speicherplatz, der mindestens doppelt so groß ist wie der Ordner der Datenengine im Sicherungsarchiv.

## Site-Export und -Import

Site-Exporte und -Importe erfordern – genauso wie Sicherungs- und Wiederherstellungsprozesse – ausreichend Speicherplatz. Als Minimum muss genügend Speicherplatz für die exportierte Datei vorhanden sein. Sie können die Anforderungen für die Sicherung und Wiederherstellung als Richtlinie für die Menge an Speicherplatz verwenden, der beim Exportieren und Importieren von Sites erforderlich ist.

Die exportierte Datei wird in dem Verzeichnis generiert, das in der TSM-Variablen `basefilepath.site_export.exports` definiert ist. Weitere Einzelheiten finden Sie unter [tsm sites export](https://help.tableau.com/current/server/de-de/cli_sites_tsm.htm#TSMExport).

Weitere Informationen zu Dateipfaden und wie Sie diese ändern können, finden Sie unter [tsm-Dateipfade](https://help.tableau.com/current/server/de-de/cli_default_filepaths_tsm.htm).