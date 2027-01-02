---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0979528de003fb4b48236771df1d2102822293831cdfe30decc0882afa6b6640
title: tsm licenses
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/cli_licenses_tsm.md
canonical_url: https://help.tableau.com/current/server/de-de/cli_licenses_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e1d24f7ced8087d66c39d0f6906c5a2ed918576fbdfcccf713b56a585fc5937
description: Reference for tsm licenses commands to activate, deactivate, and manage Tableau Server product keys.
---
[Zum Hauptinhalt springen](#main-content)

# tsm licenses

Sie können die `tsm licenses`\-Befehle verwenden, um Aufgaben in Verbindung mit der Serverlizenzierung zu verwalten, wie beispielsweise die Online- oder Offline-Aktivierung bzw. -Deaktivierung eines Tableau Server Product Key und das Abrufen der zugehörigen Dateien für die Offline-Aktivierung oder -Deaktivierung.

- [tsm licenses activate](#TSMActivate)
- [tsm-Lizenzen atr-Konfiguration erhalten](#TSMAtr-configuration-get)
- [tsm licenses atr-configuration set](#TSMAtr-configuration-set)
- [tsm licenses deactivate](#TSMDeactivate)
- [tsm licenses get-offline-activation-file](#TSMActivateFile)
- [tsm licenses get-offline-deactivation-file](#TSMDeactivateFile)
- [tsm licenses list](#TSMLicenseList)
- [tsm licenses refresh](#TSMLicenseRefresh)

## tsm licenses activate

Aktiviert einen Tableau Server Product Key.

Wenn der Computer, auf dem Sie Tableau Server ausführen, so konfiguriert wurde, dass er die Verbindung zum Internet über einen Forward-Proxy herstellt, führen Sie vor Ausführung dieses Befehls die im Abschnitt [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm) beschriebenen Schritte aus.

### Synopse

`tsm licenses activate --license-key <product-key> [global options]`

### Optionen

\-f, --license-file <Datei.tlf>

Für die Offline-Aktivierung erforderlich.

Gibt die Lizenzdatei (<Datei>.tlf) für die Offline-Aktivierung an.

\-k, --license-key <product-key>

Für die Aktivierung eines gültigen Product Key erforderlich.

Gibt den Product Key für die Online-Aktivierung an.

\-t, --trial

**Hinweis:** Diese Option ist nur in Versionen vor 2023.3.0 verfügbar. Für eine Testlizenz mit späteren Versionen wenden Sie sich an Ihren Kundenbetreuer.

Für die Aktivierung einer Testlizenz erforderlich.

Aktiviert eine Testlizenz.

## tsm-Lizenzen atr-Konfiguration erhalten

Zeigen Sie die ATR-Dauer (Authentication-to-Run) des Servers an. Die ATR-Dauer ist die Dauer, für die Tableau Server autorisiert ist, bevor die Lizenz erneuert werden muss.

### Synopse

`tsm licenses atr-configuration get --duration [global options]`

### Optionen

\--duration

Zeigt die aktuelle ATR-Authentifizierung (Authentication-to-Run) in Sekunden an. Beispiel: 432.000 (5 Tage).

## tsm licenses atr-configuration set

Legen Sie die ATR-Dauer (Server Authentication-to-Run) fest. Die ATR-Dauer ist die Dauer, für die Tableau Server autorisiert ist, bevor die Lizenz erneuert werden muss.

### Synopse

`tsm licenses atr-configuration set --duration <duration_in_seconds> [global options]`

### Optionen

\--duration <duration\_in\_seconds>

Legt die ATR-Dauer (Authorization-to-Run) fest (in Sekunden). Beispiel: 432.000 (5 Tage).

## tsm licenses deactivate

Deaktiviert einen Tableau Server Product Key entweder online oder offline.

Wenn der Computer, auf dem Sie Tableau Server ausführen, so konfiguriert wurde, dass er die Verbindung zum Internet über einen Forward-Proxy herstellt, führen Sie vor Ausführung dieses Befehls die im Abschnitt [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm) beschriebenen Schritte aus.

### Synopse

`tsm licenses deactivate --license-key <product-key> [global options]`

### Optionen

\-f, --license-file <Rücksende\_Datei.tlr>

Für die Offline-Deaktivierung erforderlich.

Gibt die Lizenzdatei (<Datei>.tlf) für die Offline-Deaktivierung an.

\-k, --license-key <product-key>

Für die Deaktivierung eines Product Key erforderlich.

Gibt den Product Key für die Online-Deaktivierung an.

## tsm licenses get-offline-activation-file

Generieren Sie eine Offline-Aktivierungsdatei, um Tableau Server offline zu aktivieren. Weitere Informationen finden Sie unter [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server/de-de/activate_off.htm).

**Hinweis:** Sie können jeweils nur einen Produktschlüssel aktivieren, es sei denn, Sie verwenden Server-ATR. Mit Server-ATR können Sie eine durch Kommas getrennte Liste von Produktschlüsseln in der Offline-Aktivierungsdatei bereitstellen, um mehrere Produktschlüssel gleichzeitig zu aktivieren.

### Synopse

`tsm licenses get-offline-activation-file --license-key <product-key> --output-dir <path> [global options]`

### Optionen

\-k, --license-key <product-key>

Erforderlich.

Gibt den Product Key für die Offline-Aktivierung an.

\-o, --output-dir <Pfad>

Erforderlich.

Der Speicherort, in dem die Offline-Aktivierungsdatei gespeichert werden soll. Dieser Speicherort muss vorhanden sein.

## tsm licenses get-offline-deactivation-file

Generieren Sie eine Offline-Deaktivierungsdatei, um Tableau Server offline zu deaktivieren. Weitere Informationen finden Sie unter [Offline-Deaktivieren von Tableau Server](https://help.tableau.com/current/server/de-de/deactivate_off.htm).

### Synopse

`tsm licenses get-offline-deactivation-file --license-key <product-key> --output-dir <path> [global options]`

### Optionen

\-k, --license-key <product-key>

Erforderlich.

Gibt den Product Key für die Offline-Deaktivierung an.

\-o, --output-dir <Pfad>

Erforderlich.

Ein bereits vorhandener Speicherort, in dem die Offline-Deaktivierungsdatei gespeichert werden soll.

## tsm licenses list

Listet Lizenzen auf, die in der Tableau Server-Bereitstellung aktiviert sind.

Beispielsweise würde ein Server mit fünf Creator-Lizenzen, fünf Explorer-Lizenzen, 100 Viewer-Lizenzen und Datenmanagement eine Befehlsausgabe ähnlich der folgenden bereitstellen:

![Liste der vier Tableau-Lizenzen und Details zu ihren Ablaufdaten.](/tableau/current/de-de/server/de-de/Img/license_list.png)

Die folgenden Felder werden zurückgegeben:

- **KEY**: Eine weltweit eindeutige, 16-stellige Zeichenfolge, die die Lizenz identifiziert.
- **TYP**: Beschreibt die Art der Lizenz
    - Laufzeit: Laufzeitlizenzen werden im Rahmen eines Abonnementplans gewährt und müssen verlängert werden. Das Ablaufdatum ist im Feld "LIC EXP" aufgeführt.
    - Unbefristet: Unbefristete Lizenzen werden einmal erworben und müssen nicht erneuert werden. Allerdings müssen sie für ein Update des MAINT EXP- oder des Wartungsablaufdatums aktualisiert werden.
    - Kerne: Kernlizenzen sind Lizenzen, die der Anzahl der Kerne auf den Computern entsprechen, auf denen bestimmte Tableau Server-Dienste ausgeführt werden. Kernlizenzen ermöglichen es Gastbenutzern, auf Ansichten zuzugreifen, die sich auf dem Server befinden oder in andere Webserver eingebettet sind. Im Rahmen von Kernlizenzen ist eine unbegrenzte Anzahl von Explorer- und Viewer-Benutzern möglich.
- **CREATOR**: Die Anzahl der Creator-Lizenzen, die für die Tableau Server-Bereitstellung erteilt wurden.
- **EXPLORER**: Die Anzahl der Explorer-Lizenzen, die für die Tableau Server-Bereitstellung erteilt wurden.
- **VIEWER**: Die Anzahl der Viewer-Lizenzen, die für die Tableau Server-Bereitstellung erteilt wurden.
- **DATENVERWALTUNG**: Tableau Server ist mit Datenmanagement lizenziert (`True` /`False` ). Siehe [Über Datenmanagement](https://help.tableau.com/current/server/de-de/dm_overview.htm).
- **GASTZUGANG**: Tableau Server ist für einen Gastbenutzer lizenziert. Siehe [Gastbenutzer](https://help.tableau.com/current/server/de-de/users_guest.htm). Wenn Sie einen Gastbenutzer nutzen möchten, benötigen Sie eine Kernlizenz. Siehe Feld "TYP".
- **LIC EXP**: Das Datum, an dem die Lizenz abläuft und Tableau Server nicht mehr funktioniert. Befristete Lizenzen laufen aus. Siehe Feld "TYP". Besuchen Sie das [Kundenportal](https://customer.tableausoftware.com/) von Tableau, um Lizenzen zu aktualisieren.
- **MAINT EXP**: Gilt nur für unbefristete Legacy-Lizenzen (TYP = "Unbefristet"). Für befristete Lizenzen wird im Feld `N/A` angegeben. "MAINT EXP" zeigt das Datum an, an dem der Wartungsvertrag für die Tableau Server-Bereitstellung ausläuft. Ausführliche Informationen zum Aktualisieren des Produktschlüssels finden Sie unter [Aktualisieren des Ablaufdatums und der Attribute für den Produktschlüssel](https://help.tableau.com/current/server/de-de/license_refresh.htm). Besuchen Sie das [Tableau-Kundenportal](https://customer.tableausoftware.com/), um Ihre Käufe der Wartungslizenzen einzusehen und zusätzliche Wartungslizenzen zu erwerben.
- **UPDATABLE:** Gibt an, ob es sich bei der Lizenz um eine aktualisierbare Abonnementlizenz handelt (`True`/`False`).
- **LBLM**: Gibt an, ob die anmeldungsbasierte Lizenzverwaltung (LBLM) für die Tableau Server-Bereitstellung aktiviert ist (`True`/`False`). Wenn aktiviert, ermöglicht LBLM es Benutzern, sich bei Tableau Server anzumelden, um ihre Instanz von Tableau Desktop oder Prep zu lizenzieren, anstatt einen Produktschlüssel einzugeben. Weitere Information zu LBLM finden Sie unter [Login-basierte Lizenzverwaltung](https://help.tableau.com/current/server/de-de/license_lblm.htm).
- **SERVERMANAGEMENT**: Tableau Server ist für Advanced Management lizenziert (zuvor Server Management Add-on) (`True`/`False`). Weitere Informationen zu Advanced Management finden Sie unter [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server/de-de/itm_intro.htm).

### Synopse

`tsm licenses list [global options]`

## tsm licenses refresh

Aktualisieren Sie das Wartungsablaufdatum sämtlicher Lizenzschlüssel für Tableau Server.

Wenn der Computer, auf dem Sie Tableau Server ausführen, so konfiguriert wurde, dass er die Verbindung zum Internet über einen Forward-Proxy herstellt, führen Sie vor Ausführung dieses Befehls die im Abschnitt [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm) beschriebenen Schritte aus.

### Synopse

`tsm licenses refresh [global options]`

## Globale Optionen

\-h, --help

Optional.

Hilfe zum Befehl anzeigen.

\-p, --password <Kennwort>

Zusammen mit `-u` oder `--username` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie das Kennwort für den in `-u` oder `--username` angegebenen Benutzer an.

Wenn das Kennwort Leerzeichen oder Sonderzeichen enthält, schließen Sie es in Anführungszeichen ein:

`--password "my password"`

\-s, --server https://<hostname>:8850

Optional.

Adresse, die für Tableau Services Manager verwendet wird. Die URL muss mit `https` beginnen, Port 8850 enthalten und den Servernamen nicht als IP-Adresse verwenden. Zum Beispiel `https://<tsm_hostname>:8850`. Wenn kein Server angegeben wird, dann wird `https://<localhost | dnsname>:8850` verwendet.

\--trust-admin-controller-cert

Optional.

Verwenden Sie dieses Flag, um dem selbstsignierten Zertifikat auf dem TSM-Controller zu vertrauen. Weitere Informationen zu vertrauenswürdigen Zertifikaten und CLI-Verbindungen finden Sie unter [Verbinden von TSM-Clients](https://help.tableau.com/current/server/de-de/tsm_overview.htm#Connecti).

\-u, --username <Benutzer>

Zusammen mit `-p` oder `--password` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie ein Benutzerkonto an. Wenn Sie diese Option nicht einschließen, wird der Befehl mit den Anmeldeinformationen ausgeführt, mit denen Sie sich angemeldet haben.