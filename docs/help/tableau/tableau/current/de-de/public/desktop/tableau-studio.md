---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5796eec2199ad3237ee53095d116b02ac6f7b2c80455a53657b85bb6d9ad1c3
title: Erste Schritte mit Tableau Studio
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5f0787ae863ac66ed768917ad939e3baa890ad7c4096a4ff9f151e0061b8ea8
description: Tableau Studio bringt die Leistungsfähigkeit von Tableau Agent in die Tableau Desktop-Erfahrung, die Sie kennen und schätzen
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte mit Tableau Studio

Tableau Studio bringt die Leistungsfähigkeit von Tableau Agent in die Tableau Desktop-Erfahrung, die Sie kennen und schätzen.Um Ihre Erfahrung bei der Dokumenterstellung zu optimieren, stellt dieser Leitfaden wichtige Funktionen auf der gesamten Plattform vor: das Navigieren auf der neu gestalteten Startseite, das nahtlose Herstellen von Verbindungen zu Ihren Datenquellen und die Nutzung von KI-Unterstützung mit Tableau Agent.Sie erfahren auch, wie Sie Ihren visuellen Arbeitsbereich mithilfe des Arbeitsbereichsmodus optimieren und den Funktionsumfang mit benutzerdefinierten Arbeitsbereichserweiterungen und -paketen erweitern.

## Allgemeine Anforderungen

Stellen Sie sicher, dass Sie die folgenden Anforderungen erfüllen:

1. Laden Sie die Tableau Desktop-Version 2026.3.1 herunter, und installieren Sie sie. Vergewissern Sie sich, dass Ihr Produktschlüssel für Tableau Studio bereitgestellt ist.
2. Vergewissern Sie sich, dass Sie über Site-Berechtigungen der Stufe „Creator“ oder höher verfügen.
3. Aktivieren Sie Tableau Agent für Ihre Site.
4. Melden Sie sich bei einer Tableau-Site an, die über eine berechtigte Lizenz verfügt:
    
    - **Tableau Cloud**: Erfordert Tableau Cloud+, Tableau+ oder eine neue Tableau Cloud-Test-Site.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau für Ihre Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).
    - **Tableau Server** (Version 2026.3 und höher): Erfordert Tableau Server+.Bei Verwendung eines benutzerdefinierten Gateways mit OAuth-Authentifizierung ist Tableau Agent in Dashboards nicht verfügbar.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

