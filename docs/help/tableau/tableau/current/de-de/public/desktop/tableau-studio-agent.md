---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5ce02579a780cf0e9f2df036e275a66125600ee4edc84c735f1a4e1c31a9cd5
title: Verwenden von Tableau Agent für Tableau Studio
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bccb22f5ccb043d3e19040c6c7186678cd6286ddd27a01e4a0f12b666ddb46f
description: Tableau Agent ist ein in Tableau Studio integrierter, KI-gestützter Assistent für Erstellungszwecke, mit dem Sie Visualisierungen über natürliche Konversation erstellen und verfeinern können
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Tableau Agent für Tableau Studio

Tableau Agent ist ein in Tableau Studio integrierter, KI-gestützter Assistent für Erstellungszwecke, mit dem Sie Visualisierungen über natürliche Konversation erstellen und verfeinern können.Anstatt Diagramme, berechnete Felder und Arbeitsblätter manuell von Grund auf zu konfigurieren, beschreiben Sie einfach, was Sie möchten – und Tableau Agent erledigt den Rest und greift dabei auf Ihre verbundene Datenquelle zurück, um Änderungen direkt in Tableau Studio vorzuschlagen, zu erstellen und anzuwenden.

## Allgemeine Anforderungen

Stellen Sie sicher, dass Sie die folgenden Anforderungen erfüllen:

1. Laden Sie die Tableau Desktop-Version 2026.3.1 herunter, und installieren Sie sie. Vergewissern Sie sich, dass Ihr Produktschlüssel für Tableau Studio bereitgestellt ist.
2. Vergewissern Sie sich, dass Sie über Site-Berechtigungen der Stufe „Creator“ oder höher verfügen.
3. Aktivieren Sie Tableau Agent für Ihre Site.
4. Melden Sie sich bei einer Tableau-Site an, die über eine berechtigte Lizenz verfügt:
    
    **Tableau Cloud**: Erfordert Tableau Cloud+, Tableau+ oder eine Tableau Cloud-Test-Site.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau für Ihre Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).
    
    **Tableau Server** (Version 2026.3 und höher): Erfordert Tableau Server+.Bei Verwendung eines benutzerdefinierten Gateways mit OAuth-Authentifizierung ist Tableau Agent in Dashboards nicht verfügbar.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

