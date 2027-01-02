---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fe4c38c393236992760db68b027fef42520424c56506a62d481dcb4425d1a6b
title: Login-basierte Lizenzverwaltung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/license_lblm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/license_lblm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8358033c185c36c9a8c122dc3a8cdf83b7461ba88726c0f17fbcc8aae90dc4ec
description: Activate Tableau Desktop using login-based license management with Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Login-basierte Lizenzverwaltung

Anmeldungsbasierte Lizenzverwaltung unterstützt Sie bei der Verwaltung der Lizenzierung von Benutzern mit Creator-Rollen in Tableau Server und Tableau Cloud.Benutzer mit Explorer- oder Viewer-Rolle können diese Funktion nicht verwenden. Wenn Sie rollenbasierte Abonnements mit Tableau Server oder Tableau Cloud verwenden, können Sie mit Anmeldungsbasierte Lizenzverwaltung Ihre Lizenzverwaltung vereinfachen, um getrennte Produktschlüssel für Tableau Desktop und Tableau Prep Builder zu beseitigen.Sie müssen nur einen oder mehrere Produktschlüssel für On-Premise-Versionen von Tableau Server verwalten, oder im Fall von Tableau Cloud müssen Sie gar keine Produktschlüssel verwalten.

Sie benötigen lediglich eine Tableau Server\- oder Tableau Cloud\-Site zum Autorisieren einzelner Tableau Desktop\- oder Tableau Prep Builder\-Lösungen.Anmeldungsbasierte Lizenzverwaltung ist für jede Produktionsinstanz Ihrer Tableau Server\-Bereitstellung aktiviert.Sie können Benutzern, die Tableau Server, Tableau Desktop und Tableau Prep Builder zur Lizenzaktivierung und zur zentralen Lizenzverwaltung nutzen, Creator-Rollen zuweisen.Zusätzlich gibt Ihnen Anmeldungsbasierte Lizenzverwaltung eine bessere Übersicht über Ihre Lizenznutzung.

Sie können Verwaltungsansichten in Tableau Server und Tableau Cloud verwenden, um die Zuweisung und die Verwendung der Creator-Plätze an einem Ort anzuzeigen.Verwaltungsansichten stellen dahingehend Informationen bereit, wer Ihre Creator-Lizenzen verwendet. Zudem zeigen sie die neueste Lizenzlease und -version von Tableau Desktop und Tableau Prep Builder an und unterstützen Sie somit bei der Überwachung Ihrer Tableau-Bereitstellungen.

Anmeldungsbasierte Lizenzverwaltung wird von den folgenden Tableau-Produkten unterstützt:

- Tableau Cloud
- Tableau Server
- Tableau Desktop
- Tableau Prep Builder

Wenn Ihr Tableau Server nicht für Anmeldungsbasierte Lizenzverwaltung aktiviert ist, wenden Sie sich an Ihren Tableau-Vertriebsmitarbeiter, um einen speziellen Anmeldungsbasierte Lizenzverwaltung\-aktivierten Produktschlüssel zu erhalten.

## Wie die Login-basierte Lizenzverwaltung funktioniert

Wenn Anmeldungsbasierte Lizenzverwaltung verwendet wird, nimmt Tableau Desktop oder Tableau Prep Builder in regelmäßigen Abständen Kontakt mit Tableau Server oder Tableau Cloud auf, um zu überprüfen, ob der Benutzer ein Creator ist, und um eine Berechtigung zum Ausführen zu erhalten.Tableau Server oder Tableau Cloud kontaktiert den von Tableau gehosteten ATR-Dienst (Authorization-to-Run), um zu überprüfen, ob der Tableau Desktop\-Client aktiviert werden darf.Der auf AWS gehostete ATR-Dienst überprüft und verwaltet die Lizenz und die Länge des Autorisierungszeitfensters.Die folgenden Diagramme zeigen den Kommunikationsprozess zwischen dem Client Tableau Server oder Tableau Cloud und dem Lizenzierungsdienst.

