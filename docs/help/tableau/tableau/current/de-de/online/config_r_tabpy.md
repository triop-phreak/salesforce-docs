---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2fac79b7245e6fa9c1016c0e871e0a1c3d488ff0ebdb6b1b3dff4635856abb5
title: Konfigurieren von Verbindungen mit Analyse-Erweiterungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/de-de/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84dfbd44193210591ab87cf79e173b4042cfffb9f1e72359cb4728b25e7646ee
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Verbindungen mit Analyse-Erweiterungen

Mithilfe von Analyse-Erweiterungen können Sie dynamische Tableau-Berechnungen in einer Arbeitsmappe mit Sprachen wie R und Python, mit Einstein Discovery sowie mit anderen Tools und Plattformen erweitern. Mit diesen Einstellungsendpunkten haben Sie die Möglichkeit, Analyse-Erweiterungen auf Ihrer Website in Tableau Cloud zu konfigurieren. Weitere Informationen finden Sie unter [Analyse-Erweiterungs API](https://tableau.github.io/analytics-extensions-api/).

Weitere Informationen zu Benutzerszenarien und das Konfigurieren von Analyse-Erweiterungen in Tableau Desktop finden Sie unter [Übergeben von Ausdrücken mit Analyse-Erweiterungen](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm) in der _Hilfe zu Tableau Desktop und zur Webdokumenterstellung_.

**Hinweis:** Ab Juni 2021 können Sie mehrere Analyse-Erweiterungsverbindungen für eine Site erstellen, einschließlich mehrerer Verbindungen für denselben Typ von Erweiterung (während Sie derzeit auf eine einzige Einstein Discovery-Analyse-Erweiterung pro Site beschränkt sind). Weitere Informationen finden Sie unter [Tableau Cloud-Versionshinweise](https://help.tableau.com/current/online/de-de/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite).

Auf dieser Themenseite wird beschrieben, wie Sites auf Tableau Cloud mit Analyse-Erweiterungen konfiguriert werden.

## Sicherheitsanforderungen und -konfiguration

Um umfassende Sicherheit zu bieten, benötigt Tableau Cloud einen verschlüsselten Kanal und authentifizierten Zugriff auf die externen Services, die für Analyse-Erweiterungen verwendet werden.

### Zertifikat

Der Server, auf dem der externe Service für Analyse-Erweiterungen ausgeführt wird, muss mit einem gültigen TLS-/SSL-Zertifikat einer vertrauenswürdigen Zertifizierungsstelle eines Drittanbieters konfiguriert werden. Tableau Cloud stellt keine Verbindung mit externen Servern her, die mit einem selbstsignierten Zertifikat, einem Zertifikat einer privaten PKI oder einem Zertifikat konfiguriert sind, dem eine etablierte Drittanbieter-Zertifizierungsstelle nicht vertraut.

### Konfiguration einer Zulassungsliste für die Firewall

Viele Organisationen stellen eine Firewall bereit, für die es erforderlich ist, dass Ausnahmen für bekannte Hosts, die sich außerhalb des Netzwerks befinden, in der Zulassungsliste aufgeführt sind. In diesem Szenario müssen Sie zwei Tableau Cloud-IP-Adressen als Ausnahmen angeben. Die Tableau Cloud-IP-Adressen, die für Verbindungen zu Servern mit Analyse-Erweiterungen verwendet werden, lauten `44.224.205.196` und `44.230.200.109`.

## Konfigurieren einer Verbindung mit Analyse-Erweiterungen

1. Melden Sie sich als Site-Administrator bei Tableau Cloud an.
2. Klicken Sie auf Einstellungen.
3. Klicken Sie auf der Seite "Einstellungen" auf die Registerkarte Erweiterungen, und scrollen Sie dann zu Analyse-Erweiterungen.
4. Wählen Sie Analyse-Erweiterungen für Site aktivieren aus.
5. Klicken Sie auf Neue Verbindung erstellen.
6. Klicken Sie im Dialogfeld Neue Verbindung auf den Typ der Verbindung, die Sie hinzufügen möchten, und geben Sie dann die Konfigurationseinstellungen für Ihren Analysedienst ein:
    
    ![Das Dialogfeld "Neue Verbindung" mit vier Optionen zur Auswahl des Verbindungstyps: TabPy, Einstein Discovery, RServe und Analytics Extensions API.](/tableau/current/de-de/online/de-de/Img/analytics-extension-site-cx-type.png)
7. Die Optionen, die Sie konfigurieren müssen, hängen von dem gewählten Verbindungstyp ab:
    
    - Für eine Einstein Discovery-Verbindung klicken Sie auf Aktivieren.
    - Für TabPy-, Rserve- und Analyse-Erweiterungen-API-Verbindungen geben Sie die folgenden Informationen ein:
        - Verbindungsname: Geben Sie den Servertyp an, zu dem Sie eine Verbindung herstellen möchten. RSERVE unterstützt Verbindungen zu R über das Rserve-Paket. TABPY unterstützt Verbindungen zu Python über TabPy oder andere Analyse-Erweiterungen.
        - SSL erfordern: Wählen Sie diese Option aus, um die Verbindung zu dem Analysedienst zu verschlüsseln. Wenn Sie eine `HTTPS`\-URL in dem Feld Hostname angeben, müssen Sie diese Option auswählen.
        - Hostname: Geben Sie den Computernamen oder die URL an, auf dem bzw. unter der der Analysedienst ausgeführt wird. Bei diesem Feld wird die Groß-/Kleinschreibung berücksichtigt.
        - Port: Geben Sie den Port für den Dienst an.
        - Mit Benutzername und Kennwort anmelden: Wählen Sie diese Option aus, um die Anmeldeinformationen (Benutzernamen und Kennwort) anzugeben, die zur Authentifizierung bei dem Analysedienst verwendet werden.
    
    **Wichtig:** Ab Version 2026.3.0 werden neue Rserve-Verbindungen standardmäßig über HTTP anstatt TCP hergestellt.Sie können weiterhin Rserve-Verbindungen über TCP konfigurieren, und obwohl es derzeit keinen Veraltungstermin für TCP-Verbindungen gibt, _werden_ diese eines Tages veraltet sein.
    
    Sobald TCP veraltet ist, erfordern alle Verbindungen zu Rserve HTTP.Wir empfehlen Ihnen, Ihre bestehenden Rserve-TCP-Verbindungen auf HTTP zu migrieren, bevor TCP veraltet ist.Wenn Sie dies jetzt tun, müssen Sie keine weiteren Änderungen vornehmen, sobald Rserve TCP vollständig veraltet ist.Einzelheiten über das Umstellen einer vorhandenen Rserve-Verbindung von TCP auf HTTP finden Sie unter
8. Klicken Sie auf Speichern.

### Bearbeiten oder Löschen einer Verbindung mit Analytics-Erweiterungen

Um eine Konfiguration zu bearbeiten oder zu löschen, navigieren Sie auf der Registerkarte Erweiterungen Ihrer Site zu Analyse-Erweiterungen.

![Hervorgehobene Symbole "Bearbeiten" und "Löschen" in den Optionen zur Analyseerweiterung.](/tableau/current/de-de/online/de-de/Img/analytics-extension-edit-delete.png)

Klicken Sie auf das Symbol für Bearbeiten oder Löschen, und folgen Sie den Anweisungen zum Ändern der Konfiguration.

## Skriptfehler

Tableau kann nicht sicherstellen, dass Arbeitsmappen mit Analytics-Erweiterung auf Tableau Cloud korrekt wiedergegeben werden. Unter Umständen gibt es Szenarien, bei denen eine statistische Bibliothek auf dem Computer eines Benutzers verfügbar ist, aber nicht auf der Instanz für Analytics-Erweiterungen, die von Tableau Cloud verwendet wird.

Eine Warnung wird angezeigt, wenn Sie eine Arbeitsmappe veröffentlichen, die Ansichten enthält, die eine Analytics-Erweiterung verwenden.

Dieses Arbeitsblatt enthält Skripte externer Dienste, die nicht auf der Zielplattform angezeigt werden können, bevor der Administrator eine externe Service-Verbindung konfiguriert.

## Andere Artikel in diesem Abschnitt