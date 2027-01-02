---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3452d6ffe3ef2b1166d654f87f07431db1f5d349e04df5308a86b9ad710bf13d
title: Hinzufügen von Tableau Studio-Skills
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57c085080353754cc577e5b063c81875975a61274a90ece6da5e7b96fd77f2bc
description: Tableau Studio-Skills sind kuratierte Funktionen und wiederverwendbare Analyse-Workflows, die Tableau Agent in die Lage versetzen, spezialisierte Aufgaben in Tableau Studio durchzuführen
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Tableau Studio-Skills

Tableau Studio-Skills sind kuratierte Funktionen und wiederverwendbare Analyse-Workflows, die Tableau Agent in die Lage versetzen, spezialisierte Aufgaben in Tableau Studio durchzuführen.

Mit jedem Skill kann Tableau Agent eine bestimmte Aufgabe effektiver ausführen – sei es die Überprüfung einer Arbeitsmappe, die Fehlerbehebung bei einer fehlerhaften Berechnung, die Prüfung der Datenqualität oder die Bereinigung doppelter Arbeitsblätter.Sie beschreiben Ihre Ziele einfach in natürlicher Sprache, und Tableau Agent erkennt automatisch den entsprechenden Skill und ruft ihn direkt in Ihrem Erstellungs-Workflow auf.

Tableau Studio wird mit einigen integrierten Skills vorinstalliert.Sie können weitere Skills in Tableau Exchange finden und installieren oder Ihre eigenen benutzerdefinierten Skills erstellen.

## Funktionsweise von Skills

Jeder Skill verfügt über eine kurze Liste mit Auslöserphrasen.Wenn Sie Tableau Agent etwas fragen und in dieser Frage eine dieser Phrasen vorkommt, wählt der Agent automatisch den passenden Skill aus.Sie müssen den Skill nicht selbst öffnen oder ausführen.Darüber hinaus verfügt jeder Skill über seinen eigenen Slash-Befehl für den direkten Zugriff.

Ohne einen Skill beantwortet der Agent Ihre Anfrage mittels Allgemeinwissen.Wenn der richtige Skill installiert ist, folgt der Agent einem getesteten, schrittweisen Workflow für diese Aufgabe, überprüft seine Arbeit und teilt Ihnen klar mit, was er tun konnte und was nicht.

## Welche Arten von Skills sind verfügbar?

Skills sind in sieben Kategorien gruppiert, damit Sie den richtigen für Ihre Aufgabe finden:

| Kategorie | Hilft bei |
| --- | --- |
| Analyse-Unterstützung | Breiter gefasste Analyseaufgaben: Orientierung in einer übernommenen Arbeitsmappe, Erstellen von Was-wäre-wenn-Analysen, Verfassen von Walkthroughs für Referenten und Erklären von Dashboards für nicht-technische Nutzer. |
| Erstellung und Design | Planung oder Bewertung eines Dashboards: Layout, Farbe, Quickinfos, Anmerkungen, Visualisierungskritik und mobile Layouts. |
| Berechnungen | Lesen, Schreiben, Neuzusammenstellen, Übersetzen (z. B. aus SQL oder DAX), Dokumentieren, Erklären, Fehlersuche und Optimieren berechneter Felder. |
| Inhaltsqualität | Überprüfungen auf Korrektheit: Rechtschreibung, Lokalisierungsbereitschaft, Eignung des Diagrammtyps, Konsistenz der Formatierung, Bildunterschriften und Überarbeitungen von Quickinfos. |
| Daten und Modell | Datenquellen, Verknüpfungen, Beziehungen, Schemas, Extrakte und geografische Rollen. |
| Veröffentlichen und Bereitstellen | Vorbereitung einer Arbeitsmappe auf die Übergabe: Preflight-Überprüfungen, Veröffentlichungsbereitschaft, Leistung, Bereinigung und Erkennung doppelter Blätter. |
| Meta (nur für Tableau-Administratoren) | Skills zu Studio selbst: Erste Schritte, Schulung zu den Tableau-Grundlagen, Tipps für Prompts und Erstellen oder Bewerten Ihrer eigenen Skills. |

## Wo Sie Skills finden

Skills werden in zwei Haupttypen unterteilt: integrierte Skills und benutzerdefinierte Skills.

### Integrierte Skills

Tableau Studio wird mit zahlreichen von Tableau erstellten Skills vorinstalliert, um Ihnen den Einstieg zu erleichtern.Wir fügen häufig weitere integrierte Skills hinzu.

1. Um die Liste der integrierten Skills anzuzeigen, navigieren Sie zu Tableau Agent.
2. Wählen Sie im Chat-Feld den Slash-Befehl aus, um zu sehen, welche Skills bereits integriert sind und was sie tun.
3. Scrollen Sie durch die Liste der Skills, oder geben Sie eine Abfrage in das Suchfeld ein, um bestimmte Skills zu finden.

