---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02e61a202a22ac92f23c14ae70a195205e6e81429b6aec17b2d15da5b5c28fe8
title: Richtlinien für CSV-Importdatei
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/csvguidelines.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/csvguidelines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0c52751059c64410645579a747b6c43b421e9248f6be9fb3e1a491784b88a78
description: CSV file format guidelines for bulk importing users into Tableau Cloud and Tableau Cloud Manager, with required columns.
---
[Zum Hauptinhalt springen](#main-content)

# Richtlinien für CSV-Importdatei

Sie können Benutzer massenweise hinzufügen, indem Sie eine CSV-Datei (durch Komma getrennte Werte) mit Benutzerinformationen erstellen und die Datei dann importieren. Sie können Attribute in die CSV-Datei mit einfügen (z. B. Lizenzstufe und Veröffentlichungszugriff), damit diese während des Importvorgangs auf die Benutzer, die Sie importieren, angewendet werden.

In diesem Thema werden die Details der CSV-Datei behandelt. Zum Importieren von Benutzern mithilfe der CSV haben Sie die folgenden Möglichkeiten:

- Sie können die Server- oder Site-Verwaltungsseiten verwenden. Weitere Informationen finden Sie unter [Importieren von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_import.htm).
- Sie können das Dienstprogramm `tabcmd` verwenden. Weitere Informationen finden Sie unter [createsiteusers Dateiname.csv](https://help.tableau.com/current/server-linux/de-de/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894).

Sie können Benutzer auf der Site- oder Serverebene importieren. Wenn Sie Benutzer auf den Server importieren (nicht in eine spezifische Site), werden die Benutzer keiner Site zugewiesen und als nicht lizenziert importiert.

**Hinweis:** Sofern nicht anders angegeben, gelten die in diesem Thema angegebenen Richtlinien für Tableau Server bei Konfiguration mit oder ohne [Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm).

## CSV-Dateiformatanforderungen

Für die CSV-Datei zum Importieren von Benutzern sind die folgenden Formatierungsanforderungen zu beachten:

- Keine Spaltenüberschriften. Tableau Server nimmt an, dass jede Zeile in der Datei einen Benutzer darstellt.
- Das UTF-8-Format mit der Bytereihenfolge-Markierung (Byte-Order Mark, BOM) wird nur beim Importieren in Sites unterstützt. Verwenden Sie beim Importieren in Tableau Cloud Manager das UTF-8-Format und entfernen Sie jegliche BOM aus Ihren Dateien.
    - Zeichensatzcodierungen (wie BIG-5) müssen in UTF-8 konvertiert werden. Sie können dies vornehmen, indem Sie die Datei in einem Text-Editor öffnen und den Befehl Speichern unter verwenden.
    - Wenn das `@`\-Zeichen im Feld **username** für etwas anderes als ein Domänentrennzeichen vorhanden ist, muss es im hexadezimalen Format angegeben sein: `\0x40`. Beispiel: So müsste `user@fremont@mycompany.com` in Form von `user\0x40fremont@mycompany.com` angegeben werden.

## Erforderliche Spaltenstruktur in der CSV-Datei

Die Datei sollte keine Kopfzeile enthalten. Es müssen nicht alle Spalten ausgefüllt sein, aber die erforderliche Spaltenstruktur muss beibehalten werden, indem alle erwarteten Kommatrennzeichen eingefügt werden.

Die Spaltenstruktur variiert je nach dem Produkt und dem Importtool. Stellen Sie sicher, dass Sie die korrekte Struktur für Ihre Umgebung verwenden:

- **Tableau Cloud:** Benutzername, Kennwort, Anzeigename, Lizenzstufe, Administratorstufe, Veröffentlichungsfunktion, E-Mail-Adresse
- **Tableau Cloud mit Tableau Cloud Manager (TCM):** Mandanten- oder Site-URI, Benutzername, Kennwort, Anzeigename, Lizenzstufe, Administratorstufe, Veröffentlichungsfunktion, E-Mail-Adresse, Authentifizierungstyp
- **Tableau Server:** Benutzername, Kennwort, Anzeigename, Lizenzstufe, Administratorstufe, Veröffentlichungsfunktion, E-Mail-Adresse
- **Tableau Server mit Identitätspools:** Benutzername, Kennwort, Anzeigename, Lizenzstufe, Administratorstufe, Veröffentlichungsfunktion, E-Mail-Adresse, Name des Identitätspools, Bezeichner

Weitere Informationen zu den möglichen Werten für die einzelnen Spalten finden Sie weiter unten im Abschnitt „Spaltendetails“.

> [!WARNING]
> 
> **Wichtig:** Die Reihenfolge der Spalten ist unbedingt zu beachten. Die erste Spalte wird als Benutzername behandelt, die zweite als Kennwort, die dritte als Anzeigename usw., und das unabhängig vom Inhalt der Spalten. Wenn Sie Werte für ein Feld auslassen, müssen Sie dennoch das Kommatrennzeichen für das Feld einbeziehen.

## Spaltendetails für Tableau Server

**Hinweis**: Wenn Sie nicht bei einer bestimmten Site angemeldet sind und Benutzer auf der Serverebene importieren, können Sie nur die Site-Rollen „Serveradministrator“ und „Unlicensed“ zuweisen.

Spaltenstruktur für die CSV-Datei: `username, password, display name, license level, admin level, publishing capability, email address`

### Spaltendetails 

**Username:** _Erforderlich_. Der Anzeigename des Benutzers.

- Wenn der Server für die Verwendung von Active Directory konfiguriert ist, muss dieser Wert mit einem Benutzer übereinstimmen, der in Active Directory definiert wurde. Wenn der Benutzername nicht domänenübergreifend eindeutig ist, geben Sie die Domäne als Bestandteil des Benutzernamens an (z. B. `example\Adam` oder `adam@example`).
- Beim Hinzufügen von Benutzern zu einer [Identitätspool](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm) müssen Sie Folgendes sicherstellen:

- Beim Hinzufügen eines Benutzers zu einem Identitätspool, der AD als Identitätsspeicher verwendet, müssen Sie sicherstellen, dass Sie als Benutzernamen den AD-Wert "sAMAccountName" verwenden.
- Wenn Sie einen Benutzer zu einem Identitätspool hinzufügen, der LDAP als Identitätsspeicher verwendet, müssen Sie sicherstellen, dass Sie als Benutzernamen den LDAP-Wert "username" verwenden.

**Password:** Das Kennwort für den Benutzer. Ob diese Spalte erforderlich ist oder nicht, hängt von der Konfiguration des Servers ab:

- Lokale Authentifizierung: _Erforderlich_. Die Durchsetzung des erforderlichen Kennwortfeldes begann in Tableau Server 2024.2. Weitere Informationen finden Sie in dem Knowledge-Artikel [Unexpected “errorCode=134” occurs when attempting to add users via tabcmd in Tableau Server 2024.2](https://help.salesforce.com/s/articleView?id=002277940&type=1) (Bei dem Versuch, Benutzer über tabcmd in Tableau Server 2024.2 hinzuzufügen, tritt der unerwartete Fehler „errorCode=134“ auf).
- Active Directory: _Ignoriert_. Als Best Practice wird empfohlen, diese Spalte leer zu lassen.

**Display name:** Der Anzeigename ist Teil der Informationen, die verwendet werden, um einen Benutzer auf dem Server zu identifizieren. Ob diese Spalte verwendet wird oder nicht, hängt von der Konfiguration des Servers ab:

- Lokale Authentifizierung: Wenn der Anzeigename des Benutzers bereits verwendet wird, aktualisiert Tableau Server die vorhandenen Benutzerinformationen mit den Einstellungen aus der CSV-Datei.
- Active Directory: _Ignoriert_. Als Best Practice wird empfohlen, diese Spalte leer zu lassen.

**License level:** Kann **Creator**, **Explorer**, **Viewer** oder **Unlicensed** sein.

- Wenn die Lizenzstufe „Creator“ lautet, muss die Veröffentlichungsfunktion den Wert „Yes/True/1“ haben.
- Wenn Sie eine benutzerbasierte Serverinstallation haben und das Hinzufügen von Benutzern die Anzahl der Benutzer überschreiten würde, die für Ihre Lizenz zulässig sind, werden die Benutzer als nicht lizenzierte Benutzer hinzugefügt.
- Wenn Sie `tabcmd` verwenden und die Lizenz angeben, aber das Importieren von Benutzern Ihre Lizenzbegrenzungen überschreiten würde, werden Benutzer als „Nicht lizenziert“ importiert.

**Administrator level**: Kann **System**, **Site** oder **None** sein und bestimmt, ob der Benutzer als Administrator importiert wird.

- „System“ = Serveradministrator, „Site“ = Site-Administrator und „None“ = Kein Administrator.
- Wenn Sie nicht bei einer bestimmten Site angemeldet sind und Benutzer auf der Serverebene importieren, können Sie nur die Site-Rollen „Serveradministrator“ und „Unlicensed“ zuweisen.
- Wenn Sie zum Importieren von Benutzern die Webbenutzeroberfläche verwenden, können Sie die Site-Rolle „Administrator“ nur dann auf „System“ festlegen, wenn Sie die Datei auf der Serverebene („Alle Sites“) importieren. Wenn Sie bei einer bestimmten Site angemeldet sind und in der „Administrator“-Spalte für einen Benutzer in der CSV-Datei der Wert „System“ festgelegt ist, importiert Tableau Server den Benutzer als Site-Administrator.

**Publishing capability**: Kann **Yes/True/1** oder **No/False/0** sein. Wenn Sie die Webbenutzeroberfläche verwenden, wird die „Veröffentlicher“-Einstellung nur dann verwendet, wenn Sie den Importvorgang ausführen, während Sie bei einer bestimmten Site angemeldet sind.

- Wenn die Lizenzstufe „Creator“ lautet, muss die Veröffentlichungsfunktion den Wert „Yes/True/1“ haben.
- Wenn die Lizenzstufe „Explorer“ ist, hängt es vom Wert der Veröffentlichungsfunktion ab, ob die Site-Rolle „Explorer (kann veröffentlichen)“ oder „Explorer“ lautet.
- Wenn die Lizenzstufe „Viewer“ oder „Unlicensed“ ist, ist der Benutzer nicht in der Lage, zu veröffentlichen – unabhängig vom Wert dieser Spalte.

**Email address:** Die E-Mail-Adresse ist Teil der Informationen, die verwendet werden, um einen Benutzer auf dem Server zu identifizieren. Wenn die E-Mail-Adresse bereits verwendet wird, aktualisiert Tableau Server die vorhandenen Benutzerinformationen mit den Einstellungen in der CSV-Datei.

Leer gelassene Spalten müssen weiterhin durch Kommas getrennt werden, damit die Spaltenstruktur beibehalten wird.

### Identitätspools

Beim Hinzufügen von Benutzern zu einem Identitätspool sind zusätzlich zu den Standardspalten noch die folgenden Spalten erforderlich:

Spaltenstruktur für die CSV-Datei: `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`

Details zu den zusätzlichen Spalten:

**Name des Identitätspools:** Der Name des Identitätspools, dem der Benutzer hinzugefügt werden soll. Wenn Sie einem Identitätspool Benutzer hinzufügen und dabei den Identitätspool-Namen nicht angeben, werden Benutzer dem zu Beginn (von TSM konfigurierten) Pool hinzugefügt (d.h. der Gruppe von Benutzern, die während der Einrichtung von Tableau Server in TSM bereitgestellt wurden).

**ID:** Die ID für den Benutzer, den Sie hinzufügen möchten. IDs werden nur zum Abgleichen von Identitäten verwendet. Weitere Informationen finden Sie unter [Benutzernamen und Kennungen in Tableau](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm#usernames_identifiers).

- Lokale Authentifizierung: _Optional_
- Active Directory oder LDAP: _Erforderlich_

#### Massenweises Hinzufügen von Benutzern mit Identitätspools

Mit dem CSV-Importprozess können Sie Folgendes tun:

- Massenweises Hinzufügen von Benutzern zu zusätzlichen Identitätspools. **Hinweis:** Sie können den CSV-Importprozess nicht verwenden, um den Identitätspool, dem ein Benutzer bereits angehört, durch einen anderen Identitätspool zu ersetzen. Wenn Sie einen vorhandenen Benutzer mit einem anderen Identitätspoolwert hinzufügen, wird dieser diesem zusätzlichen Identitätspool hinzugefügt.
- Fügen Sie Identifikatoren massenweise für Benutzer hinzu, die noch keine haben. **Hinweis:** Wenn Sie für einen Benutzer im selben Pool eine andere Kennung hinzufügen, wird die vorhandene Kennung für diesen Benutzer nicht ersetzt. Stattdessen wird für diesen Benutzer ein neuer Kennungsdatensatz erstellt.

### CSV-Importbeispiele für Tableau Server

> [!TIP]
> 
> **Tipp**: Denken Sie daran, dass die Struktur wie folgt lautet: `username, password, display name, license level, admin level, publishing capability, email address`.

Das folgende Beispiel zeigt eine CSV-Datei, die Informationen für verschiedene Benutzer enthält.

henryw,henrypassword,Henry Wilson,Creator,None,yes,henryw@example.com  
freds,fredpassword,Fred Suzuki,Viewer,None,no,freds@example.com  
alanw,alanpassword,Alan Wang,Explorer,Site,yes,alanw@example.com  
michellek,michellepassword,Michelle Kim,Creator,System,yes,michellek@example.com

- Wenn Sie diese Datei importieren, während Sie eine Site verwalten, werden zu dieser Site vier Benutzer hinzugefügt. Die `Administrator`\-Einstellung für den Benutzer Michelle lautet `System`. Da Sie jedoch die Benutzer in eine Site importieren, erhält Michelle von Tableau Server die Site-Rolle „Site-Admin Creator“ zugewiesen. Drei der Benutzer können Veröffentlichungen vornehmen.
- Wenn Sie diese Datei importieren, während Sie den Server verwalten, werden dem Server vier Benutzer hinzugefügt, sie werden jedoch zu keiner Site hinzugefügt. Es wird nur ein Benutzer als Serveradministrator importiert. Die restlichen Benutzer werden auf "Unlicensed" festgelegt.

#### Beispiele für Identitätspools

> [!TIP]
> 
> **Tipp**: Denken Sie daran, dass die Struktur wie folgt lautet: `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`.

Das folgende Beispiel zeigt eine CSV-Datei, die Informationen zu zwei Benutzern enthält, die einem Identitätspool hinzugefügt werden.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors,fsuzuki

Das folgende Beispiel zeigt eine CSV-Datei, die Informationen zu zwei Benutzern enthält, die einem zusätzlichen Identitätspool hinzugefügt werden.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors 2,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors 2,fsuzuki

Das folgende Beispiel zeigt eine CSV-Datei, die Informationen für zwei Benutzer ohne vorhandene Identifikatoren enthält.

janes,janepassword,Jane Smith,Viewer,None,yes,jsmith@myco.com,General Contractors,jwang  
laurar,laurapassword,Laura Rodriguez,Creator,None,no,lrodriguez@myco.com,General Contractors,jrodriguez

### Verbessern der Leistung bei großen CSV-Dateien über tabcmd

**Hinweis:** Diese Einstellungen gelten für Tableau Server bis zur Version 2022.1. Der Such- und Indexdienst, den diese Einstellungen betreffen, ist seit Version 2022.3 veraltet und in Version 2023.3 vollständig eingestellt.

Serveradministratoren können Servereinstellungen aktivieren, die der Leistungssteigerung beim Import großer CSV-Dateien über tabcmd-Befehle dienen. Dazu können Sie den Befehl `tsm configuration set` mit den folgenden Optionen nutzen:

- `vizportal.csv_user_mgmt.index_site_users`
- `vizportal.csv_user_mgmt.bulk_index_users`
- `searchserver.index.bulk_query_user_groups`

Im Wesentlichen wird mit diesen Optionen die Indexierung von Benutzern nach der Verarbeitung der CSV-Datei vorgenommen, statt nach der Reihenfolge, in der sie in der Datenbank des Servers hinzugefügt wurden. Dies verringert die Anzahl der Aufrufe bei Datenbank und Speicher, die für die Verarbeitung der Datei erforderlich sind. Diese `tsm configuration set`\-Optionen gelten für die Befehle `tabcmd createsiteusers`, `deletesiteusers`, `addusers` und `removeusers`.

Beschreibungen dieser Einstellungen finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm).

## CSV-Einstellungen und Site-Rollen

Über die Lizenzstufe, den Administrator und die Einstellungen für einen Benutzer wird angegeben, wie die Site-Rolle des Benutzers während des Imports festgelegt wird. Nachfolgend wird gezeigt, wie Site-Rollen in der CSV erfasst sein sollten.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 30%;"><col style="width: 20%;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Site-Rolle</td><td style="font-weight: bold;">License level</td><td style="font-weight: bold;">Administrator level</td><td style="font-weight: bold;">Publishing capability</td></tr><tr><td><p><b>Serveradministrator </b></p><p><i>Diese Rolle ist nur gültig, wenn Sie Benutzer importieren, während Sie den Server verwalten (d.h. nicht bei einer bestimmten Site angemeldet sind). </i></p></td><td>Jede Site-Rolle außer „Serveradministrator“ nimmt immer eine Creator-Lizenz in Anspruch, sofern verfügbar. Wenn keine Creator-Lizenz verfügbar ist, finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/unlicensed.htm" class="xref">Fehlerbehebung bei der Lizenzierung</a> Informationen zur Vorgehensweise von Tableau Server in einem solchen Fall.</td><td>System</td><td>True</td></tr><tr><td><p><b>Site-Admininistrator-Creator</b> oder <b>Site-Administrator-Explorer</b></p><p><i>Diese Rollen sind nur gültig, wenn Sie Benutzer importieren, während Sie bei einer bestimmten Site angemeldet sind.</i></p></td><td>Creator oder Explorer</td><td>Site</td><td>True</td></tr><tr><td><b>Creator</b></td><td>Creator</td><td>None</td><td>True</td></tr><tr><td><b>Explorer (kann veröffentlichen)</b></td><td>Explorer</td><td>None</td><td>True</td></tr><tr><td><b>Explorer</b></td><td>Explorer</td><td>None</td><td>False</td></tr><tr><td><b>Viewer</b></td><td>Viewer</td><td>None</td><td>False</td></tr><tr><td><b>Unlicensed</b></td><td>Unlicensed</td><td>None</td><td>False</td></tr></tbody></table>