**Hinweis**: Wenn Sie nicht über Tableau+, Tableau Cloud+ oder Tableau Server+ verfügen, können Sie eine neue Test-Site in Tableau Cloud verwenden, um Tableau Studio zu erkunden.Die Testversion erstellt eine neue Tableau Cloud-Site, die von vorhandenen Sites getrennt ist.Um zu beginnen, [registrieren Sie sich für einen Test](https://www.tableau.com/de-de/products/trial).Melden Sie sich dann als Site-Admin bei der Test-Site an, und aktivieren Sie Tableau Agent.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau mithilfe einer neuen Test-Site in Tableau Cloud.](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
Wenn Sie Benutzer von Tableau+, Tableau Cloud+ oder Tableau Server+ sind, benötigen Sie keine Testversion.Laden Sie die aktuelle Version von Tableau Desktop herunter, und melden Sie sich mit Ihren Anmeldeinformationen an.Site-Admins müssen die Tableau Agent-Site-Einstellung für alle Benutzer aktivieren.

## Startseite

Wenn Sie Tableau Studio öffnen, wird Ihnen zuerst die neue Startseite angezeigt.Sie hat ein aufgefrischtes, optisch aktualisiertes Design, das Ihnen die ersten Schritte erleichtert und rund um das Tableau Agent-Feld aufgebaut ist.

Die Startseite spiegelt den Chat-First-Ansatz von Tableau bei der Erstellung wider.Das Ziel ist eine neue Erstellungserfahrung, die auf keine Funktionen verzichtet und erfahrenen Benutzern den direkten Einstieg in die vollständige Tableau-Benutzeroberfläche ermöglicht, die sie bereits kennen.

Von dort aus können Sie natürliche Sprache verwenden, um über Tableau Agent mit Ihren Daten zu arbeiten.Der Agent nutzt Ihre verbundene Datenquelle, um Änderungen direkt in Tableau Studio vorzuschlagen, zu erstellen und anzuwenden.

### Herstellen einer Verbindung zu Daten

Wenn Sie in Tableau Studio „Verbinden“ auswählen, bietet das neue Menü „Verbinden“ ein überarbeitetes, vereinfachtes Design, das den Zugriff auf Ihre Daten optimiert.Anstelle einer langen Liste von Dateitypen und Servern werden Ihnen vier klare Optionen angeboten: „Veröffentlichte Datenquellen“, „Dateien“, „Connectoren“ und „Gespeicherte Datenquellen“.Jede Option verfügt über ein Symbol und eine kurze Beschreibung, sodass Sie sehen können, was sie bewirkt, bevor Sie sie auswählen.

Das Menü „Verbinden“ verfolgt dasselbe Ziel wie der Rest des neuen Benutzererlebnisses: ein neuer Einstieg, bei dem keine Funktionen verloren gehen.Die Dateitypen und Datenbanken, die Sie früher im Verbindungsbereich gefunden haben, sind weiterhin verfügbar.Sie können sie jetzt über „Dateien“ und „Connectoren“ erreichen, wo Sie in der vollständigen Liste der Quellen suchen können.

Von dort aus können Sie eine Verbindung zu Daten herstellen, die auf Ihrem Server veröffentlicht wurden, eine Datei auf Ihrem Computer öffnen, eine Verbindung zu einem Server oder einer Cloud-Datenbank herstellen oder erneut eine Verbindung zu einer von Datenquelle herstellen, die Sie gespeichert haben.Nachdem Sie eine Verbindung hergestellt haben, kann Tableau Agent sofort mit Ihrer Datenquelle arbeiten.

## Tableau Agent

Tableau Agent ist ein in Tableau Studio integrierter, KI-gestützter Assistent für Erstellungszwecke, mit dem Sie Visualisierungen über natürliche Konversation erstellen und verfeinern können.Anstatt Diagramme, berechnete Felder und Arbeitsblätter manuell von Grund auf zu konfigurieren, beschreiben Sie einfach, was Sie möchten – und Tableau Agent erledigt den Rest und greift dabei auf Ihre verbundene Datenquelle zurück, um Änderungen direkt in Tableau Studio vorzuschlagen, zu erstellen und anzuwenden.

### Verwenden von Studio-Skills

Tableau Studio-Skills sind kuratierte Funktionen und wiederverwendbare Analyse-Workflows, die die Funktionalität von Tableau Agent erweitern und gleichzeitig zentrale Steuerelemente für die Erstellung beibehalten, einschließlich des Hauptarbeitsbereichs, der Chat-Benutzeroberfläche und der Slash-Befehle.Sie bieten eine Schritt-für-Schritt-Anleitung für spezielle Aufgaben – wie die Prüfung der Datenqualität, die Fehlerbehebung bei Berechnungen oder die Überprüfung von Arbeitsmappen –, ohne dass Sie diese manuell öffnen oder ausführen müssen.

Tableau-Skills ähneln zwar der allgemeinen Agentenunterstützung, unterscheiden sich jedoch in folgenden Punkten:

- **Ausführungszuverlässigkeit:** Die allgemeine Unterstützung basiert auf breitem Modellwissen und offenen Formulierungen, während installierte Skills getesteten Schritt-für-Schritt-Workflows folgen, die auf spezifische Aufgaben zugeschnitten sind.
- **Auslösemechanismus**: Allgemeine Prompts erfordern beschreibende Erklärungen, während Skills automatisch über kurze Auslösephrasen oder Slash-Befehle aktiviert werden.
- **Quellbereich**: Integrierte Skills sind in Tableau Studio vorinstalliert, während benutzerdefinierte Skills erstellt oder von Tableau Exchange heruntergeladen werden können, um speziellen Workflows gerecht zu werden.

Weitere Informationen zu Skills finden Sie unter [Hinzufügen von Tableau Studio-Skills.](https://help.tableau.com/current/pro/desktop/de-de/tableau-studio-agent-skills.htm)

### Vibe-codierte Erweiterungen

Mit Vibe Coding ist für das Erstellen einer Tableau-Erweiterung kein Entwicklerwissen mehr erforderlich.Sie können problemlos Erweiterungen erstellen, indem Sie Ihre Anforderungen in einfacher Sprache beschreiben.

Tableau Agent verwaltet das Strukturieren, Lesen, Patchen, Validieren und Veröffentlichen von Erweiterungen – sogar in persönlichen Bereichen.Die Erstellungsfunktionen wählen automatisch die entsprechende Oberfläche und den Hosting-Modus aus und unterstützen Visualisierungs-, Dashboard- und Arbeitsbereichserweiterungen.

## Arbeitsbereichsmodus

Der Arbeitsbereichsmodus erweitert Ihren visuellen Arbeitsbereich, während zentrale Steuerelemente für die Dokumentenerstellung beibehalten werden, einschließlich der Hauptsymbolleiste (Rückgängig/Wiederholen, Präsentation, Fokus, „Zeig es mir!“ sowie Steuerelemente für Tableau Agent), der Registerkarte „Datenquelle“ und der unteren Statusleiste.Die Registerkarte „Daten“, die Zeilen- und Spaltencontainer sowie die Karten „Markierungen“, „Filter“ und „Seiten“ werden ausgeblendet.

Der Arbeitsbereichsmodus ähnelt zwar dem Präsentationsmodus, unterscheidet sich jedoch in den folgenden Punkten:

- **Statuspersistenz:** Die Einstellungen für den Präsentationsmodus werden in der .twb-Datei gespeichert und beim erneuten Öffnen wiederhergestellt.Der Status des Arbeitsbereichsmodus wird nicht gespeichert, sodass er beim erneuten Öffnen der Arbeitsmappe zurückgesetzt wird.
- Sichtbarkeit der Hauptsymbolleiste: Die primäre Symbolleiste bleibt im Arbeitsbereichsmodus sichtbar, während sie im Präsentationsmodus ausgeblendet wird.

- **Registerkarte „Datenquelle“ und Statusleiste:** Im Arbeitsbereichsmodus bleiben beide zugänglich, während sie im Präsentationsmodus ausgeblendet werden.

## Arbeitsbereichserweiterungen

Arbeitsbereichserweiterungen sind eine Art von Tableau-Erweiterung, die auf Arbeitsbereichsebene ausgeführt wird, sodass sie nicht an eine einzelne Arbeitsmappe gebunden ist.Sie fügen Tableau Studio benutzerdefinierte Seitenbereichs-Apps hinzu.Sie werden lokal aus dem Verzeichnis „Eigenes Tableau-Repository“ geladen.

1. Wenn Sie eine Arbeitsbereichserweiterung hinzufügen möchten, laden Sie die .trex-Datei der Erweiterung herunter und legen Sie sie in Ihrem Tableau-Repository ab.
2. Wählen Sie in Tableau Studio Erweiterungen und dann Arbeitsbereichserweiterung hinzufügen aus.
3. Navigieren Sie im angezeigten Dialogfeld zu Ihrem Tableau-Repository, und wählen Sie die Erweiterung aus, die Sie laden möchten.

Hinweis: Arbeitsbereichserweiterungen können nicht in eine .twbx-Datei gepackt werden.Wenn eine in einem importierten Paket ankommt, verwenden Sie „Paket importieren“.

Weitere Informationen zu Arbeitsbereichserweiterungen finden Sie unter [Verwenden von Arbeitsbereichserweiterungen](https://help.tableau.com/current/pro/desktop/de-de/tableau-studio-workspace-extensions.htm).

## Pakete

Mithilfe von Paketen können Sie Webinhalte zusammen mit Erweiterungen – wie Arbeitsbereichs-, Visualisierungs- und Dashboard-Erweiterungen – direkt in einer .twbx-Datei bündeln, um das Freigeben zu vereinfachen.

Um Pakete anzupassen, können Sie sie mit Tableau Agent bearbeiten oder die Quelldateien entpacken, um sie in einer IDE zu ändern.

Zugriff und Verteilung werden über Berechtigungen verwaltet: Standardmäßige Arbeitsmappenberechtigungen steuern die Nutzung, zum Veröffentlichen sind Veröffentlichungsrechte erforderlich, und Site-Admins steuern die allgemeine Verfügbarkeit, das Popup-Verhalten und die Download-Quellen.

Administratoren können Pakete auf einer Site aktivieren, indem sie zu „Einstellungen“ navigieren und „Pakete“ auswählen.

## Andere Artikel in diesem Abschnitt