Tableau verwendet die allgemeinen Ports (80 und 443) zum Erstellen von Internetanforderungen.In den meisten Fällen sind der Computer, auf dem Tableau Desktop oder Tableau Prep Builder installiert ist, und das Netzwerk, auf dem die Anwendungen ausgeführt werden, bereits so konfiguriert, dass der erforderliche Zugriff erlaubt wird.Weitere Informationen zu den von Tableau verwendeten Ports finden Sie unter [Tableau Services Manager-Ports](https://help.tableau.com/current/server-linux/de-de/ports.htm).

#### Anmeldungsbasierte Lizenzverwaltung mit Tableau Cloud

![Ein Diagramm, das den Kommunikationsprozess zwischen der Lizenz und den Lizenzierungskomponenten für die Login-basierte Lizenzverwaltung mit Tableau Cloud zeigt.](/tableau/current/de-de/server-linux/de-de/Img/virtual_desktop_online_lblm.png)

#### Anmeldungsbasierte Lizenzverwaltung mit Tableau Server

![Ein Diagramm, das den Kommunikationsprozess zwischen der Lizenz und den Lizenzierungskomponenten für die Login-basierte Lizenzverwaltung mit Tableau Server zeigt.](/tableau/current/de-de/server-linux/de-de/Img/virtual_desktop_server_lblm.png)

1. Installieren Sie Tableau Desktop oder Tableau Prep Builder und wählen Sie **Aktivieren mit Ihren Anmeldeinformationen** aus.Melden Sie sich bei Ihrer Tableau Cloud\- oder Tableau Server\-Site an.
2. Tableau Cloud oder Tableau Server überprüft, ob Sie ein Creator sind.Wenn nicht, erhalten Sie eine Fehlermeldung.Wenn ja, kommuniziert Tableau Cloud oder Tableau Server mit dem ATR-Dienst.
3. Der ATR-Dienst gibt einen ATR-Lease an Tableau Cloud oder Tableau Server zurück.
4. Tableau Cloud oder Tableau Server stellt einen ATR-Lease für Tableau Desktop oder Tableau Prep Builder zum Abschluss der Aktivierung bereit.

## Nutzung der Lizenzverwaltung auf Anmeldebasis

Zum Verwenden von Login-basierter Lizenzverwaltung müssen Sie entweder Tableau Cloud verwenden oder Tableau Server installieren und es mit einem Anmeldungsbasierte Lizenzverwaltung\-fähigen Produktschlüssel aktivieren.Dem Endbenutzer muss die Rolle Creator auf Tableau Cloud oder Tableau Server zugewiesen sein, und dieser Benutzer muss Tableau Desktop installieren.Auch wenn der Benutzer Tableau Desktop auf bis zu zwei Computern aktivieren kann, muss nur ein einziger Creator\-Platz zugeteilt werden.

**Hinweis**: Seit Version 2023.1 von Tableau Server wird LBLM in Offline-Bereitstellungen unterstützt.Um Tableau Server mit aktiviertem LBLM bereitzustellen, müssen Sie Tableau Server für die Verwendung des ATR-Dienstes (Authorization-To-Run) konfigurieren.Weitere Informationen dazu finden Sie unter [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate_off.htm).

### Schritt 1: Installieren von Tableau Server

Wenn Sie Tableau Server bereits installiert haben, fahren Sie mit [(Optional) Schritt 2: Ändern der anmeldungsbasierten Lizenzverwaltungseinstellungen](#Step_2).Andernfalls müssen Sie Tableau Server installieren:

1. Informationen zum Installieren von Tableau Server finden Sie im Kapitel [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm).
2. Während der Aktivierung müssen Sie einen Produktschlüssel für Tableau Server eingeben, der das rollenbasierte Abonnement und die anmeldungsbasierte Lizenzverwaltung unterstützt.
3. Fügen Sie Ihrer Tableau Server\-Instanz Benutzer hinzu, und legen Sie sie auf eine der drei Creator-Rollen fest: "Serveradministrator", "Site-Administrator-Creator" oder "Creator".Dadurch wird diesen Benutzern auf Tableau Server eine Creator-Lizenz zugewiesen.Für weitere Informationen siehe [Site-Rollen für Benutzer festlegen](https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm).

> [!IMPORTANT]
> 
> **Wichtig:** Falls Sie verbundene Clients und Anmeldungsbasierte Lizenzverwaltung verwenden, sollten Sie [die automatische Client-Authentifizierung nicht deaktivieren](https://help.tableau.com/current/server-linux/de-de/devices_connected_credentials.htm).Darüber hinaus sollten Sie sich nach der Aktivierung von Anmeldungsbasierte Lizenzverwaltung nicht auf der Benutzeroberfläche des verbundenen Desktops von Tableau Server abmelden.Andernfalls kann Anmeldungsbasierte Lizenzverwaltung die Lizenzaktivierung nicht automatisch aktualisieren und keine aktuelle Daten für den LBLM-Nutzungsbericht auf Tableau Server oder Tableau Cloud bereitstellen.Weitere Informationen zum verbundenen Desktop finden Sie unter [Automatisches Aufrechterhalten der Verbindung zwischen Tableau Desktop und Tableau Server oder Tableau Online](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm#automatically-keep-tableau-desktop-connected-to-tableau-server-or-online).

### (Optional) Schritt 2: Ändern der anmeldungsbasierten Lizenzverwaltungseinstellungen

Anmeldungsbasierte Lizenzverwaltung ist standardmäßig für Tableau Cloud, Tableau Server und Tableau Desktop aktiviert.Sie können jedoch einige Anmeldungsbasierte Lizenzverwaltung\-Einstellungen ändern.

Deaktivieren von Anmeldungsbasierte Lizenzverwaltung auf Tableau Server

Obwohl Anmeldungsbasierte Lizenzverwaltung die bevorzugte Aktivierungsmethode für Tableau Desktop und Tableau Prep Builder ist, gibt es in Ihrem Unternehmen möglicherweise Tableau Server\-Installationen, die zu Testzwecken verwendet werden und Anmeldungsbasierte Lizenzverwaltung nicht verwenden müssen.Auf Tableau Server können Sie das Befehlszeilenprogramm von Tableau Services Manager (TSM) benutzen, um Login-basierte Lizenzverwaltung auszuschalten.

Um Anmeldungsbasierte Lizenzverwaltung zu deaktivieren, geben Sie in der Eingabeaufforderung Folgendes ein:

`tsm configuration set -k licensing.login_based_license_management.enabled -v false`

`tsm pending-changes apply`

Ändern Sie bei der Installation die Anmeldungsbasierte Lizenzverwaltung-Einstellungen in Tableau Desktop oder Tableau Prep Builder.

Um die Anmeldungsbasierte Lizenzverwaltung\-Einstellungen in der Befehlszeile zu ändern, können Sie die Installer-EXE-Datei über die Befehlszeile Ihres Computers als Administrator ausführen.Wenn Sie die MSI-Dateien extrahieren müssen, befolgen Sie die Anweisungen unter [Extrahieren und Ausführen des Windows(MSI)-Installationsprogramms](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm#msi).

Um eine andere Dauer als den Standardwert von 14 Tagen/1209600 Sekunden zu verwenden, fügen Sie den Switch `ATRREQUESTEDDURATIONSECONDS` hinzu.Beispiel:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=43200`

Der Befehl muss aus dem Verzeichnis ausgeführt werden, in dem sich die ausführbare Installationsdatei (EXE) befindet, oder Sie müssen den vollständigen Verzeichnispfad der .exe-Datei auf dem Computer angeben.Führen Sie das Einrichtungsprogramm nicht von einem freigegebenen Verzeichnis in Ihrem Netzwerk aus.Laden Sie die Datei ".exe file" stattdessen auf ein Verzeichnis auf dem Computer herunter, von dem aus Sie die Installation vornehmen.

Das folgende Beispiel zeigt den Windows-Installationsbefehl, der eine Login-basierte Lizenzverwaltung beendet:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

oder

`tableauPrepBuilder-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

Um die Standard-URL für Tableau Server festzulegen, die Benutzer bei Verwendung von Anmeldungsbasierte Lizenzverwaltung für die Aktivierung verwenden sollen, fügen Sie die Option `ACTIVATIONSERVER` oder `WorkGroupServer` hinzu.

So aktualisieren Sie die ausführbare Datei:

`tableauDesktop-64bit-2021-4-0.exe /quiet /norestart ACCEPTEULA=1 ACTIVATIONSERVER=http://<tableau_server_url>`

So aktualisieren Sie die Registrierung:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2024.2\Settings /f /v WorkGroupServer /d https://<tableau_server_url>`

**Hinweis:** Die Option `ACTIVATIONSERVER` ist nur für die Erstaktivierung vorgesehen.Wenn Sie sich zuvor bei dieser Version von Tableau angemeldet haben, verwenden Sie die Option `WorkGroupServer` (Windows) bzw. `WorkgroupServer` (macOS).Beispiel: Wenn Sie Tableau Desktop unter Windows verwenden und sich zuvor erfolgreich angemeldet haben, verwenden Sie die Option `WorkGroupServer`, um einen Aktivierungsserver anzugeben.Auf Tableau Desktop unter macOS verwenden Sie die Option `WorkgroupServer`.Unter macOS wird bei dieser Option zwischen Groß- und Kleinschreibung unterschieden und ein kleines "g" verwendet.

Ändern Sie die Login-basierte Lizenzverwaltung auf Tableau Desktop, indem Sie die Registrierung bearbeiten

Wenn Tableau Desktop bereits installiert ist, können Sie die Anmeldungsbasierte Lizenzverwaltung\-Einstellungen ändern, indem Sie die Windows-Registrierung bearbeiten.

So deaktivieren Sie Anmeldungsbasierte Lizenzverwaltung:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d disabled`

So wird Anmeldungsbasierte Lizenzverwaltung zur einzigen Login-Option:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d required`

Alternativ können Sie Anmeldungsbasierte Lizenzverwaltung aktivieren, deaktivieren oder vorschreiben, indem Sie direkt die Registrierung bearbeiten:

1. Erstellen Sie auf dem Computer, auf dem Tableau Desktop ausgeführt wird, als Administrator eine Sicherung der Registrierungsdatei, bevor Sie Änderungen daran vornehmen.
2. Bearbeiten Sie die Registrierung, und suchen Sie in `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau` die Struktur mit dem Namen "ATR". Ändern Sie den Wert "LBLM", um die gewünschte Einstellung anzugeben:
    
    1. Name: LBLM.
    2. Daten: aktiviert, deaktiviert oder erforderlich.
3. Starten Sie Tableau neu, damit die Änderungen wirksam werden.

Ändern der Anmeldungsbasierte Lizenzverwaltung-Einstellungen in Tableau Desktop unter macOS

Um die Anmeldungsbasierte Lizenzverwaltung\-Einstellungen unter macOS zu ändern, führen Sie die folgenden Befehle in einem Terminalfenster aus, um die Einstellungsdatei zu aktualisieren, und installieren oder starten Sie Tableau Desktop dann neu.

So deaktivieren Sie Anmeldungsbasierte Lizenzverwaltung:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "disabled"`

So wird Anmeldungsbasierte Lizenzverwaltung zur einzigen Login-Option:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

So legen Sie die Standard-URL für den Tableau Server fest, den Benutzer für die Aktivierung verwenden sollen, wenn sie Anmeldungsbasierte Lizenzverwaltung unter macOS verwenden.

Erstmalige Aktivierung:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

Nachfolgende Aktivierungen:

`sudo defaults write /Library/Preferences/com.tableau.Tableau-<version> Settings.WorkgroupServer "https://<tableau_server_url>"`

**Hinweis:** Bei Tableau Desktop unter macOS würden Sie die Option `WorkgroupServer` verwenden.Unter macOS wird bei dieser Option zwischen Groß- und Kleinschreibung unterschieden und ein kleines "g" verwendet.

#### Anmeldungsbasierte Lizenzverwaltung\-Einstellungen

Sie verwenden die folgenden Einstellungen, um Anmeldungsbasierte Lizenzverwaltung zu ändern und die ATR-Dauer und die Aktivierungsserver-URL festzulegen.

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 154px;"><col style="width: 155px;"><col style="width: 587px;"></colgroup><tbody><tr><td><b>Einstellung</b></td><td><b>Wert</b></td><td><b>Beschreibung</b></td></tr><tr><td><code>LBLM</code></td><td>aktiviert, deaktiviert oder erforderlich</td><td><p>Wenn auf <code>enabled</code> gesetzt (was die Standardeinstellung ist), werden in den Lizenzierungsbildschirmen die beiden Aktivierungsoptionen (Produktschlüssel oder Anmeldeinformationen) angezeigt.</p><p>Wenn auf <code>disabled</code> gesetzt, wird <span class="mc-variable Variables.IBA_lowercase variable">Anmeldungsbasierte Lizenzverwaltung</span> in den Lizenzierungsbildschirmen nicht angezeigt.</p><p>Wenn auf <code>required</code> gesetzt, ist <span class="mc-variable Variables.IBA_lowercase variable">Anmeldungsbasierte Lizenzverwaltung</span> die einzige Möglichkeit, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> zu aktivieren (wenn der Lizenzierungsbildschirm angezeigt wird, wird dort für die Aktivierung nur die Option „Anmeldeinformationen“ angeboten).</p><p class="note"><b>Hinweis:</b> Ist <code>LBLM</code> auf "aktiviert" oder "erforderlich" festgelegt, ist auch das Reporting aktiviert.</p></td></tr><tr><td><code>ATRREQUESTEDDURATIONSECONDS</code></td><td>1209600</td><td><p>Legt fest, wie lange (in Sekunden) der Authorization-to-Run-Dienst (ATR) ausgeführt werden kann, also wie lange eine <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>- und Tableau Prep Builder-Instanz ausgeführt werden darf.Der Standardwert beträgt 1.209.600 Sekunden (14 Tage).Verwenden Sie keine Kommas als Trennzeichen im Wert.</p></td></tr><tr><td><code>ACTIVATIONSERVER</code></td><td><p>http://&lt;tableau_server_url&gt;</p></td><td>Legt für die erstmalige Aktivierung die Standard-URL für <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> fest, die die Benutzer für die Aktivierung verwenden sollen.</td></tr><tr><td><code>WorkGroupServer</code> (Windows) <code>WorkgroupServer</code> (macOS)</td><td><p>http://&lt;tableau_server_url&gt;</p></td><td><p>Legt bei Updates für die Windows-Registrierung oder die macOS-Plist die Standard-URL für das <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> fest, die Benutzer für die Aktivierung verwenden sollen.</p><p class="note"><b>Hinweis:</b> Auf <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> unter macOS können Sie die Option "WorkgroupServer" verwenden.Unter macOS wird bei dieser Option zwischen Groß- und Kleinschreibung unterschieden und ein kleines "g" verwendet.</p></td></tr><tr><td><code>REPORTINGFREQUENCYSECONDS</code></td><td>3600</td><td>Legt den Standardwert (in Sekunden) fest, wie oft der <span class="mc-variable Variables.IBA_lowercase variable">Anmeldungsbasierte Lizenzverwaltung</span>-Bericht an <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> oder <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> gesendet wird.Die Mindesteinstellung beträgt 60&nbsp;Sekunden, und die Standardeinstellung ist 3.600&nbsp;Sekunden (eine Stunde).Ändern Sie diese Einstellung, um die Belastung von <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> zu verringern oder den Netzwerkverkehr zu reduzieren.Unabhängig davon, auf welche Zeit die ATR-Leasedauer (Authorization-to-Run) festgelegt ist, legt <code>REPORTINGFREQUENCYSECONDS</code> das Zeitintervall so fest, dass die <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> oder <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>-Clientberichtaktivierungen für <span class="mc-variable Variables.IBA_lowercase variable">Anmeldungsbasierte Lizenzverwaltung</span> auf <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> oder <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> zurückgesetzt werden.</td></tr></tbody></table>

Zusätzliche Konfiguration für virtuelle Bereitstellungen

Tableau Desktop und Tableau Prep Builder kontaktieren in regelmäßigen Abständen Tableau Cloud oder Tableau Server, um sicherzustellen, dass Tableau basierend auf der zugehörigen Lizenz zur Ausführung autorisiert ist.Tableau Cloud oder Tableau Server kontaktiert dann den ATR-Dienst, um die Lizenz und die Länge des Autorisierungsfensters zu überprüfen.

Beim Konfigurieren einer virtuellen (nicht persistenten) Bereitstellung von Tableau Desktop oder Tableau Prep Builder sollte die Dauer auf einen der niedrigeren Werte wie 4 oder 8 Stunden festgelegt werden, um eine Fehlermeldung für die Überverwendungsaktivierung zu vermeiden.Nachdem die virtuelle Maschine (VM) zurückgemeldet wurde, übernimmt der ATR-Dienst die Aktivierungsüberwachung.

Die folgenden Flags sollten vor der Veröffentlichung von Tableau Desktop für Endbenutzer in einem Quell-Image verwendet werden.Jeder Endbenutzer aktiviert die Software, indem er sich bei Tableau Server oder Tableau Cloud mit jeder neuen VM anmeldet.Es müssen keine Produktschlüssel eingegeben werden, wenn der Endbenutzer ein Tableau Creator in Tableau Server oder Tableau Cloud ist.

Wenn Sie die anmeldungsbasierte Lizenzverwaltung für Tableau Desktop oder Tableau Prep Builder auf einer VM verwenden, wird möglicherweise in einer Fehlermeldung angezeigt, dass sich Ihre Lizenzinformationen beim Start einer neuen VM für Tableau Desktop oder Tableau Prep Builder geändert haben.Dieser Fehler erzwingt einen Neustart, bei dem Sie dann aufgefordert werden, Tableau Desktop erneut zu registrieren.Dieser Fehler tritt auf, weil der ATR-Dienst ein neues Token sendet, das nicht mit dem Lizenz-Cache übereinstimmt.

#### Microsoft Windows

Um zu verhindern, dass der Fehler unter Microsoft Windows auftritt, können Sie die Optionen `SYNCHRONOUSLICENSECHECK` und `SILENTLYREGISTERUSER` beim Windows-Installationsprogramm verwenden.Beispiel:

`tableau-setup-std-tableau-2024 SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true" ATRREQUESTEDDURATIONSECONDS=14400`

oder

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=14400 ACTIVATIONSERVER=http://<tableau_server_url> SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true"`

Werden Tableau Prep Builder und Tableau Desktop auf einer Virtueller Desktop-Instanz bereitgestellt, muss `ATRREQUESTEDDURATIONSECONDS` nur während der Tableau Desktop\-Installation festgelegt werden.Wenn Sie jedoch vorhaben, Tableau Prep Builder als eigenständige Lösung zu installieren, müssen Sie `ATRREQUESTEDDURATIONSECONDS` während der Tableau Prep Builder\-Installation festlegen.

Sie können auch die folgenden Registrierungsschlüssel im Quell-Image bearbeiten:

`Reg key path: HKLM\SOFTWARE\Tableau\<Tableau version>\Settings\`

`Reg key (String value, need to set to true to make that feature enabled)`

`SynchronousLicenseCheck`

`SilentlyRegisterUser`

#### macOS

Um zu verhindern, dass der Fehler unter macOS auftritt, führen Sie den folgenden Befehl aus, um das `LicenseCache.Desktop`\-Flag auf `'false'` zu setzen.

`sudo defaults write ~/Library/Preferences/com.tableau.Tableau-<version>.plist LicenseCache.Desktop false`

### (Optional) Schritt 3: Dauer des Authorization-to-Run-Dienstes (ATR) ändern

Die Anmeldungsbasierte Lizenzverwaltung\-Standardeinstellungen für die ATR-Dauer (Authorization to Run) sind für die meisten Umgebungen geeignet, Sie können diese Standardeinstellungen jedoch bei Bedarf ändern.Anmeldungsbasierte Lizenzverwaltung verwendet die standardmäßige ATR(Authorization-to-Run)-Dauer von 1.209.600 Sekunden (14 Tage) – die Dauer, wie lange eine Tableau Desktop\- und Tableau Prep Builder-Instanz ausgeführt werden darf.Nach der anfänglichen Initialisierung könnten Sie demnach Tableau für 14 Tage ohne Netzwerkverbindung verwenden, bevor die Aktivierung abläuft.

Der Standarddauerwert für Anmeldungsbasierte Lizenzverwaltung ist nicht für die Bereitstellung einer nicht persistenten VM-Bereitstellungslösung für Endbenutzer geeignet.Die ATR-Dauer sollte je nach VM-Nutzung auf 4 oder 12 Stunden gesenkt werden.Wenn eine neue VM an einen Endbenutzer übermittelt wird, wird eine neue Berechtigung zum Ausführen eines Tokens erstellt.Wenn die VM zurückgegeben wird, wird dieses Token ebenfalls zurückgegeben und kann für die neue VM-Autorisierung zum Ausführen der Anforderung verwendet werden.

**Hinweis:** Die login-basierte Lizenzverwaltung verwendet bei der Bestimmung der ATR-Dauer die folgende Hierarchie.

1. **ATR-Service** – Legt die minimale (4 Stunden/14400 Sekunden) und maximale (90 Tage/7776000 Sekunden) ATR-Dauer fest, die für alle Benutzer/Installationen gilt.Sie gibt die Standard-ATR-Dauer (14 Tage/1209600 Sekunden) an, wenn nichts von Tableau Server oder Tableau Desktop festgelegt wird.
2. **Tableau Server** – Kann optional eine maximale Dauer oder eine Standard-ATR-Dauer (`licensing.login_based_license_management.max_requested_duration_seconds` oder `licensing.login_based_license_management.default_requested_duration_seconds`) für alle Tableau Desktop\-Installationen festlegen.Mit diesen Einstellungen für die ATR-Dauer können Sie die Standard-ATR-Dauer und die maximale ATR-Dauer für alle Tableau Desktop\-Clients global festlegen, sodass Sie sich nicht mehr bei jedem Tableau Desktop\-Client einzeln anmelden müssen, um die ATR-Dauer festzulegen.Die maximale ATR-Service-Einstellung kann zwischen einem Minimum von 4 Stunden (14400 Sekunden) und einem Maximum von 180 Tagen (15552000 Sekunden) liegen.
3. **Tableau Desktop** – Kann optional die ATR-Dauer (`ATRREQUESTEDDURATIONSECONDS`) für den Computer angeben, auf dem es installiert ist.Falls erforderlich, können Sie die Standard-ATR-Dauer (14 Tage/1209600 Sekunden) auf eine Einstellung innerhalb des ATR-Service-Minimums (4 Stunden/14400 Sekunden) und -Maximums (90 Tage/7776000 Sekunden) ändern.Diese lokale ATR-Dauer überschreibt alle vom ATR-Service oder Tableau Server festgelegten Dauern.Diese Standard-ATR-Dauer darf jedoch nicht mehr als die auf dem Tableau Server eingestellte maximale ATR-Dauer betragen.

Ändern der ATR-Dauer für Tableau Desktop oder Tableau Prep Builder mithilfe von Tableau Server

Auf Tableau Server können Sie das Befehlszeilendienstprogramm von Tableau Services Manager (TSM) benutzen, um die ATR-Dauer festzulegen.

Um die ATR-Dauer einzustellen, geben Sie bei Eingabeaufforderung Folgendes ein:

`tsm configuration set -k licensing.login_based_license_management.default_requested_duration_seconds -v <value in seconds>`

`tsm pending-changes apply`

Um die maximale ATR-Dauer einzustellen, geben Sie bei Eingabeaufforderung Folgendes ein:

`tsm configuration set -k licensing.login_based_license_management.max_requested_duration_seconds -v <value in seconds>`

`tsm pending-changes apply`

Ändern der ATR-Dauer auf Tableau Desktop durch Bearbeiten der Registrierung

Um eine andere Dauer als die Standarddauer von 14 Tagen/1209600 Sekunden zu verwenden, aktualisieren Sie die Registrierungseinstellung `ATRRequestedDurationSeconds`.Beispiel:

1. Erstellen Sie auf dem Computer, auf dem Tableau Desktop ausgeführt wird, als Administrator eine Sicherung der Registrierungsdatei, bevor Sie Änderungen daran vornehmen.
2. Bearbeiten Sie die Registrierung und aktualisieren Sie in `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR` "ATRRequestedDurationSeconds" wie folgt (0 verwendet die Standardeinstellung):
    1. Name: Suchen Sie den Zeichenfolgenwert mit dem Namen `ATRRequestedDurationSeconds`.
    2. Daten: Aktualisieren Sie die Anzahl an Sekunden, um die Dauer festzulegen.Fügen Sie beispielsweise 43200 hinzu, um eine Dauer von 12 Stunden festzulegen.
3. Starten Sie Tableau neu, damit die Änderungen wirksam werden.

Ändern der ATR-Dauer in Tableau Desktop auf macOS

Um eine andere Dauer als den Standardwert von 14 Tagen/1209600 Sekunden zu verwenden, fügen Sie die Einstellung `ATRRequestedDurationSeconds` hinzu.Beispiel:

`sudo defaults write /Library/Preferences/com.tableau.ATR ATRRequestedDurationSeconds -string "43200"`

### Schritt 4: Aktivieren von Tableau Desktop

1. Führen Sie Tableau Desktop\-Setup aus.
2. Auf dem Bildschirm "Tableau aktivieren" befindet sich die Option Durch Anmelden auf einem Server aktivieren.
    
    ![Fenster für die Tableau-Lizenzaktivierung.](/tableau/current/de-de/server-linux/de-de/Img/license_lblm.png)
3. Klicken Sie auf Durch Anmelden auf einem Server aktivieren, und führen Sie dann einen der folgenden Schritte aus:
    
    - Wenn Sie Tableau Cloud verwenden, klicken Sie auf den Tableau Cloud Link.
    - Wenn Sie Tableau Server verwenden, geben Sie die Tableau Server-URL ein und klicken dann auf Verbinden.
    
    Geben Sie bei entsprechender Aufforderung gültige Anmeldeinformationen für einen Benutzer mit einem Creator-Abonnement ein und klicken auf OK.

## Anzeigen der anmeldebasierten Lizenznutzung

Sie können die anmeldebasierte Lizenznutzung für Tableau Cloud oder Tableau Server anzeigen. Der Bericht zeigt Benutzer, Hosts, Benutzerrolle, Produkt, Version, Aktivierungen, aktuell verwendete Creator-Plätze, nicht verwendete Creator-Plätze und wann ein Creator-Platz zuletzt verwendet wurde. Sie können die Daten der letzten 30 Tage bis maximal 183 Tage einsehen.

So zeigen Sie die Verwaltungsansicht zur Anmeldungsbasierte Lizenzverwaltung\-Lizenznutzung an:

1. Klicken Sie in Tableau Cloud oder Tableau Server im Navigationsbereich auf Site-Status.
    
    ![Site-Statusseite, die eine Liste von Dashboards anzeigt, die die Site-Aktivität überwachen.](/tableau/current/de-de/server-linux/de-de/Img/lblm.png)
2. Klicken Sie auf der Seite "Site-Status" auf Anmeldebasierte Lizenznutzung.
3. Optional. Auf dem Berichtsbildschirm können Sie das Zeitfenster ändern, um anzuzeigen, wann die Plätze zuletzt benutzt wurden, nach Aktionen und Benutzernamen filtern und nach Spalten sortieren.
    
    ![Beispiel eines Nutzungsberichts für anmeldebasierte Lizenzverwaltung.](/tableau/current/de-de/server-linux/de-de/Img/lblm_usage_report.png)

## Problembehebung

Wenn Sie Anmeldungsbasierte Lizenzverwaltung verwenden, wird möglicherweise eine der folgenden Fehlermeldungen angezeigt.Verwenden Sie die folgenden Informationen, um das Problem zu beheben.

### Anmeldungsbasierte Lizenzverwaltung ist auf Tableau Server nicht aktiviert

Wenn Anmeldungsbasierte Lizenzverwaltung als Aktivierungsoption auf Tableau Desktop verfügbar, aber auf dem Tableau Server nicht aktiviert ist oder wenn der Tableau Server keine Anmeldungsbasierte Lizenzverwaltung\-leistungsfähige Lizenz hat, kann die folgende Fehlermeldung angezeigt werden:

_Anmeldungsbasierte Lizenzverwaltung ist auf dem Server, mit dem Sie eine Verbindung hergestellt haben, nicht aktiviert.Wählen Sie einen anderen Server zum Verbinden aus, verwenden Sie einen Produktschlüssel zur Aktivierung Ihrer Lizenz oder starten Sie eine Testversion, um sofort mit dem Arbeiten zu beginnen._

Wenden Sie sich an Ihren Administrator, um sicherzustellen, dass Sie einen Tableau Server Product Key verwenden, der für die anmeldungsbasierte Lizenzverwaltung aktiviert ist.Um zu überprüfen, ob Sie den entsprechenden Product Key aktiviert haben, klicken Sie in der TSM-Web-UI auf Konfiguration und dann auf Lizenzierung.Informationen zum Aktivieren von Lizenzen finden Sie unter [tsm licenses activate](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMActivate).Anmeldungsbasierte Lizenzverwaltung sollte standardmäßig aktiviert sein, sofern nicht zuvor vom Serveradministrator ausgeschaltet.

### Anmeldungsbasierte Lizenzverwaltung ist nicht in Tableau Desktop aktiviert

Wenn Anmeldungsbasierte Lizenzverwaltung auf Tableau Desktop nicht aktiviert ist, haben Sie nicht die Option, Tableau mit Ihren Anmeldeinformationen zu aktivieren.

Wenn die Anmeldungsbasierte Lizenzverwaltung\-Option während der Installation oder für eine Aktualisierung deaktiviert wurde, finden Sie weitere Informationen unter [Schritt 2: Login-basierte Lizenzverwaltung aktivieren](#Step_2).

### Das Ablaufdatum des Produktschlüssels ändert sich nach dem Kauf eines Jahresabonnements nicht

Wenn Sie eine Verlängerung von Tableau Server erworben haben und die neue Abonnementlaufzeit in Tableau Server angezeigt wird, kann es bis zu 24 Stunden dauern, bis das neue Ablaufdatum in Produktschlüssel verwalten auf Tableau Desktop angezeigt wird.

### Sie haben keine Creator-Lizenz

Beim Versuch, über Tableau Desktop zu aktivieren, wird möglicherweise die folgende Fehlermeldung angezeigt:

_Sie haben keine Creator-Lizenz.Wenden Sie sich an Ihren Administrator, um eine solche zu erhalten._

Dieser Fehler wird angezeigt, wenn Ihnen keine Creator-Rolle zugewiesen wurde.Wenn Sie zu mehreren Sites in Tableau Cloud oder Tableau Server gehören, müssen Sie sich bei der Site anmelden, auf der Sie über die Creator-Rolle verfügen, wenn Sie Anmeldungsbasierte Lizenzverwaltung verwenden.Andernfalls erhalten Sie diesen Fehler.

Um zu überprüfen, ob der auf dem Server aktivierte Product Key Creator-Lizenzen enthält, öffnen Sie die TSM-Web-UI und klicken Sie auf Konfiguration und dann auf Lizenzierung.

### Sie haben die maximale Anzahl von Computern aktiviert

Beim Versuch, über Tableau Desktop zu aktivieren, wird möglicherweise die folgende Fehlermeldung angezeigt:

_Sie haben Tableau so oft aktiviert, wie es unter Ihrem Konto maximal erlaubt ist.Sie müssen warten, bis die Lizenzaktivierung auf einem anderen Computer abläuft, bevor Sie Tableau wieder aktivieren können._

Dieser Fehler wird angezeigt, wenn Sie Tableau von mehreren Computern mit denselben Creator-Benutzeranmeldeinformationen aktiviert und die maximale Anzahl von Aktivierungen überschritten haben.Sie müssen warten, bis das Authorization-to-Run (ATR)-Token auf einem der vorhandenen Computer abläuft, bevor Sie versuchen, einen neuen Computer zu aktivieren.Wenn Sie nicht persistente virtuelle Maschinen (VMs) verwenden, können Sie die ATR-Dauer verkürzen, um zu verhindern, dass dieser Fehler erneut auftritt.

#### So verkürzen Sie die ATR-Tokendauer für die maximale Aktivierung

Wenn bei der Verwendung einer nicht persistenten virtuellen Bereitstellung dieser maximale Verwendungsfehler auftritt, ist es möglich, die ATR-Dauer auf 4 Stunden (14.400 Sekunden) zu verkürzen, um diesen Fehler in Zukunft zu vermeiden.Alternativ zur Änderung der Dauer auf einem einzelnen Desktop können Sie die Standarddauer in Tableau Server anpassen, die sich auf alle Benutzer auswirkt.

Die folgenden Schritte verkürzen den Leasingzeitraum auf einem Computer, der zuvor mit Anmeldungsbasierte Lizenzverwaltung aktiviert wurde und nicht mehr verwendet wird, um einen Platz für die Aktivierung auf einem neuen Computer freizugeben:

1. Öffnen Sie eine Eingabeaufforderung als Administrator auf einem Tableau Desktop Computer, der nicht mehr verwendet wird.
2. Navigieren Sie mit dem folgenden Befehl zum Tableau-Verzeichnis mit den Binärdateien (\\bin).
    
    Windows: `cd Program Files\Tableau\Tableau <version>\bin`
    
    Mac: `cd /Applications/Tableau\ Desktop\ <version>.app/Contents/MacOS`
3. Führen Sie den folgenden Befehl aus, um die Dauer auf 4 Stunden in Sekunden einzustellen (z. B. 14.400).
    
    Windows: `atrdiag.exe -setDuration 14400`
    
    Mac: `sudo ./atrdiag -setDuration 14400`
4. Löschen Sie das vorherige ATR-Token mit dem folgenden Befehl:
    
    Windows: `atrdiag.exe -deleteAllATRs`
    
    Mac: `./atrdiag -deleteAllATRs`
5. Überschreiben Sie anschließend das vorhandene ATR-Token.Öffnen Tableau Desktop.Tableau zeigt die Meldung "Lizenz wurde geändert" an.Klicken Sie auf Beenden, um Tableau Desktop automatisch zu schließen und erneut zu öffnen.
6. Klicken Sie im Registrierungsdialogfeld auf Aktivieren und aktivieren Sie Tableau Desktop dann erneut über Tableau Server mit Anmeldungsbasierte Lizenzverwaltung, wodurch das vorhandene Token überschrieben wird.
7. Schließen Sie Tableau Desktop und warten Sie, bis die ATR-Dauer abgelaufen ist (z.B. 4 Stunden), so dass das ATR-Token abläuft und einen Benutzerplatz freigibt.Öffnen Sie Tableau Desktop nicht, bevor die ATR-Dauer abgelaufen ist.Überprüfen Sie, ob die ATR-Dauer abgelaufen ist.Das ATR-Token TTL End sollte ein Datum und eine Uhrzeit in der Zukunft anzeigen (z. B. in 4 Stunden).
    
    Windows: `atrdiag.exe`
    
    Mac: `./atrdiag`
8. Nachdem das ATR-Token abgelaufen ist und Sie sich erfolgreich bei Tableau Server auf einem neuen Computer anmelden können.

#### So setzen Sie Ihren Computer in einen nicht lizenzierten Zustand zurück

1. Öffnen Sie eine Eingabeaufforderung als Administrator.
2. Navigieren Sie mit dem folgenden Befehl zum Verzeichnis Tableau binaries (\\bin):
    
    `cd Program Files\Tableau\Tableau <version>\bin`
3. Führen Sie den folgenden Befehl aus:
    
    Windows: `atrdiag.exe –deleteAllATRs`
    
    Mac: `./atrdiag.exe –deleteAllATRs`

**Hinweis:** Dadurch wird nur das ATR-Token vom Computer entfernt.Es gibt keinen der Benutzerplätze frei.Der Benutzerplatz wird erst freigegeben, wenn das gelöschte ATR-Token abgelaufen ist.

### Ihre Tableau-Anmeldeinformationen sind ungültig

Beim Versuch, über Tableau Desktop zu aktivieren, wird möglicherweise die folgende Fehlermeldung angezeigt:

_Ihre Tableau-Anmeldeinformationen sind ungültig.Wenden Sie sich an Ihren Administrator, um Ihr Konto zurückzusetzen._

Dieser Fehler wird angezeigt, wenn Ihre Tableau-Lizenz nicht erkannt wird.Kontaktieren Sie Ihren Administrator.

### Die Uhr Ihres Computers ist nicht mit der aktuellen Uhrzeit synchronisiert

Beim Versuch, über Tableau Desktop zu aktivieren, wird möglicherweise die folgende Fehlermeldung angezeigt:

_Die Uhr Ihres Computers ist nicht mit der aktuellen Uhrzeit synchronisiert.Synchronisieren Sie die Uhr Ihres Computers mit der aktuellen Uhrzeit, und versuchen Sie dann, Tableau zu aktivieren._

Dieser Fehler wird angezeigt, wenn die Uhr Ihres Computers nicht mit der aktuellen Uhrzeit synchronisiert ist.Synchronisieren Sie die Uhr Ihres Computers mit einem Zeitserver im Internet oder aktivieren Sie die automatische Zeitsynchronisation.

### Aktivierung mit Ihren Anmeldeinformationen nicht möglich

Beim Versuch, Tableau zu aktivieren, kann die folgende Fehlermeldung auftreten:

_Tableau Server kann Ihre Lizenzinformationen nicht über das Internet überprüfen.Wenden Sie sich an Ihren Administrator, um Ihre Internetverbindung zu überprüfen._

Dieser Fehler wird angezeigt, wenn der Port `atr.licensing.tableau.com:443` nicht auf allen Anwendungsserver-Knoten (VizPortal) geöffnet ist oder Sie über einen Proxy verfügen, der nicht ordnungsgemäß konfiguriert ist, um Datenverkehr an den Lizenzierungsserver von Tableau weiterzuleiten.

Um die Konnektivität mit dem Lizenzierungsserver von Tableau zu diagnostizieren, fügen Sie die URL (`https://atr.licensing.tableau.com/_status/healthz`) in einen Browser oder an einer Curl-Befehlseingabe ein.