**Hinweis**: Wenn Sie nicht über Tableau+, Tableau Cloud+ oder Tableau Server+ verfügen, können Sie eine neue Test-Site in Tableau Cloud verwenden, um Tableau Studio zu erkunden.Die Testversion erstellt eine neue Tableau Cloud-Site, die von vorhandenen Sites getrennt ist.Um zu beginnen, [registrieren Sie sich für einen Test](https://www.tableau.com/de-de/products/trial).Melden Sie sich dann als Site-Admin bei der Test-Site an, und aktivieren Sie Tableau Agent.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau mithilfe einer neuen Test-Site in Tableau Cloud.](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
  
Wenn Sie Benutzer von Tableau+, Tableau Cloud+ oder Tableau Server+ sind, benötigen Sie keine Testversion.Laden Sie die aktuelle Version von Tableau Desktop herunter, und melden Sie sich mit Ihren Anmeldeinformationen an.Site-Admins müssen die Tableau Agent-Site-Einstellung für alle Benutzer aktivieren.

## Einrichten von Tableau Agent

Wenn Sie Tableau Agent zum ersten Mal starten, müssen Sie die Anthropic-EULA akzeptieren und ein Projektverzeichnis zum Speichern Ihrer Projektdateien auswählen.

### Aufrufen von Tableau Agent

Sie können den Agenten auf zwei Arten öffnen:

- Menü „Erweiterungen“: Erweitern Sie das Menü „Erweiterungen“, und wählen Sie Tableau Agent aus.
- Symbol „Tableau Agent“: Wählen Sie das Symbol für Tableau Agent auf der rechten Seite der Symbolleiste in Tableau Studio aus.

### Akzeptieren der Anthropic-EULA

Akzeptieren Sie die Anthropic-EULA, wenn Sie dazu aufgefordert werden, bevor Sie Tableau Agent in Tableau Studio verwenden.

1. Starten Sie Tableau Studio.
2. Rufen Sie Tableau Agent auf.
3. Lesen und akzeptieren Sie die Anthropic-EULA, um fortzufahren.
4. Prüfen Sie, ob zusätzliche Administratorgenehmigungen erforderlich sind, wenn Ihre Organisation Richtlinien zentral verwaltet.

### Wie Tableau Agent Ihre Daten schützt

Tableau Agent schützt Ihre Daten und Interaktionen abhängig davon, ob sich die Tableau-Site, mit der Sie verbunden sind, in Tableau Cloud oder in Tableau Server befindet:

- **Tableau Cloud:** Tableau Agent basiert auf der Einstein-Vertrauensebene.Wenn Sie mit dem Agenten interagieren, werden weder Ihre Daten noch Ihre Konversationen vom LLM gespeichert, und Kundendaten werden niemals genutzt, um globale Modelle zu trainieren.
- **Tableau Server**: Tableau Agent stellt eine direkte Verbindung zum festgelegten LLM-Anbieter Ihrer Organisation her.Da diese Anfragen die Einstein-Vertrauensebene umgehen, unterliegen PII-Schutz, Datenaufbewahrung und -Sicherheit streng der Unternehmensvereinbarung Ihrer Organisation mit dem LLM-Anbieter.

Wenn Sie die standardmäßige Einrichtung von Tableau Agent ohne Anbindung an eine benutzerdefinierte Salesforce-Organisation verwenden, werden Sie automatisch mit einer freigegebenen, sicheren Salesforce-Organisation verbunden.In dieser Standardkonfiguration sind die Einstein-Vertrauensebene und die generative KI vorab aktiviert, sodass ein unmittelbarer, sofort einsatzbereiter Datenschutz gewährleistet ist.

Wenn Sie mit einer konfigurierten Salesforce-Organisation verbunden sind, verwendet die Einstein-Vertrauensebene musterbasierte Datenmaskierung, um personenbezogene Daten (Personally Identifiable Information, PII) zu schützen, bevor Prompts an das LLM gesendet werden.

Die Einstein-Vertrauensebene ist eine sichere KI-Architektur, die in die Salesforce-Plattform integriert ist.Es handelt sich dabei um eine Reihe von Vereinbarungen, Sicherheitstechnologien sowie Daten- und Datenschutzkontrollen, die dazu dienen, Ihr Unternehmen zu schützen, während Sie generative KI-Lösungen erkunden.

Als zusätzlich hinzugefügte Sicherheitsebene stellt die Einstein-Vertrauensebene sicher, dass das LLM sowohl den Prompt als auch die Antwort unmittelbar nach der Verarbeitung vergisst.

Weitere Informationen finden Sie unter [KI in Tableau und Vertrauen.](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm)

## Verwenden von Tableau Agent als Hilfe beim Visualisieren Ihrer Daten

Mit integrierten Diagrammvorlagen, Tableau-Skills und einer engen Integration in die Erstellungsoberfläche von Tableau ist Tableau Agent darauf ausgelegt, Ihren Weg von Rohdaten zu aussagekräftigen Erkenntnissen zu beschleunigen.

Geben Sie – bei geöffnetem Tableau Agent-Fenster – in natürlicher Sprache Anweisungen ein, um Visualisierungen zu erstellen, Fehler in Berechnungen zu beheben oder ganz frei auszuprobieren, wie Sie Ihre Story am besten erzählen.

Fragen Sie nach dem gewünschten Diagramm, z. B. einem Balken-, Linien- oder Wasserfalldiagramm oder einem Box-Whisker-Plot.Der Agent wählt eine passende Vorlage aus, meldet sie im Chat als „Passende Vorlage“ und bindet sie neu an Ihre Datenquelle und Felder an.Es gibt keine Vorlagengalerie zum Durchsuchen, da nur der Agent die Vorlagen verwenden kann.Studio kann auch Lesezeichen (.tbm-Dateien) aus Ihrem Ordner „Lesezeichen“ als Vorlagen verwenden.

Tableau-Skills sind schriftliche Anweisungen für eine bestimmte Art von Aufgabe.Sie finden sie in der Skill-Bibliothek.Der Agent verwendet einen Skill, wenn passend vorhanden, oder Sie können selbst einen mit /skill-name aufrufen.

### Zugreifen auf Ihren Chatverlauf

Verwenden Sie den Chatverlauf, um vorherige Arbeiten fortzusetzen, anstatt bei jeder neuen Sitzung von vorn zu beginnen.

1. Öffnen Sie Chat-Verlauf in der oberen rechten Ecke des Agent-Fensters.
2. Durchsuchen Sie vergangene Chats nach einem Thema.
3. Starten Sie einen neuen Chat, wenn Sie einen sauberen Kontext wünschen.
4. Um doppelten Aufwand zu vermeiden, verwenden Sie frühere Ausgaben und Assets bei Bedarf wieder.

Tableau Agent kann sich Details Chat-übergreifend merken, wie beispielsweise Ihre Einstellungen und den Kontext zu Ihrer Arbeit, und nutzt diese Erinnerungen, um seine Antworten anzupassen.Es gibt keine Möglichkeit, Erinnerungen im Tableau Agent-Fenster anzuzeigen oder zu verwalten.Der Agent schreibt sie in einen Ordner in Ihrem eigenen Tableau-Repository: My Tableau Repository/Tableau Agent/.memories.

### Verwenden von Agentenmodi

Tableau Studio unterstützt je nach Komplexität und Geschwindigkeit der Aufgabe unterschiedliche Arbeitsweisen.

#### Planungsmodus

Verwenden Sie den Planungsmodus für längere, argumentationslastige oder tokenintensive Aufgaben.

- Ist am besten geeignet für mehrstufige Analysen und Anfragen mit höherer Mehrdeutigkeit.
- Fördert das bewusste Schlussfolgern des Agenten vor einer Aktion.
- Ist nützlich, wenn Sie eine iterative Planung und Verfeinerung erwarten.

#### Autostart-Modus

Verwenden des Autostart-Modus

- Der Agent wird mit weniger Unterbrechungen bei Routineabläufen ausgeführt.
- Ist ideal, wenn Sie eine schnellere durchgehende Ausführung wünschen.
- Funktioniert am besten in Kombination mit einer vertrauenswürdigen Projekteinrichtung und klaren Prompts.

### Verwenden von Skills

Tableau Studio-Skills sind wiederverwendbare Workflows und kuratierte Funktionen, die Tableau Agent bei spezialisierten Aufgaben in Tableau Studio unterstützen sollen.Anstatt wiederkehrende oder komplexe Prozesse – wie etwa Prüfung der Datenqualität, Fehlerbehebung bei fehlerhaften Berechnungen, Überprüfung von Arbeitsmappen oder Löschen doppelter Arbeitsblätter – manuell durchzuführen, können Sie Ihre Ziele in natürlicher Sprache beschreiben.Tableau Agent identifiziert dann automatisch den richtigen Skill und wendet ihn direkt in Ihrem Erstellungs-Workflow an.

Es gibt zwei primäre Kategorien von Skills: integrierte Skills und benutzerdefinierte Skills.

#### Integrierte Skills

Tableau Studio wird mit zahlreichen von Tableau erstellten Skills vorinstalliert, um Ihnen den Einstieg zu erleichtern.Wir fügen häufig weitere integrierte Skills hinzu.

#### Benutzerdefinierte Skills

Um Tableau Agent über seine Standardfunktionen hinaus auszubauen, können Sie eigene Skills erstellen oder auf Tableau Exchange vorgefertigte Skills finden, die zu Ihrer spezifischen Arbeit passen.

### Bearbeiten einer früheren Nachricht

Bearbeiten Sie eine frühere Nachricht, um zu einem früheren Punkt im Chat zurückzukehren und eine andere Richtung einzuschlagen.Nutzen Sie diese Möglichkeit, wenn ein Prompt-Pfad zu nichts führt oder wenn Sie alternative Anweisungen vergleichen möchten.

Durch das Bearbeiten einer Nachricht wird nur die Konversation geändert.Änderungen, die der Agent an Ihrer Arbeitsmappe vorgenommen hat, werden nicht rückgängig gemacht – alle erstellten Tabellen, Berechnungen oder Formatierungen bleiben also so, wie sie sind.Um Änderungen an der Arbeitsmappe rückgängig zu machen, verwenden Sie die „Rückgängig“-Funktion in Tableau.

1. Zeigen Sie im Tableau Agent-Fenster mit der Maus auf die Nachricht, die Sie ändern möchten.
2. Wählen Sie das Bearbeitungssymbol (Bleistift) aus.
3. Aktualisieren Sie die Nachricht, und wählen Sie dann Senden aus.Um Ihre Änderungen zu verwerfen, wählen Sie Abbrechen aus.

**Hinweis**: Die erste Nachricht in einem Chat können Sie nicht bearbeiten.Wenn Sie so weit zurückgehen müssen, starten Sie stattdessen einen neuen Chat.