### Benutzerdefinierte Skills

Um Tableau Agent über seine Standardfunktionen hinaus auszubauen, können Sie eigene Skills erstellen oder auf Tableau Exchange vorgefertigte Skills finden, die zu Ihrer spezifischen Arbeit passen.

Auf Tableau Exchange können Sie:

- Nach Schlüsselwort suchen
- Nach Kategorie durchsuchen
- Nach Tag filtern

Warum nicht gleich alles installieren?Jeder installierte Skill konkurriert um die Aufmerksamkeit des Agenten, wenn dieser entscheidet, wie er reagieren soll.Wenn Sie nur die Skills installieren, die Sie benötigen, bleibt der Agent fokussiert, und es ist wahrscheinlicher, dass der richtige Skill ausgelöst wird.

### Zugreifen auf und Verwenden von Skills

#### Verwenden eines integrierten Skills

Geben Sie im Studio-Agenten eine Anfrage in natürlicher Sprache ein, die erklärt, was Sie tun möchten. Beispiel:

„Ich bin neu hier.“ oder „Wo fange ich an?“ würde den Skill Onboarding-Concierge starten.„Bring mir Tableau bei.“ oder „Was ist die Markierungskarte?“ würde den Studio Primer (Grundlagen von Studio) starten.„Warum hat der Agent das nicht getan?“ oder „Welchen Skill sollte ich für … verwenden?“ würde den Prompt Coach (Prompt-Trainer) starten.

#### Installieren eines Skills aus Tableau Exchange

1. Gehen Sie im Tableau Agent-Chat-Feld in der Symbolleiste oben rechts zu „Weitere Aktionen“, und wählen Sie Skills aus.
2. Wählen Sie \+ Skill hinzufügen aus.
    
    Das Dialogfeld „Skills Exchange“ wird in einem neuen Fenster geöffnet.
    
    \[Screenshot einfügen\]
3. Suchen Sie nach dem, was Sie benötigen, oder durchsuchen Sie alles nach der Kategorie.
4. Wählen Sie den Skill aus, um mehr über seine Funktionsweise zu erfahren und Beispiele für seine Auslöserphrasen zu erhalten.
5. Wählen Sie „Herunterladen“ aus.

Der Skill wird auf Ihre Instanz von Tableau Agent heruntergeladen und unten in der Liste der Skills angezeigt, einsatzbereit.

#### Erstellen eines benutzerdefinierten Skills

1. Fordern Sie Tableau Agent auf, indem Sie bitten, „einen Skill zu erstellen“, oder wählen Sie „/skill-creator“ aus.
2. Folgen Sie den vom Skill Creator bereitgestellten Schritt-für-Schritt-Anweisungen.
3. Sobald dies abgeschlossen ist, bitten Sie Tableau Agent, das Ergebnis mit dem Skill „Grader Skill“ („/skill-grader-studio“) zu überprüfen.

### Ausführen eines Skills

Es gibt zwei Möglichkeiten, einen Skill zu starten, sobald er installiert ist:

- **Beschreiben Sie, was Sie möchten**.Beispiel: „Überprüfe die Datenqualität für diese Datenquelle.“Tableau Agent findet für Ihre Anfrage den richtigen Skill.
- **Verwenden Sie einen Slash-Befehl**.Einige Skills reagieren auch auf einen Slash-Befehl (z. B. „/datareview“).\[TBD: Bitte bestätigen, welche Skills Slash-Befehle unterstützen und wo Benutzer die Liste sehen können\]

## Tipps, wie Sie den richtigen Skill erhalten

- Seien Sie beim Formulieren der Aufgabe präzise: „Überprüfe diese Arbeitsmappe vor der Veröffentlichung“ funktioniert besser als „Überprüf das mal“.
- Öffnen Sie die Arbeitsmappe, an der Sie arbeiten möchten, bevor Sie eine Frage stellen, damit Tableau Agent sie lesen kann.
- Wenn der falsche Skill ausgeführt wird, oder überhaupt keiner, fragen Sie den Prompt Coach: „Hilf mir, das zu formulieren.“Der Skill wird Ihnen eine Zeile einblenden, damit Sie genau das einfügen können, was der Auslöser des Skills ist.
- Skills teilen Ihnen mit, wenn sie einen Teil einer Aufgabe nicht ausführen können, und was sie stattdessen getan haben.Lesen Sie die Zusammenfassung am Ende jeder Antwort.

### Siehe auch

Tableau Studio-Entwicklerhandbuch \[TBD: Link\]

Skills auf Tableau Exchange \[TBD: Link\]