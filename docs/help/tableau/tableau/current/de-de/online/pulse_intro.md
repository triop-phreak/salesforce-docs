---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95a3fd09856c5351c08e18ff892e621fff7430de4dbdac8b3c665c45c55fe3be
title: Versionshinweise zu Tableau Pulse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6986f8bb404aefb496240cb2c6cdad532751ef686a9cb7908150b398f4f29a75
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Versionshinweise zu Tableau Pulse

Erfahren Sie, was in den neuesten Tableau Pulse-Versionen neu ist.Allgemeine Informationen zu Tableau Pulse finden Sie in [Über Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_about.htm).Die Versionshinweise auf dieser Seite gelten speziell für Tableau Pulse.Informationen zu Funktionen von Tableau Cloud finden Sie in den [Tableau Cloud-Versionshinweise](https://help.tableau.com/current/online/de-de/whatsnew_online.htm).

## Versionshinweise

### Hinzugefügt am 23. Oktober 2026

#### Fragen Sie Tableau Agent in Pulse nach einem beliebigen Datum in Ihren Daten (Tableau+ oder „KI ausprobieren“ erforderlich)

Ganz gleich, ob Sie nach vor drei Tagen oder vor drei Jahren fragen, filtert Tableau Agent in Pulse die Daten so, dass Ihre Frage beantwortet werden, ohne dass Sie einen benutzerdefinierten Kalender oder Vergleich dazu benötigen.Sie können jedes in Ihrer Datenquelle vorhandene Datum und jedes Vergleichsdatum untersuchen.Bisher waren Sie darauf beschränkt, Fragen zu einem bestimmten Zeitraum bis heute, einem kompletten Zeitraum oder einem rollierenden Zeitfenster zu stellen, die als Metrikfilter verfügbar sind.

Tableau Agent in Pulse verwendet vorab verarbeitete Erkenntnisse, um Ihre Fragen zu diesen Datumsangaben zu beantworten, sodass Sie darauf vertrauen können, dass die Erkenntnisse auf derselben statistischen Analyse basieren, die anderen Erkenntnissen von Tableau Pulse zugrunde liegt.Tableau Agent in Pulse verknüpft eine Erkenntnis jedoch nur dann mit einer Metrikquelle, wenn für diesen Zeitraum eine Metrik generiert werden kann – was möglich ist, wenn der Zeitraum mit den verfügbaren Filtern für den Zeitraum bis heute, für vollständige Zeiträume oder für rollierende Zeitfenster übereinstimmt.

Informationen über den Zugriff auf Tableau Agent in Pulse finden Sie unter [Fragen stellen mit Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm#quick-query).

![Tableau Agent in Pulse vergleicht den Marktanteil für August und September mit Juni und Juli](/tableau/current/de-de/online/de-de/Img/pulse_agent_specific_time_period.png)

### Hinzugefügt am 8. Oktober 2026

#### Hinzufügen von Links zu den Dimensionselementen für eine Metrik

Helfen Sie Betrachtern von Metriken, weitere Informationen zu erhalten oder Maßnahmen zu ergreifen, indem Sie Links zu den Aufschlüsselungs- und Erkenntnisbalkendiagrammen für Metriken hinzufügen.Beim Erstellen oder Bearbeiten einer Metrikdefinition fügen Sie im Rahmen des Schritts „Erkenntnisse“ Links zu den Dimensionen hinzu, die in diesen Diagrammen angezeigt werden.Die von Ihnen definierten Links können Dimensionen als Variablen enthalten, um dynamische Links zu erstellen, die für einzelne Dimensionselemente spezifisch sind.Wenn Sie beispielsweise über eigene Workflows für verschiedene Produktgebiete verfügen, können Sie eine Variable einfügen, um Metrikbetrachter an den richtigen Workflow für jedes Gebiet weiterzuleiten.Weitere Informationen finden Sie unter [Hinzufügen von Dimensionslinks](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#dimension-links).

Wenn Sie mit der Maus auf einen Balken in einem Diagramm zeigen, können Sie sehen, ob mit diesem Dimensionselement Links verknüpft sind.Klicken Sie auf den Balken, um auf die Links zuzugreifen.Wenn ein Dimensionselement keine Links hat, gelangen Sie durch Klicken auf den Balken zu einer Metrik, die nach diesem Dimensionselement gefiltert ist.Wenn ein Dimensionselement über Links verfügt, wird über den Links eine Option angezeigt, mit der Sie zu der gefilterten Metrik gelangen.

![Ein Link zu dem Element „CSAT-Feedback zu dem Burger“ für die Dimension „Menükategorie“](/tableau/current/de-de/online/de-de/Img/pulse_insight_link.png)

#### Vollständiger Überblick über Ihre Metriken in Slack

Sie müssen Slack nicht verlassen, um Metriken zu untersuchen und mit anderen Benutzern an Metriken zusammenzuarbeiten.Wenn Sie nun einen Metrik-Link in Slack freigeben, wird dieser Link geöffnet, sodass die vollständige Metrik sichtbar wird, einschließlich der wichtigsten Erkenntnisse und aller Benachrichtigungen.Klicken Sie auf die Metrik, um weitere Details und den Konversationsverlauf zu öffnen.Auf der Registerkarte „Unterhaltungen“ sehen Sie alle öffentlichen Threads, in denen der Metrik-Link geteilt wurde, sodass Sie auf dem Laufenden bleiben und Diskussionen über die Daten für alle in Ihrer Organisation transparent werden.Weitere Informationen finden Sie unter [Teilen von Metriken in Slack](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#slack-share).

![Die Metrik „Marktanteil“, in Slack eingeblendet und mit geöffnetem Detailbereich angezeigt, sodass Filter, Wert, Vergleich, Status, Benachrichtigungen und Erkenntnisse sichtbar werden](/tableau/current/de-de/online/de-de/Img/pulse_slack_unfurling.png)

### Hinzugefügt am 26. August 2026

#### Erhalten von Metrikzusammenfassungen und Benachrichtigungen in Microsoft Teams

Tableau Pulse hilft Ihnen, Ihre Daten in Ihrem Arbeitsablauf zu überwachen.Jetzt können Sie sich wichtige Aktualisierungen zu Ihren Metriken in Microsoft Teams senden lassen.Tableau Pulse-Zusammenfassungen und -Benachrichtigungen werden in Ihren Nachrichten angezeigt, sodass Sie die App nicht öffnen müssen, um zu sehen, wie sich Ihre Metriken entwickeln.Informationen über die Tableau-App für Microsoft Teams finden Sie unter [Zugriff auf Tableau-Inhalte in Microsoft 365](https://help.tableau.com/current/online/de-de/teams_explore.htm).

![Tableau Pulse-Zusammenfassung, als Microsoft Teams-Nachricht mit 3 Umsatzmetriken gesendet](/tableau/current/de-de/online/de-de/Img/pulse_teams_digest.png)

Um Zusammenfassungen und Benachrichtigungen in Microsoft Teams zu erhalten, müssen Sie die Tableau-App mindestens einmal verwenden und mindestens einer Metrik folgen.Diese Zusammenfassungen werden gemäß den Einstellungen bereitgestellt, die Sie auf der Tableau Pulse-Website festgelegt haben.Wenn Sie Zusammenfassungen in einer anderen Häufigkeit erhalten möchten, oder nur Ihre bevorzugten Metriken in Zusammenfassungen erhalten oder Benachrichtigungen für bestimmte Metriken deaktivieren möchten, wählen Sie „Zusammenfassung verwalten“ aus, um zu der Tableau Pulse-Website zu gelangen und Ihre Einstellungen zu aktualisieren.Weitere Informationen finden Sie unter [Verwalten Ihrer Tableau Pulse-Zusammenfassung](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#manage-digest) und [Ausschalten von Warnmeldungen für eine Metrik](https://help.tableau.com/current/online/de-de/pulse_alerts.htm#turn-off).

#### Organisieren von Metriken mit Tags

Sie können einer Metrikdefinition jetzt bis zu 10 Tags hinzufügen, wenn Sie die Hauptdefinition einrichten.Weitere Informationen dazu finden Sie unter [Konfigurieren der Kerndefinition](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#create).Die Tags, die Sie hinzufügen, werden für die Definition und für Metriken angezeigt, die auf dieser Definition basieren.Mit diesen Tags können Sie Metriken sortieren und Metrikdefinitionen filtern.

Um Ihre Metriken zu sortieren, wählen Sie auf der Registerkarte „Folge ich“ auf der Tableau Pulse-Homepage das Menü „Sortieren nach“ und dann „Tags“ aus.

![Metriken auf der Tableau Pulse-Homepage, sortiert nach dem Tag „Sales Leaders“](/tableau/current/de-de/online/de-de/Img/pulse_sort_tags.png)

Tags werden auch als Filter auf der Tableau Pulse-Homepage auf der Registerkarte „Metriken durchsuchen“ angezeigt.Um Metrikdefinitionen nach Tag zu filtern, wählen Sie eines der Tags oberhalb der Definitionsliste aus.

![Eine Liste von Metrikdefinitionen, gefiltert nach dem Tag „Sales Leaders“](/tableau/current/de-de/online/de-de/Img/pulse_browse_tags.png)

#### Fragen Sie Tableau Agent in Pulse nach stärksten oder schwächsten Dimensionselementen (Tableau+ oder „KI ausprobieren“ erforderlich)

Möchten Sie erfahren, welche Produkte sich am besten verkaufen oder bei welchen Kunden es Schwierigkeiten gibt?Fragen Sie Tableau Agent in Pulse nach den stärksten oder schwächsten Faktoren, Detraktoren oder Treibern für eine Dimension.Wenn es Ziele oder Schwellenwerte gibt, die für diese Dimension aufgeschlüsselt werden können, können Sie fragen, wie sich die Dimensionselemente im Vergleich zu dem Ziel- bzw. Schwellenwert machen.

In der Standardeinstellung meldet Tableau Agent in Pulse die oberen oder unteren 7 Dimensionselemente, wenn Sie keine Zahl angeben.Sie können Informationen über bis zu 50 Dimensionselemente abrufen, indem Sie die Zahl in Ihrer Frage angeben.Informationen über den Zugriff auf Tableau Agent in Pulse finden Sie unter [Fragen stellen mit Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm#quick-query).

![Ein Balkendiagramm, das die besten 20 Vertriebsmitarbeiter nach Marktanteil zeigt](/tableau/current/de-de/online/de-de/Img/pulse_discover_top_n.png)

#### Starten einer Konversation mit Tableau Agent in Pulse von einer E-Mail-Zusammenfassung aus (Tableau+ oder „KI ausprobieren“ erforderlich)

Untersuchen Sie die Metriken in Ihrer E-Mail-Zusammenfassung, indem Sie die Fragen auswählen, die neben den Metrikgruppennamen angezeigt werden.Diese Fragen öffnen Tableau Agent in Pulse, wo Sie die Konversation fortsetzen können, um weitere Erkenntnisse über diese Gruppe von Metriken zu gewinnen.Damit diese Fragen in Ihrer E-Mail-Zusammenfassung angezeigt werden, müssen Ihre Metriken nach Datenquelle oder Metrikdefinition sortiert sein.

![Eine E-Mail-Zusammenfassung mit der Frage „Was führt zu diesen Änderungen?“Fragen Sie Tableau Agent in Pulse.](/tableau/current/de-de/online/de-de/Img/tableau_email_digest_hook.png)

### Hinzugefügt am 2. Juli 2026

#### Anzeigen der Metriken im dunklen Modus

Tableau Pulse verwendet jetzt das Design, das Sie für Tableau Cloud festgelegt haben.Sie können Ihr Design auf der Tableau Cloud-Kontoeinstellungsseite festlegen.

1. Um Ihr Design festzulegen, rufen Sie die Tableau Cloud-Startseite auf.Wenn Sie gerade Tableau Pulse geöffnet haben, klicken Sie auf das Pfeilsymbol neben dem Tableau Pulse-Titel in der Kopfzeile, um zurück zu Tableau Cloud zu gelangen.
2. Wählen Sie Ihr Profilsymbol rechts oben auf der Seite aus.
3. Wählen Sie Eigene Kontoeinstellungen aus.
4. Wählen Sie unter „Barrierefreiheit“ für das Design die Option Dunkel aus.
5. Wählen Sie Änderungen speichern aus.

![Die Tableau Pulse-Startseite mit Metriken im dunklen Modus](/tableau/current/de-de/online/de-de/Img/pulse_dark_mode.png)

#### Erhalten von besseren Antworten mit einem aktualisierten Tableau Agent in Pulse (Erweiterte Fragen und Antworten)

Tableau Agent in Pulse (früher als erweiterte Fragen und Antworten oder „Erkunden“ bezeichnet) wird jetzt von GPT-5.2 unterstützt.Durch dieses aktualisierte Large Language Modell ist Tableau Agent in Pulse in der Lage, bei der Beantwortung Ihrer Fragen komplexere Daten mit größerer Genauigkeit zu verarbeiten.Weitere Informationen zu Tableau Agent in Pulse finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm).

Das GPT-5.2-Modell wurde ausgewählt, weil es am besten für die Bereitstellung zuverlässiger und vertrauenswürdiger Antworten für Tableau Agent in Pulse geeignet ist.Beachten Sie, dass dieses Modell Ihre Daten nicht analysiert.Stattdessen greift es auf zuvor berechnete Erkenntnisse zurück, die auf statistischen Analysen basieren, die von Tableau zur Beantwortung von Fragen zu Ihren Metriken durchgeführt wurden.

#### Finden Sie heraus, wer eine Metrikdefinition bearbeitet hat

Die neue Beschriftung „Letzte Änderung von“ zeigt den Benutzer an, der zuletzt eine Metrikdefinition bearbeitet hat.Diese Beschriftung erscheint auf der Registerkarte „Metriken durchsuchen“ auf der Startseite, auf der Seite, auf der Metriken gemäß einer Definition aufgelistet werden, und in den Metadateninformationen für eine Metrik.

![Spalte „Letzte Änderung von“ in der Liste der Metrikdefinitionen](/tableau/current/de-de/online/de-de/Img/pulse_last_modified_browse.png)

![„Letzte Änderung von“ in den Metadaten der Metrikdetails](/tableau/current/de-de/online/de-de/Img/pulse_last_modified_details.png)

### Hinzugefügt am 18. Juni 2026

#### Testen Sie Tableau Agent in Pulse (erweiterte Fragen und Antworten) kostenlos auf Ihrer bestehenden Tableau-Site

Tableau-Site-Administratoren können jetzt mit der Site-Einstellung „KI ausprobieren“ eine Testversion von Tableau Agent in Pulse (Erweiterte Fragen und Antworten) aktivieren.„KI ausprobieren“ ist die einzige Möglichkeit, KI-Funktionen auf einer vorhandenen Tableau-Site zu testen.Zum Starten der Testversion muss einfach nur die entsprechende Einstellung in Tableau Cloud aktiviert werden. Dazu ist keine Einrichtung einer Salesforce-Organisation erforderlich.Die Testversion läuft 60 Tage. Sie können den Zugriff auf Tableau Agent in Pulse (Erweiterte Fragen und Antworten) auf bestimmte Benutzergruppen beschränken oder allen Benutzern einer Site zur Verfügung stellen.Weitere Informationen finden Sie unter [Ausprobieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/tableau_gai_trial.htm).

#### Beschränken des Zugriffs auf Tableau Agent in Pulse (Erweiterte Fragen und Antworten)

Wenn Sie als Tableau-Site-Administrator Tableau Agent in Pulse (Erweiterte Fragen und Antworten) aktivieren, können Sie den Zugriff auf bestimmte Benutzergruppen beschränken.Dadurch kann zunächst eine Gruppe von Benutzern Tableau Agent in Pulse testen, bevor Sie die Funktion für alle Benutzer auf einer Site zugänglich machen.Informationen zum Anpassen der Site-Einstellungen finden Sie unter [Aktivieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-enhancedQA-discover).

**Hinweis:** Das Feature „Erweiterte Fragen und Antworten (Erkunden)“ wurde in Pulse in Tableau Agent umbenannt.Die Funktionalität bleibt gleich.Nur der Name hat sich geändert.Die Namensänderung wird in kommenden Versionen angezeigt.

### Hinzugefügt am 4. Juni 2026

#### Erstellen von punktuellen Metriken zum Nachverfolgen von Momentaufnahmen Ihrer Daten

Die neue Einstellung für die Zeitlichkeit einer Metrikdefinition bietet zwei Optionen: im zeitlichen Verlauf und letzter Zeitpunkt.Diese Funktion definiert, ob sich ein Metrikwert auf den gesamten Zeitraum bezieht oder er eine Momentaufnahme der Daten am letzten Tag des Zeitraums ist.Informationen zum Konfigurieren der Kernmetrikdefinition finden Sie unter [Definieren des Metrikwerts](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#Define).

![Einstellung „Zeitlichkeit“ in der Kernmetrikdefinition](/tableau/current/de-de/online/de-de/Img/pulse_point_in_time_setting.png)

Wenn Sie die Zeitlichkeit auf den letzten Zeitpunkt festlegen, ist der Metrikwert das Aggregat der Daten am letzten Tag des Zeitraums.Wenn die Punkte auf dem Metrikdiagramm mehr als einen einzelnen Tag darstellen, bezieht sich der Wert jedes Punkts auf dem Diagramm auf den letzten Tag des Zeitraums, den der Punkt umfasst.Diese Einstellung ist nützlich für Daten, bei denen ein kumulativer Metrikwert für den gesamten Zeitraum keinen Sinn ergibt, wie z. B. bei Bestandsdaten.Metriken dieses Typs sind mit dem Badge „Letzter Zeitpunkt“ gekennzeichnet.

![Zeitpunkt-Badge auf der Metrikdetailseite](/tableau/current/de-de/online/de-de/Img/pulse_point_in_time_badge.png)

Die Standardeinstellung für die Zeitlichkeit ist „Im zeitlichen Verlauf“.Der Metrikwert mit der Zeitlichkeit „Im zeitlichen Verlauf“ ist über den gesamten Zeitraum kumulativ, und jeder Punkt in einem nicht kumulativen Metrikdiagramm hat den aggregierten Wert für den Zeitraum, den dieser Punkt umfasst.Vor der Einführung der Zeitlichkeitseinstellung wurden alle Metriken im zeitlichen Verlauf dargestellt, außer Sie verwendeten den erweiterten Editor zur Berechnung einer Zeitpunkt-Metrik.

### Hinzugefügt am 14. April 2026

#### Überwachen von Pulse-Metriken auf Ihrem Startbildschirm

Um Ihre bevorzugten Pulse-Metriken genauer im Auge zu behalten, fügen Sie das Tableau-Widget Ihrem Startbildschirm hinzu.Damit das Widget Pulse-Metriken anzeigt, müssen Sie Metriken als Favoriten hinzufügen und die App-Einstellungen so anpassen, dass das Widget auf Ihre Daten zugreifen kann.Informationen über das Konfigurieren von Einstellungen und Auswählen von Metriken für das Widget finden Sie unter [Konfigurieren des Tableau-Widgets zum Anzeigen von Metriken auf Ihrem Startbildschirm](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_interact.htm#widget).

![Widget mit Metriken für Gesprächszeit und Wartezeit](/tableau/current/de-de/online/de-de/Img/pulse_mobile_widget.png)

### Hinzugefügt am 26. März 2026

#### Filtern von Pulse-Metriken in Dashboards

Mit dem Pulse-Objekt können Sie neben Visualisierungen auch Metriken zu Dashboards hinzufügen.Sie können das Pulse-Objekt jetzt so konfigurieren, dass es reagiert, wenn Sie einen Eingabefilter auf dem Dashboard auswählen.Damit das Pulse-Objekt auf einen Filter reagiert, muss der Filter eine Dimension aus derselben Datenquelle sein, mit der die Metrikdefinition verbunden ist, und diese Dimension muss ein anpassbarer Metrikfilter für die Metrikdefinition sein.Informationen über das Konfigurieren des Pulse-Objekts und zur Zusammenarbeit von Filtern mit dem Pulse-Objekt finden Sie unter [Hinzufügen von Metriken zu einem Dashboard](https://help.tableau.com/current/online/de-de/pulse_dashboard.htm#dashboard-object).

![Pulse-Dashboard-Objektfilteroption](/tableau/current/de-de/online/de-de/Img/pulse_dashboard_object_filters.png)

#### Anzeigen von Pulse-Metriken im Dashboard-Abonnement und exportieren von Bildern

Wenn Sie ein Dashboard-Abonnement erhalten, das ein Bild enthält, oder wenn Sie ein Bild eines Dashboards exportieren, sind Pulse-Metriken jetzt in dem Dashboard-Bild enthalten.Beachten Sie, dass PDF- und PowerPoint-Exporte von Dashboards Pulse-Metriken noch nicht unterstützen.Informationen über das Abonnieren eines Dashboards finden Sie unter [Erstellen eines Abonnements für eine Ansicht oder Arbeitsmappe](https://help.tableau.com/current/online/de-de/subscribe_user.htm).

![Pulse-Verkaufsmetriken in einem Bild aus einem E-Mail-Abonnement](/tableau/current/de-de/online/de-de/Img/pulse_dashboard_subscription.png)

### Hinzugefügt am 12. März 2026

#### Verschaffen Sie sich einen Überblick über Ihre Metriken mit optimierten E-Mail-Zusammenfassungen

E-Mail-Zusammenfassungen von Tableau Pulse haben ein neues Layout, das Ihnen hilft, bei Ihren Metriken schnell auf dem Laufenden zu bleiben.Das kompakte Design stellt wichtige Informationen über mehr Ihrer Metriken auf dem Bildschirm zusammen.Um sicherzustellen, dass Sie E-Mail-Zusammenfassungen erhalten, lesen Sie [Verwalten Ihrer Tableau Pulse-Zusammenfassung](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#manage-digest).

![Eine kompakte Liste von Metriken in einer E-Mail-Zusammenfassung](/tableau/current/de-de/online/de-de/Img/pulse_digest_redesign.png)

#### Verstehen der Erkenntnisse aus erweiterten Fragen und Antworten mit Inline-Visualisierungen (Tableau+-Lizenzedition erforderlich)

Das Feature „Erweiterte Fragen und Antworten“ beantwortet Ihre Fragen, indem es jede Erkenntnis kurz und knapp mit Zitaten für jede Erkenntnisquelle belegt.Diese Kurzdarstellung von Erkenntnissen wird nun mit einer Inline-Visualisierung aus der wichtigsten Erkenntnisquelle illustriert.Bisher mussten Sie auf jedes Zitat klicken, um die Erkenntnisquelle anzuzeigen.Wenn es mehrere Erkenntnisquellen gibt, können Sie trotzdem auf die Zitatnummern klicken, um die anderen Erkenntnisquellen und deren Visualisierungen anzuzeigen.Informationen zu erweiterten Fragen und Antworten finden Sie unter [Erkunden von Gruppen von Metriken mit Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm#Explore)

![Ein Inline-Balkendiagramm, das Erkenntnisse über den Gesamtumsatz bereitstellt](/tableau/current/de-de/online/de-de/Img/pulse_inline_viz.png)

### Hinzugefügt am 6. Februar 2026

#### Sie können ganz einfach über Ihre Tableau Pulse-Startseite in Ihre Daten eintauchen (Tableau+-Lizenzedition erforderlich)

Die neue Schaltfläche Mit KI entdecken (Discover with AI) auf der Startseite von Tableau Pulse bietet Ihnen schnellen Zugriff auf die erweiterten Fragen und Antworten.Die erweiterte F&A-Funktion, auch bekannt als „Erkunden“, ist eine KI-gestützte Konversationsmethode zur Untersuchung Ihrer Daten.Stellen Sie eine Frage in natürlicher Sprache, und die erweiterte F&A-Funktion untersucht die Metriken in einer Gruppe, um Erkenntnisse zu gewinnen.Damit die Schaltfläche „Mit KI analysieren“ auf Ihrer Startseite angezeigt wird, müssen Ihre Metriken nach Datenquelle oder Definition sortiert sein.Weitere Informationen zur erweiterten F&A-Funktion finden Sie unter [Erkunden von Gruppen von Metriken mit Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm#Explore)

![Schaltfläche „Mit KI analysieren“ über einer Gruppe von Metriken](/tableau/current/de-de/online/de-de/Img/pulse_discover_quick_query.png)

### Hinzugefügt am 29. Januar 2026

#### Ausschalten von Warnmeldungen für eine Metrik

Sie erhalten eine Warnmeldung, wenn eine Metrik, der Sie folgen, einen ungünstigen Schwellenwert überschreitet oder einen neuen ungünstigen Trend aufweist.Wenn Sie für eine bestimmte Metrik keine Warnmeldungen erhalten möchten, deaktivieren Sie die Warnmeldungen für diese Metrik.Um Warnmeldungen zu deaktivieren, wählen Sie für diese Metrik das Aktionsmenü (⋮ oder ⋯) und dann Warnmeldungen deaktivieren aus.

![Menüoption zum Deaktivieren von Benachrichtigungen über eine Metrik](/tableau/current/de-de/online/de-de/Img/pulse_turn_off_alert.png)

Um eine Liste der Metriken anzuzeigen, für die Sie Warnmeldungen deaktiviert haben, wählen Sie Ihr Benutzersymbol in der oberen rechten Ecke einer beliebigen Tableau Pulse-Seite aus.Klicken Sie auf Einstellungen und wählen Sie die Registerkarte Warnungen aus.Wenn Sie entscheiden, dass Sie wieder Warnmeldungen erhalten möchten, klicken Sie auf eine Metrik in dieser Liste, um sie zu öffnen, und wählen Sie das Aktionsmenü und dann Warnungen einschalten aus.

![Liste der Metriken mit deaktivierten Warnmeldungen](/tableau/current/de-de/online/de-de/Img/pulse_alert_preferences.png)

#### Geben Sie Ihrem Ziel oder Schwellenwert einen benutzerdefinierten Namen

Wenn die Standardbeschriftung „Ziel“ oder „Schwellenwert“ nicht den Daten Ihrer Organisation entspricht, können Sie eine benutzerdefinierte Beschriftung eingeben, die den Betrachtern der Metrik angezeigt werden soll.Sie können sowohl für Datenquellenziele und -schwellenwerte als auch für manuelle Ziele und Schwellenwerte eine benutzerdefinierte Bezeichnung festlegen.Weitere Informationen zum Festlegen von Zielen und Schwellenwerten finden Sie unter [Konfigurieren von Datenquellenzielen und -Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-goal) und [Festlegen von manuellen Zielen und Schwellenwerten mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_goals.htm).

![Option für benutzerdefinierte Zielbeschriftung](/tableau/current/de-de/online/de-de/Img/pulse_custom_goal_label.png)

Diese benutzerdefinierte Beschriftung erscheint auf dem Fortschrittsindikator für das Ziel oder den Schwellenwert, im Metrikdiagramm und in Erkenntnissen.Ein Ziel mit der benutzerdefinierten Beschriftung „Ziel“ gibt beispielsweise an, zu welchem Grad das Ziel erreicht wurde.

![Benutzerdefinierte Beschriftung, die den Grad der Zielerreichung anzeigt](/tableau/current/de-de/online/de-de/Img/pulse_custom_goal_progress.png)

#### Mit erweiterten Fragen und Antworten mehr über korrelierte Metriken erfahren (Tableau+-Lizenzedition erforderlich)

Sie können jetzt erweiterte Fragen und Antworten zu Ähnlichkeiten zwischen Metriken stellen.Erweiterte Fragen und Antworten geben Aufschluss über die Stärke und Richtung der Korrelation und darüber, ob sie positiv oder negativ ist.Um auf das erweiterte F&A-Feature zuzugreifen, klicken Sie auf die Schaltfläche „Fragen“ in einer Metrik, und wählen Sie dann eine erweiterte F&A-Frage aus.Oder wählen Sie auf der Pulse-Startseite eine der erweiterten Q&A-Fragen für eine Gruppe von Metriken aus.

![Kurzbeschreibung der korrelierten Metrikeinblicke, die die Beziehung zwischen COGS und dem Materialpreis pro Einheit zeigen](/tableau/current/de-de/online/de-de/Img/pulse_discover_correlation.png)

Die erweiterte F&A-Funktion sucht nur bei Metrikdefinitionen nach Korrelationen, für die Korrelationskandidaten identifiziert wurden.Damit erweiterte Fragen und Antworten eine Korrelation erklären können, muss der Korrelationskoeffizient mindestens 0,7 betragen, und die Korrelation muss innerhalb des spezifischen Zeitraums auftreten, nach dem Sie fragen.Informationen zum Konfigurieren von Korrelationskandidaten finden Sie unter [Konfigurieren von Erkenntnissen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-insights).

### Hinzugefügt am 8. Januar 2026

#### Überwachen Sie, ob eine Metrik auf dem richtigen Weg ist, ihr Ziel zu erreichen (Tableau+-Lizenz erforderlich)

Bei Metriken, für die ein Ziel festgelegt ist, können Sie jetzt sehen, ob die Metrik ihr Ziel voraussichtlich bis zum Ende des aktuellen Zeitraums erreichen wird.Der Status „Auf Kurs“ oder „Nicht auf Kurs“ einer Metrik wird neben dem Fortschritt angezeigt. Gleichzeitig wird Prognose im Diagramm entsprechend dem Status grün oder rot dargestellt.Wenn Sie nicht möchten, dass diese Informationen bei einer Metrik angezeigt werden, deaktivieren Sie den Erkenntnistyp „Fortschritt zum Ziel“ in der Metrikdefinition.Weitere Informationen finden Sie unter [Konfigurieren von Erkenntnissen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-insights).

![Einblicke in das Tempo zum Ziel, die zeigen, dass das Ziel für das Quartal auf dem richtigen Weg ist](/tableau/current/de-de/online/de-de/Img/pulse_pace_to_goal.png)

#### Behalten Sie Ihre bevorzugten Metriken im Blick

Wenn es wichtige Metriken gibt, die Sie beobachten möchten, wählen Sie das Sternsymbol aus, um sie zu Ihren Favoriten hinzuzufügen.Um eine Metrik als Favorit hinzufügen zu können, müssen Sie ihr folgen.

![Favoritensternsymbol auf einer Metrik](/tableau/current/de-de/online/de-de/Img/pulse_favorite_metric.png)

Sie können die auf Ihrer Tableau Pulse-Homepage angezeigten Metriken filtern, sodass nur Favoriten angezeigt werden.Sie können Ihre Einstellungen auch so anpassen, dass nur als Favoriten gespeicherte Metriken in E-Mail- und Slack-Zusammenfassungen angezeigt werden.Beachten Sie, dass Sie weiterhin Benachrichtigungen für alle Metriken erhalten, denen Sie folgen, auch wenn Sie Ihre Zusammenfassungen so einstellen, dass nur Favoriten angezeigt werden.Informationen über das Festlegen Ihrer Einstellungen für Zusammenfassungen finden Sie unter [Verwalten Ihrer Tableau Pulse-Zusammenfassung](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#manage-digest).

![Filtern nach allen oder Ihren bevorzugten Metrikoptionen](/tableau/current/de-de/online/de-de/Img/pulse_favorite_filter.png)

### Hinzugefügt am 18. Dezember 2025

#### Validieren Ihres benutzerdefinierten Kalenders

Wenn Sie einen benutzerdefinierten Kalender als Teil einer Metrikdefinition konfigurieren, validiert Tableau Pulse die Daten, um sicherzustellen, dass sie im richtigen Format vorliegen.Wird dabei ein Fehler festgestellt, erscheint eine Fehlermeldung, die Ihnen bei der Fehlerbehebung hilft.Der angezeigte Fehler ist der erste Fehler, auf den Tableau Pulse stößt.Informationen dazu, wie Tableau Pulse die Felder in Ihrem benutzerdefinierten Kalender validiert, finden Sie unter [Anforderungen an benutzerdefinierte Kalender](https://help.tableau.com/current/online/de-de/pulse_data_source_requirements.htm#ds-requirement-calendar).

![Fehlermeldung eines benutzerdefinierten Kalenders für einen Monat, der bereits verwendet wird](/tableau/current/de-de/online/de-de/Img/pulse_custom_calendar_validation.png)

### Hinzugefügt am 20. November 2025

#### Erhalten Sie mobile Benachrichtigungen bei wichtigen Änderungen an Ihren Metriken

Tableau Mobile sendet Ihnen jetzt Warnungen als Push-Benachrichtigungen, wenn es ungünstige Änderungen an den von Ihnen verfolgten Metriken feststellt.Zu diesen Warnungen gehört es, wenn eine Metrik einen ungünstigen Schwellenwert überschreitet und wenn ein neuer ungünstiger Trend erkannt wird.Tippen Sie auf eine Benachrichtigung, um mehr über diese Änderungen an Ihren Daten zu erfahren.

![Mobile Benachrichtigung bei ungünstigem Trend](/tableau/current/de-de/online/de-de/Img/pulse_mobile_push_notification.png)

Um Push-Benachrichtigungen zu erhalten, müssen Sie Benachrichtigungen für die Tableau-App auf Ihrem Gerät aktivieren.Sie erhalten diese Benachrichtigungen auch dann, wenn die Tableau Mobile-App geschlossen ist, solange Sie Benachrichtigungen aktiviert haben.Wenn Sie ein Android-Gerät besitzen, sind diese Benachrichtigungen bei der Installation der Tableau-App standardmäßig deaktiviert.

##### Benachrichtigungen auf Android aktivieren

1. Navigieren Sie auf Ihrem Android-Gerät zu Einstellungen > Benachrichtigungen > App-Benachrichtigungen.
2. Wählen Sie im Menü die Option Alle Apps aus.
3. Wählen Sie Tableau aus.
4. Wählen Sie unter „Benachrichtigungskategorien“ die Option Nicht verwendete Kategorien anzeigen aus.
5. Wählen Sie Andereaus.
6. Stellen Sie sicher, dass der Tableau Pulse-Schalter aktiviert ist.

##### Benachrichtigungen auf iOS aktivieren

1. Navigieren Sie auf Ihrem iOS-Gerät zu Einstellungen > Benachrichtigungen.
2. Wählen Sie Tableau aus.
3. Stellen Sie sicher, dass der Umschalter Benachrichtigungen zulassen aktiviert ist.

#### Erhalten von Erkenntnissen aus dem erweiterten Q&A-Feature zu Zielen und Schwellenwerten (Tableau+-Lizenzedition erforderlich)

Wenn eine Metrik über ein Ziel oder einen Schwellenwert verfügt, verfügt das erweiterte Q&A-Feature jetzt über diesen Kontext und liefert Ihnen Einblicke in die Leistung der Daten im Vergleich zum Ziel oder Schwellenwert.Um auf das erweiterte Q&A-Feature zuzugreifen, klicken Sie auf die Schaltfläche „Fragen“ in einer Metrik, und wählen Sie dann eine erweiterte Q&A-Frage aus.Oder wählen Sie auf der Pulse-Startseite eine der erweiterten Q&A-Fragen für eine Gruppe von Metriken aus.

![Einblick in die Wahrscheinlichkeit, das Ziel zu erreichen](/tableau/current/de-de/online/de-de/Img/pulse_discover_goal.png)

#### Überprüfen von Zielen und Schwellenwerten auf Ihrer Tableau Pulse-Startseite

Die Metrikkarten, die auf der Registerkarte „Folgen“ auf der Startseite angezeigt werden, zeigen jetzt Ziel- und Schwellenwertinformationen an.Sie sehen auf einen Blick, wie alle Ihre Metriken sowohl im Vergleich zum vorherigen Zeitraum als auch relativ zu Zielen oder Schwellenwerten abschneiden.

![Ziel für das Quartal wird auf der Metrikkarte angezeigt](/tableau/current/de-de/online/de-de/Img/pulse_home_card_goal.png)

#### Navigieren zur verbundenen Datenquelle für eine Metrik

Metriken und Metrikdefinitionen sind jetzt mit der Datenquelle verknüpft, mit der sie verbunden sind, sodass Sie diese Datenquelle in Tableau Cloud einfach öffnen können.

- Gehen Sie in einer Metrikdefinition zum Hauptdefinitionsschritt und wählen Sie dann den Namen der Datenquelle aus.
    
    ![Link zu einer Datenquelle in einer Metrikdefinition](/tableau/current/de-de/online/de-de/Img/pulse_definition_data_source_link.png)
- Wählen Sie bei einer Metrik das Infosymbol aus, um die Metadaten der Metrik anzuzeigen, und wählen Sie dann den Namen der Datenquelle aus.
    
    ![Link zu einer Datenquelle zur Metrik](/tableau/current/de-de/online/de-de/Img/pulse_metric_data_source_link.png)

### Hinzugefügt am 6. November 2025

#### Anzeige einer beschreibenden Legende in Diagrammen

Das Übersichtsdiagramm für eine Metrik zeigt nun eine Legende an, die die einzelnen Elemente in dem Diagramm beschriftet.Anhand der Legende können Sie nachvollziehen, welche Daten im Diagramm vollständig, welche noch in Bearbeitung und welche eine Prognose sind, sowie Ziele oder Schwellenwerte.

![Diagrammlegende mit abgeschlossenen und in Bearbeitung befindlichen Werten und Prognose](/tableau/current/de-de/online/de-de/Img/pulse_legend.png)

#### Filtern von Daten mit Benutzerfunktionen in erweiterten Definitionen

Wenn Sie eine Metrikdefinition mit dem erweiterten Editor erstellen, können Sie jetzt Benutzerfunktionen hinzufügen, die die Daten für bestimmte Benutzer oder Gruppen filtern.Diese Funktionen sind eine nützliche Alternative, wenn die Datenquelle, mit der die Metrikdefinition verbunden ist, nicht über Sicherheit auf Zeilenebene verfügt.Weitere Informationen über das Erstellen von Benutzerfunktionen finden Sie unter [Benutzerfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm).

### Hinzugefügt am 23. Oktober 2025

#### Steuern, über welche Kanäle Benutzer Zusammenfassungen erhalten können

Als Tableau Cloud-Administrator können Sie jetzt die Möglichkeit für Benutzer deaktivieren, Tableau Pulse-Zusammenfassungen und -Benachrichtigungen per E-Mail und Slack zu erhalten.Wird ein Kanal deaktiviert, werden Benutzer mittels einer Meldung in ihren Tableau Pulse-Einstellungen dahingehend informiert.Weitere Informationen finden Sie unter [Konfigurieren von Zusammenfassungen](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#digest-time).

![Site-Einstellung für Zusammenfassungs-Kanäle](/tableau/current/de-de/online/de-de/Img/pulse_channel_setting.png)

#### Festlegen des Tages, an dem Zusammenfassungen generiert werden

Als Tableau Cloud-Administrator können Sie jetzt den Wochentag und den Tag des Monats festlegen, an dem wöchentliche und monatliche Zusammenfassungen generiert werden.Tableau Pulse beginnt an diesen Tagen zur vorgesehenen Startzeit mit der Generierung von Zusammenfassungen.Weitere Informationen finden Sie unter [Konfigurieren von Zusammenfassungen](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#digest-time).

![Site-Einstellung für Zusammenfassungs-Zeitplan](/tableau/current/de-de/online/de-de/Img/pulse_schedule_setting.png)

### Hinzugefügt am 3. Oktober 2025

#### Überprüfen der Prognose für eine Metrik

Das Übersichtsdiagramm für eine Metrik zeigt jetzt eine Prognose der erwarteten Leistung der Metrik für den Rest des Zeitraums an.Prognosen sind für Sites mit einer Tableau+-Lizenzedition verfügbar und werden nur für Metriken mit Zeiträumen bis zum heutigen Datum angezeigt.Wenn Tableau Pulse sich einer Prognose nicht sicher ist, wird die Prognose nicht im Übersichtsdiagramm angezeigt, aber Sie können trotzdem die Schaltfläche „Fragen“ verwenden, um die Prognose anzuzeigen.Wenn Sie nicht möchten, dass zu einer Metrik eine Prognose angezeigt wird, deaktivieren Sie den Erkenntnistyp „Prognose“ in der Metrikdefinition.Weitere Informationen zum Erkenntnistyp „Prognose“ erhalten Sie unter [Erkenntnistypen in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm#InsightTypesList).

![Metrikprognose für das Monatsende](/tableau/current/de-de/online/de-de/Img/pulse_forecast.png)

#### Klonen einer vorhandenen Metrikdefinition

Verschaffen Sie sich einen Vorsprung beim Erstellen einer Metrikdefinition, indem Sie eine vorhandene Definition klonen.Wenn Sie eine Definition klonen, wird mit Ausnahme des Governance-Schrittes die gesamte Konfiguration aus der ursprünglichen Definition übernommen.Das Klonen ist besonders nützlich, wenn Sie Definitionen für unterschiedliche Kennzahlen aus derselben Datenquelle einrichten müssen.Damit eine geklonte Definition gespeichert werden kann, müssen Sie mindestens eine der Kennzahlen, Aggregationen, Zeitdimensionen oder anpassbaren Metrikfilter ändern, sodass die geklonte Definition nicht mehr mit der ursprünglichen Definition identisch ist.Weitere Informationen finden Sie unter [Klonen einer Metrikdefinition](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#clone).

![Schaltfläche „Definition klonen“](/tableau/current/de-de/online/de-de/Img/pulse_clone_definition.png)

#### Stellen Sie Fragen zu rollierenden Zeiträumen mithilfe des erweiterten Q&A-Features

Sie können nun Fragen dazu stellen, was in den letzten 7, 14, 30, 60 oder 90 Tagen mit Ihren Daten geschehen ist.Das erweiterte Q&A-Feature wird eine Antwort bereitstellen, die genau diesen Zeitraum analysiert, wobei derselbe rollierende Datumsfensterfilter verwendet wird, den Sie auf Metriken anwenden können.Um auf das erweiterte Q&A-Feature zuzugreifen, klicken Sie auf die Schaltfläche „Fragen“ in einer Metrik, und wählen Sie dann eine erweiterte Q&A-Frage aus.Oder wählen Sie auf der Pulse-Startseite eine der erweiterten Q&A-Fragen für eine Gruppe von Metriken aus.Für das erweiterte Q&A-Feature ist eine Tableau+ Lizenzedition erforderlich.

![Ergebnisse des erweiterten Q&A-Features für den Zeitraum der letzten 14 Tage](/tableau/current/de-de/online/de-de/Img/pulse_discover_last_14_days.png)

### Hinzugefügt am 11. September 2025

#### Festlegen eines Datumsversatzes, der sich dynamisch an Ihre Daten anpasst

Bei Metriken, die einen Zeitraum bis heute abdecken, wird für eine Metrik der Wert für das heutige Datum angezeigt.Wenn die Datenquelle für die Metrik keine Daten für den heutigen Tag enthält, ist der Metrikwert NULL.Legen Sie einen dynamischen Datumsversatz für die Metrikdefinition fest, sodass die Metrik anstelle von NULL den Wert für ein Datum in der Vergangenheit anzeigt.Bei einem dynamischen Versatz passt Tableau Pulse die Zeitreihe für eine Metrik so an, dass sie mit dem neuesten Datum endet, zu dem Daten vorliegen.Weitere Informationen finden Sie unter [Festlegen eines Datumsversatzes](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#date-offset).

![Einstellung für dynamische Versatzzeit](/tableau/current/de-de/online/de-de/Img/pulse_dynamic_offset.png)

#### Leichter zu lesende Kurzberichte zu Erkenntnissen

Das erweiterte Q&A-Feature (Erkunden) verwendet jetzt intelligente Markdown-Formatierungen, um leicht lesbare Kurzberichte zu Erkenntnissen zu generieren.KI-generierte Kurzberichte zu Erkenntnissen werden automatisch mit Überschriften, Aufzählungspunkten und Zusammenfassungen strukturiert, sodass Sie Ihre Erkenntnisse schnell überblicken und verstehen können.

**Hinweis:** Benutzerdefinierte Formatierungssteuerelemente werden für Kurzberichte im Erkunden-Feature derzeit nicht unterstützt.

![Kurzbericht zu Erkenntnissen im Erkunden-Feature](/tableau/current/de-de/online/de-de/Img/pulse_discover_formatted_briefs.png)

### Hinzugefügt am 28. August 2025

#### Anzeige von mehr Faktoren im Aufschlüsselungsdiagramm

Möchten Sie wissen, welche Beiträge verschiedene Dimensionselemente zu einer Metrik leisten?Wählen Sie Mehr anzeigen aus, um weitere Faktoren im Aufschlüsselungsdiagramm aufzulisten.Das Aufschlüsselungsdiagramm zeigt zu Beginn 7 Faktoren an, und jedes Mal, wenn Sie „Mehr anzeigen“ auswählen, werden 7 weitere angezeigt, bis zu 50 Faktoren insgesamt.

![Schaltfläche „Mehr Faktoren anzeigen“ anzeigen](/tableau/current/de-de/online/de-de/Img/pulse_show_more.png)

#### Festlegen des Zeitbereichs einer Metrik auf ein rollierendes Zeitfenster

Ein rollierendes Fenster zeigt die Daten der letzten 7, 14, 30, 60 oder 90 Tage an.Sie können auch ein Fenster auswählen, in dem die Daten für 1 Jahr in Monaten angezeigt werden. Dieses Fenster endet mit dem letzten vollständigen Monat.Der Vergleichszeitraum für diese Metriken folgt demselben rollierenden Fenster.

Um den Zeitraum anzupassen, wählen Sie die Filteroption für eine Metrik aus.Wenn Sie diesen Filter festlegen, erstellen Sie eine neue Metrik, falls es schon eine mit diesen Filtern gibt.Achten Sie darauf, der gefilterten Metrik zu folgen, um sie zu verfolgen.Follower werden von der zuvor angezeigten Metrik nicht übernommen.

![Optionen für rollierendes Zeitfenster](/tableau/current/de-de/online/de-de/Img/pulse_rolling_window.gif)

#### Verwenden von generativer KI, um beim Erkunden einer Metrik Fragen zu stellen (Tableau+)

Für jede Metrik können Sie auf „Fragen“ klicken, um Fragen mithilfe von semantischer Suche zu stellen, oder mit generativer KI weiter ins Detail zu gehen.Verwenden Sie in derselben Benutzeroberfläche „Fragen und Antworten“, um schnell vertrauenswürdige Erkenntnisse zu finden, oder verwenden Sie „Erweitertes Fragen und Antworten“ (Entdecken), um eine eher dialogorientierte, LLM-geführte Untersuchung im selben Kontext durchzuführen.

![Generative KI-Fragen zu einer Metrik](/tableau/current/de-de/online/de-de/Img/pulse_insight_ask_discover.png)

Klicken Sie auf einer beliebigen Metrikdetailseite in Tableau Pulse unter „Top Erkenntnisse erkunden“ auf die Schaltfläche Fragen.Geben Sie in die erste Suchleiste eine Frage ein, um eine semantische Suche nach gefundenen Erkenntnissen durchzuführen.Klicken Sie in den Suchergebnissen auf eine Frage mit dem Sternensymbol, um erweiterte Fragen und Antworten mit LLM-geführter Untersuchung zu verwenden.Stellen Sie auf der Seite „Erkunden“, die geöffnet wird, Folgefragen zu derselben Metrik oder zu zugehörigen Metriken, denen Sie folgen – alles im selben Gesprächsverlauf.

Sie können Fragen zu Metriken stellen, die dieselbe Datenquelle verwenden.Die Antworten des LLM können je nach verfügbaren Daten und Erkenntnisabdeckung variieren.Ist nur in Tableau+ verfügbar.

#### Geo-sensitives LLM-Anforderungsrouting wird jetzt in erweiterten Fragen und Antworten und Erkenntniszusammenfassungen unterstützt

Das erweiterte Q&A-Feature („Fragen und Antworten“) in Tableau Pulse unterstützt jetzt geo-sensitives LLM-Routing über das Einstein GPT-Gateway mit Azure Open AI.(Tableau+ oder Einstein 1 ist erforderlich.)LLM-Anfragen werden basierend auf Ihrer Salesforce-Organisation an die nächstgelegene unterstützte Region weitergeleitet, was Wartezeiten verkürzt und Anforderungen in Bezug darauf, wo genau die Daten gespeichert werden, unterstützt.Discover-Anfragen werden mit Ihrer Salesforce-Organisations-ID gestellt, was Maskierungs- und Weiterleitungskontrollen ermöglicht, wenn die erforderliche Berechtigung verwendet wird.Erkenntniszusammenfassungen in Tableau Pulse, die von Tableau verwaltete Organisations-IDs verwenden, unterstützen auch geo-sensitive LLM-Abfragen.

Über die erforderlichen Berechtigungen hinaus ist keine manuelle Einrichtung oder Regionsauswahl erforderlich.Maskierung kann gesteuert werden, wenn sie an eine kostenpflichtige Berechtigung gebunden ist.

Wenn die nächstgelegene Region nicht verfügbar oder überlastet ist, fällt der Datenverkehr automatisch an den Azure OpenAI-Standort in den USA zurück.Ein Fallback (Rückgriff, Ausweichen) aus einer beliebigen Azure OpenAI-Region wird immer in die Azure OpenAI-Region in den USA weitergeleitet, nie direkt an OpenAI.Weitere Informationen finden Sie unter [Geobewusste LLM-Anforderungsweiterleitung auf der Plattform für generative AI von Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5).

Die Fallback-Einstellung kann nicht deaktiviert werden.Nur Tableau+-Kunden haben Zugriff auf Überwachungsprotokolle, um zu sehen, wann ein Fallback auftritt, und können die Fallbackereignisdaten aus Überwachungsprotokollen abrufen.

### Hinzugefügt am 14. August 2025

#### Sehen Sie mit der Erkenntnis „Korrelierte Metrik“, wie verwandte Metriken ähnlich oder unähnlich sind

„Korrelierte Metriken“ ist ein neuer Erkenntnistyp, der Fragen wie beispielsweise „Wie hängt die Kundenzufriedenheit mit der Wartezeit zusammen?“ beantworten kann.Tableau Pulse kann jetzt zeigen, wie ähnlich oder unähnlich eine Metrik mit einer anderen Metrik, die als Kandidat für eine Berücksichtigung gekennzeichnet wurde, ist.

![Metrikdiagramm, das eine Korrelation anzeigt](/tableau/current/de-de/online/de-de/Img/pulse_insight_correlated_metric.png)

Beim Bearbeiten einer Metrikdefinition können Sie bis zu fünf Kandidaten auswählen, die Tableau Pulse auf Korrelation mit der Metrik hin berücksichtigen soll.Diese Kandidaten sind Metrikdefinitionen, von denen Sie annehmen, dass sie mit der Metrik in Zusammenhang stehen, und von denen zu erwarten ist, dass sie sich auf eine ähnliche oder eine gänzlich andere Weise verhalten.

![Optionen zur Auswahl von Korrelationskandidaten](/tableau/current/de-de/online/de-de/Img/pulse_insight_correlated_metric_candidates.png)

Weitere Informationen über das Einrichten von „Korrelierte Metriken“ finden Sie unter [Konfigurieren von Erkenntnissen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-insights).

#### Bleiben Sie über Tableau Pulse-Erkenntnisse und -Benachrichtigungen in der Tableau App für Microsoft Teams auf dem Laufenden

Weitere Tableau Pulse-Features sind jetzt in der Tableau-App verfügbar.

- Erkenntniszusammenfassung: Verschaffen Sie sich mithilfe der Erkenntniszusammenfassung auf der Tableau Pulse-Startseite einen Überblick über wichtige Änderungen an Ihren Daten.
- Benachrichtigungen: Lassen Sie sich Benachrichtigungen zu ungünstigen Änderungen bei den Metriken anzeigen, denen Sie folgen.
- Metrikerkenntnisse in Ihrer bevorzugten Sprache: Die für einzelne Metriken angezeigten Erkenntnisse spiegeln automatisch die Sprache wider, die für Microsoft Teams festgelegt ist.Beachten Sie, dass die Erkenntniszusammenfassung die Sprache verwendet, die für die Tableau-App festgelegt ist – was nicht mit der Spracheinstellung in Microsoft Teams identisch sein muss.

![Tableau Pulse in der Microsoft Teams-App](/tableau/current/de-de/online/de-de/Img/pulse_teams_app.png)

Informationen über die Tableau-App für Microsoft Teams finden Sie im [Einrichtungshandbuch: Tableau-App für Microsoft Teams](https://github.com/tableau/tableau-app-msft-teams).

### Hinzugefügt am 7. August 2025

#### Zeigen Sie Ziele oder Schwellenwerte im Aufschlüsselungsdiagramm der Metrik an

Auf der Registerkarte „Aufschlüsselung“ für eine Metrik können Sie die Diagrammdetails ändern, um Ziel- oder Schwellenwertdaten anzuzeigen.Diese Option wird nur angezeigt, wenn für die Definition für eine Metrik ein Datenquellenziel oder ein Schwellenwert festgelegt ist.Sie können diese Option deaktivieren, indem Sie die Erkenntnis „Aufschlüsselung nach Ziel und Schwellenwert“ in den Erkenntniseinstellungen für eine Metrikdefinition anpassen.Informationen über das Anpassen von Erkenntnissen finden Sie unter [Konfigurieren von Erkenntnissen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-insights).Informationen zu Metrikdetails finden Sie unter [Erkunden Sie Metriken im Detail, passen Sie den Zeitraum an oder wenden Sie Filter an](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#explore-detail).

![Optionen für Diagrammdetails](/tableau/current/de-de/online/de-de/Img/pulse_chart_detail.png)

#### Erhalten Sie Slack-Benachrichtigungen außerhalb eines Zyklus

Wenn Sie an einem Tag, an dem Tableau Pulse eine Benachrichtigung feststellt, eigentlich keine Slack-Zusammenfassung erhalten sollen, erhalten Sie jetzt eine Slack-Nachricht mit dieser Benachrichtigung.Tableau Pulse überprüft die von Ihnen verfolgten Metriken alle 24 Stunden, um festzustellen, ob diese einen ungünstigen Schwellenwert überschritten haben oder ob es einen neuen ungünstigen Trend für die Daten gibt.An Tagen, an denen Sie eine Slack-Zusammenfassung erhalten, wird die Benachrichtigung oben in der Zusammenfassung und nicht als separate Nachricht angezeigt.Informationen zu Benachrichtigungen finden Sie unter [Erhalten von Tableau Pulse-Benachrichtigungen](https://help.tableau.com/current/online/de-de/pulse_alerts.htm).

![Tableau Pulse-Benachrichtigung in Slack](/tableau/current/de-de/online/de-de/Img/pulse_slack_alert.png)

### Hinzugefügt am 24. Juli 2025

#### Erhalten von Schwellenwertbenachrichtigungen

Wenn eine Metrik, der Sie folgen, in einen ungünstigen Schwellenwertbereich gerät, werden Sie per E-Mail, Slack und Tableau Mobile benachrichtigt, und eine Datenbenachrichtigung wird auf der Tableau Pulse-Site angezeigt.Weitere Informationen finden Sie unter [Erhalten von Tableau Pulse-Benachrichtigungen](https://help.tableau.com/current/online/de-de/pulse_alerts.htm).

![Benachrichtigung zu einem überschrittenem Schwellenwert](/tableau/current/de-de/online/de-de/Img/pulse_threshold_crossed_alert.png)

#### Festlegen eines ungünstigen Schwellenwertbereichs

Definieren Sie, ob eine Metrik über oder unter einem Schwellenwert bleiben soll.Sie können einen ungünstigen Bereich sowohl für Datenquellen-Schwellenwerte als auch für manuelle Schwellenwerte festlegen.Wenn der aggregierte Wert für eine Metrik in den ungünstigen Bereich gerät, generiert Tableau Pulse eine Schwellenwertbenachrichtigung.Weitere Informationen finden Sie unter [Konfigurieren von Datenquellenzielen und -Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-goal) und [Erstellen eines manuelles Ziels bzw. eines manuellen Schwellenwerts](https://help.tableau.com/current/online/de-de/pulse_goals.htm#create-goal).

![Einstellung eines ungünstigen Schwellenwertbereichs](/tableau/current/de-de/online/de-de/Img/pulse_threshold_unfavorable_range.png)

#### Suchen und Sortieren von Metrikdefinitionen

Wählen Sie auf der Registerkarte „Metriken durchsuchen“ das Suchsymbol aus, um die Liste der Metrikdefinitionen zu durchsuchen.Wählen Sie die Spaltenüberschriften „Zertifiziert“, „Metrikdefinition“ oder „Metriken“ aus, um nach diesen Spalten zu sortieren.

![Suchen nach Metrikdefinitionen](/tableau/current/de-de/online/de-de/Img/pulse_search_definitions.png)

### Hinzugefügt am 10. Juli 2025

#### Gewinnen Sie mit der metrikübergreifenden Analyse Einblicke in mehrere Metriken

Die erweiterte Q&A-Funktion (Erkunden) unterstützt jetzt metrikübergreifende Analysen, sodass Sie Metriken nebeneinander vergleichen und aussagekräftige Muster aufdecken können.Sie kann gemeinsam beitragende Faktoren hervorheben, erkennen, wann sich Trends gemeinsam oder in entgegengesetzte Richtungen bewegen, Entitäten markieren, die bei mehreren Metriken Ausreißer sind, und Metriken identifizieren, die gemeinsam über oder unter den erwarteten Bereichen liegen – alles in einer einzigen Antwort in natürlicher Sprache.Weitere Informationen finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm).

### Hinzugefügt am 5. Juni 2025

#### Bleiben Sie auf dem Laufenden mit E-Mail-Benachrichtigungen außerhalb des Zyklus

Tableau Pulse sendet jetzt eine E-Mail, wenn Benachrichtigungen an einem Tag identifiziert werden, für den keine Zusammenfassung geplant ist.Zuvor wurden Benachrichtigungen nur als Teil von Zusammenfassungen gesendet.Wenn die Häufigkeit der Zusammenfassungen auf wöchentlich oder monatlich eingestellt war, erhielten Sie keine E-Mail-Benachrichtigungen zu Warnungen an Tagen ohne Zusammenfassung.Weitere Informationen zu Benachrichtigungen finden Sie unter [Erhalten von Tableau Pulse-Benachrichtigungen](https://help.tableau.com/current/online/de-de/pulse_alerts.htm).

![Benachrichtigungs-E-Mail von Tableau Pulse](/tableau/current/de-de/online/de-de/Img/pulse_alert_email.png)

### Hinzugefügt am 22. Mai 2025

#### Festlegen von Schwellenwerten für Metriken

Messen Sie die Leistung einer Metrik im Vergleich zu einem Schwellenwert, indem Sie eine Datenquelle oder einen manuellen Schwellenwert festlegen.Datenquellenschwellenwerte sind dynamische Werte, die Sie für eine Metrikdefinition festlegen.Bei manuellen Schwellenwerten handelt es sich um einen einzelnen statischen Wert, den Sie für eine einzelne Metrik festlegen können.Alle, die eine Metrik anzeigen können, können auch den Schwellenwert sehen.Weitere Informationen finden Sie unter [Konfigurieren von Datenquellenzielen und -Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-goal) und [Festlegen von manuellen Zielen und Schwellenwerten mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_goals.htm).

![Für eine Metrik festgelegter Schwellenwert](/tableau/current/de-de/online/de-de/Img/pulse_threshold.png)

### Hinzugefügt am 7. Mai 2025

#### Einrichten eines benutzerdefinierten Kalenders

Wenn der standardmäßige gregorianische Kalender nicht für die Daten Ihrer Organisation geeignet ist, richten Sie einen benutzerdefinierten Kalender ein.Sie können nun Kalender flexibel konfigurieren, wie z. B. einen 4-5-4-Einzelhandelskalender.Basierend auf dem benutzerdefinierten Kalender aggregiert Tableau Pulse Metrikdaten für unterschiedliche Zeiträume und Vergleichszeiträume.Weitere Informationen finden Sie unter [Einrichten eines benutzerdefinierten Kalenders](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#custom-calendar).

![Einstellungen für benutzerdefinierte Kalender](/tableau/current/de-de/online/de-de/Img/pulse_custom_calendar.png)

#### Stellen von Fragen basierend auf Dimensionselementen in „Erweiterte F&A (Erkunden)“

Ermöglichen Sie Ihren Benutzern, Daten beliebig zu analysieren und verschiedene Regionen, Segmente oder Zeiträume zu erkunden – alles in natürlicher Sprache in der erweiterten Fragen-und-Antwort-Funktion (Erkunden).„Erkunden“ kann jetzt Fragen bearbeiten, die Metriken basierend auf Dimensionswerten (Region, Produkt, Segment) filtern oder Dimensionselemente vergleichen (Westen versus Osten), um aussagekräftige Muster aufzudecken.

So können Sie beispielsweise mit „Zeige mir den Umsatz für Kalifornien“ oder „Vergleiche APAC mit EMEA“ die Analyse automatisch auf alle passenden Metriken ausweiten.Weitere Informationen finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm#top).

![Die Seite „Erkunden“ mit einer Frage zu Dimensionselementen, um den Analysekontext einzuschränken](/tableau/current/de-de/online/de-de/Img/pulse_discover_dimension_question.png)

#### Stellen Sie Fragen und erhalten Sie Antworten in Ihrer bevorzugten Sprache mit der erweiterten F&A-Funktion (Erkunden)

Die erweiterte F&A-Funktion (Erkunden) unterstützt jetzt mehrsprachige Fragen und Antworten, die den von Tableau Cloud unterstützten Sprachen entsprechen.Vorgeschlagene Fragen, Folgefragen und Erkenntniszusammenfassungen passen sich an die Spracheinstellung der Website an.„Erkunden“ erkennt die Eingabesprache Ihrer Fragen und gibt LLM-Antworten in dieser Sprache zurück – auch wenn sie von der Site oder Datensprache abweicht.Metriknamen und Filter bleiben aus Gründen der Übersichtlichkeit und Konsistenz immer in der ursprünglichen Sprache, in der sie erstellt wurden.Weitere Informationen finden Sie unter [Mehrsprachige Unterstützung für Fragen und Antworten in Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm#Multilin).

![Erweiterte F&A-Seite mit „Erkunden“ mit Erkenntniszusammenfassung und Fragen auf Spanisch](/tableau/current/de-de/online/de-de/Img/pulse_discover_multilingual.png)

### Hinzugefügt am 24. April 2025

#### Zertifizieren von Metrikdefinitionen

Zeigen Sie anderen, dass eine Metrikdefinition vertrauenswürdig und empfehlenswert ist, indem Sie sie zertifizieren.Auf Metriken, die auf zertifizierten Definitionen basieren, wird ein Zertifizierungs-Badge angezeigt.Durch dieses Badge wissen Benutzer, dass eine Metrik zuverlässig ist und sie sich bei Geschäftsentscheidungen darauf stützen können.

Sie können die Zertifizierung einer Metrikdefinition im neuen Governance-Schritt durchführen, der beim Bearbeiten oder Erstellen von Definitionen verfügbar ist.Auch die bisher vorhandenen Berechtigungseinstellungen für Metrikdefinitionen wurden in den Governance-Schritt verschoben.Weitere Informationen finden Sie unter [Konfigurieren der Governance](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-governance).

![Umschalter für zertifizierte Definition](/tableau/current/de-de/online/de-de/Img/pulse_certified_definition.png)

### Hinzugefügt am 10. April 2025

#### Anpassen der Metriken in der Erkenntniszusammenfassung

Wenn Sie einer Metrik folgen, können Sie sich wesentliche Änderungen an dieser Metrik in der Erkenntniszusammenfassung oben auf der Tableau Pulse-Startseite sowie in Ihren Slack- und E-Mail-Zusammenfassungen anzeigen lassen.Sie können diese Zusammenfassungen jetzt weiter anpassen, indem Sie Metriken ausblenden.Wenn Sie eine Metrik ausblenden, werden Erkenntnisse zu dieser Metrik aus Ihrer Zusammenfassung entfernt, die Metrik wird aber weiterhin erfasst.Weitere Informationen finden Sie unter [Anpassen Ihrer Homepage und der Zusammenfassungen](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#Grouping).

### Hinzugefügt am 27. März 2025

#### Einrichten eines benutzerdefinierten Vergleichsdatums für Metriken

Bei Metriken, die nach „Heute“ oder „Gestern“ gefiltert wurden, wird ein Vergleich mit dem vorherigen Tag oder dem gleichen Tag von vor einem Jahr durch einen benutzerdefinierten Vergleich überschrieben.Mit dieser Vergleichsoption können Sie Daten für Ereignisse vergleichen, die nicht jedes Jahr auf dasselbe Datum fallen.Weitere Informationen finden Sie unter [Festlegen eines benutzerdefinierten Tagesvergleichs](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#custom-daily).

![Einstellungen für täglichen Vergleich und Referenzdaten](/tableau/current/de-de/online/de-de/Img/pulse_custom_comparison.png)

#### Auswahl der Anzahl der Dezimalstellen für Metrikwerte

Wenn Ihre Daten mit einer gleichbleibenden Anzahl von Dezimalstellen formatiert werden müssen, können Sie die genaue Zahl zwischen 0 und 5 festlegen.Standardmäßig bestimmt Tableau Pulse automatisch die Anzahl der anzuzeigenden Dezimalstellen, wobei für größere Werte weniger Dezimalstellen angezeigt werden.Weitere Informationen finden Sie unter [Definieren von metrischen Optionen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#options).

![Optionen für Dezimalstellen von 0 bis 5](/tableau/current/de-de/online/de-de/Img/pulse_decimal_places.png)

Hinzugefügt am 13. März 2025

#### Gewinnen Sie mehr Erkenntnisse mit der erweiterten F&A-Funktion (Tableau+)

Die erweiterte F&A-Funktion (Erkunden) erleichtert die Untersuchung von Erkenntnissen in Gruppen geschäftskritischer Metriken und ermöglicht anschließend eine detailliertere Analyse auf der Erkunden-Seite.Wenn Metriken in Tableau Pulse nach Datenquelle, Definition oder Zeitbereich gruppiert werden, verwendet die Funktion „Erkunden“ statistische Algorithmen, um diese gruppierten Metriken zu untersuchen und Erkenntnisse bereitzustellen, die relevant, interessant und untersuchenswert sind.

![Die Seite „Erkunden“ in Tableau Pulse mit einer Erkenntnisübersicht, Metrikquellen und einer neuen Frage, die ein Benutzer eingegeben hat](/tableau/current/de-de/online/de-de/Img/pulse_discover_intro.png)

Die erweiterte F&A-Funktion bietet intuitive Erkenntnisse, relevante Visualisierungen, Quellenangaben und Vorschläge für Folgefragen, die Ihnen bei der weiteren Analyse helfen.Da diese Funktion von KI in Tableau unterstützt wird, können Sie Fragen mit Ihren eigenen Worten stellen und erhalten relevante Antworten zu Ihren Daten in natürlicher Sprache.

Die erweiterte F&A-Funktion (Erkunden) ist als Tableau+ Premiumfunktion in Tableau Pulse sowohl in der Web- als auch der Mobil-Version verfügbar.Die erweiterte F&A-Funktion (Erkunden) muss in den Site-Einstellungen von Tableau Cloud aktiviert sein und erfordert eine Verbindung zu einer Salesforce-Organisation, für die die generative Einstein-KI eingerichtet ist.Weitere Informationen finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm) und [Aktivieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-enhancedQA-discover).

#### Verbesserter semantischer Abgleich für alle Sprachen bei „Fragen und Antworten“

Durch Aktivieren dieser Einstellung wird bei der Verwendung von „Fragen und Antworten“ der semantische Abgleich für alle Sprachen verbessert.Wenn diese Einstellung aktiviert ist, werden Fragen und Erkenntnistexte im Zuge des semantischen Abgleichs an OpenAI gesendet.Alle Aufrufe von OpenAI erfolgen über die [Einstein-Vertrauensebene](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).Weitere Informationen finden Sie unter [Aktivieren von verbessertem semantischem Abgleich für „F&A fragen“ in Tableau](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-better-semantic-match-ask).

#### Erhalten von Benachrichtigungen zu neuen ungünstigen Trends

Wenn Tableau Pulse einen neuen ungünstigen Trend bei den Daten einer von Ihnen verfolgten Metrik erkennt, erhalten Sie per E-Mail und in Slack-Zusammenfassungen eine Benachrichtigung über diesen Trend.Wenn Sie Tableau Mobile verwenden, erhalten Sie auch eine Benachrichtigung auf Ihrem Mobilgerät.Weitere Informationen finden Sie unter [Erhalten von Tableau Pulse-Benachrichtigungen](https://help.tableau.com/current/online/de-de/pulse_alerts.htm).

![Pulse-Benachrichtigung in Tableau Mobile zu einem neuen ungünstigen Trend](/tableau/current/de-de/online/de-de/Img/pulse_mobile_alert.png)

#### Festlegen, wer Metrikdefinitionen in einer Datenquelle erstellen kann

Datenquellen verfügen jetzt über die neue Berechtigungsfunktion „Create Metric Definitions“ (Metrikdefinitionen erstellen).Mit dieser Funktion können Sie jetzt separat steuern, wer Metrikdefinitionen in einer Datenquelle erstellen kann und wer sich Metriken anzeigen lassen kann, die diese Datenquelle verwenden.Weitere Informationen finden Sie unter [Berechtigungen zum Erstellen von Metrikdefinitionen](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#permissions-create-definition).

![Datenquellenberechtigung zum Erstellen von Metrikdefinitionen](/tableau/current/de-de/online/de-de/Img/pulse_data_source_permission.png)

#### Anpassen, wann Tableau Pulse mit der Generierung von Zusammenfassungen beginnt

Tableau Site-Administratoren können den Zeitpunkt festlegen, an dem Tableau Pulse mit der Generierung von E-Mail- und Slack-Zusammenfassungen beginnt.Auf diese Weise enthalten die Zusammenfassungen die zu diesem Zeitpunkt aktuellen Daten.Weitere Informationen finden Sie unter [Konfigurieren von Zusammenfassungen](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#digest-time).

![Site-Einstellung für die Startzeit einer Zusammenfassung](/tableau/current/de-de/online/de-de/Img/pulse_digest_site_setting.png)

#### Festlegen des Aggregationstyps für Datenquellenziele

Sie können jetzt festlegen, wie Tableau Pulse die Daten für ein Datenquellenziel aggregiert.Kennzahlen können als Summe, Durchschnitt, Median, Maximum oder Minimum aggregiert werden, und Dimensionen können als Anzahl oder eindeutige Anzahl aggregiert werden, um eine Kennzahl zu erzeugen.Bisher wurden alle Datenquellenziele als Summe aggregiert.Zusätzlich können Sie jetzt auch Datenquellenziele für Metrikdefinitionen festlegen, die eine beliebige Aggregation verwenden.Bisher konnten Sie Datenquellenziele nur für Metrikdefinitionen erstellen, bei denen die Kennzahl als Summe oder Anzahl aggregiert wurde.Weitere Informationen finden Sie unter [Konfigurieren von Datenquellenzielen und -Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-goal).

![Auswahloption der Aggregation der Datenquellenziele](/tableau/current/de-de/online/de-de/Img/pulse_ds_goal_aggregation.png)

#### Erstellen eines erweiterten Datenquellenziels

Mit dem erweiterten Editor können Sie Datenquellenziele in der vertrauten Tableau-Visualisierungsumgebung erstellen.Sie können mit dem erweiterten Editor Ziele basierend auf berechneten Feldern erstellen.Weitere Informationen finden Sie unter [Konfigurieren von Datenquellenzielen und -Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-goal).

![Erweiterte Option für Datenquellenziele](/tableau/current/de-de/online/de-de/Img/pulse_ds_goal_advanced.png)

Hinzugefügt im Januar 2025

#### Datenquellenziele von Tableau Pulse

Beim Erstellen oder Bearbeiten von Metrikdefinitionen können Sie ein Ziel festlegen, das zur Spezifikation der Zielwerte ein Feld der Datenquelle verwendet.Dieses Ziel wird in den Metriken anhand der Definition angezeigt und wird basierend auf dem Zeitbereich einer Metrik summiert.Weitere Informationen finden Sie unter [Konfigurieren von Datenquellenzielen und -Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-goal) und [Datenquellenanforderungen für Metrikdefinitionen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-requirement-goals).

#### Tableau Pulse ist in 14 Sprachen verfügbar

Tableau Pulse übernimmt jetzt die vom Benutzer in Tableau Cloud eingestellte Sprache und das Gebietsschema sowie die für das Gerät in Tableau Mobile eingestellte Sprache.Tableau unterstützt Englisch (USA), Englisch (Großbritannien), Französisch (Frankreich), Französisch (Kanada), Deutsch, Italienisch, Spanisch, brasilianisches Portugiesisch, Schwedisch, Japanisch, Koreanisch, traditionelles Chinesisch, vereinfachtes Chinesisch und Thailändisch.Weitere Informationen finden Sie unter [Technische Spezifikationen für Tableau Cloud](https://www.tableau.com/de-de/products/techspecs).

#### Tableau Pulse-Links zu zugehörigen Inhalten

Beim Erstellen oder Bearbeiten einer Metrikdefinition können Sie Links zu zugehörigen Inhalten hinzufügen.Diese Links werden auf der Seite zum Erkunden der Erkenntnisse einer Metrik angezeigt.Sie können beispielsweise Links zu zugehörigen Dashboards, Slack-Kanälen oder Workflows hinzufügen, um anderen die Weiterverfolgung der Daten zu erleichtern.Weitere Informationen dazu finden Sie unter [Konfigurieren der Kerndefinition](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#create).

#### Neuer Rahmenstil für Dashboard-Objekte in Tableau Pulse

Wenn Sie eine Metrik in ein Dashboard einbetten, können Sie die Stiloption „Tableau Pulse“ auswählen, sodass das Dashboard-Objekt den Metrikkarten mit abgerundeten Ecken in Tableau Pulse ähnelt.Ohne diese Stiloption ähneln die Metriken auf einem Dashboard anderen rahmenlosen Dashboard-Objekten.Weitere Informationen dazu finden Sie unter [Hinzufügen von Metriken zu Dashboards und Erstellen von Metriken aus Dashboards](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#dashboard-object).

Hinzugefügt im Dezember 2024

#### Deaktivieren der Erkenntnis „Unerwartete Werte“ in Tableau Pulse

In den Metrikdefinitionseinstellungen (Registerkarte „Erkenntnisse“) können Sie die Erkenntnis „Unerwartete Werte“ deaktivieren, um die Textbeschreibung und den erwarteten Bereich (blau schattiertes Band im Diagramm) auszublenden.Weitere Informationen erhalten Sie unter [Erkenntnistypen in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm#InsightTypesList).

Hinzugefügt im November 2024

#### Einstellung der personalisierten Rangordnung der Erkenntnisse in Tableau Pulse

Administratoren können die personalisierte Erkenntnisrangordnung von Tableau Pulse in den Site-Einstellungen unabhängig von der Einstellung zur Bereitstellung von Tableau Pulse aktivieren oder deaktivieren.Weitere Informationen finden Sie unter [Deaktivieren der personalisierten Rangordnung der Erkenntnisse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#PersonalizedInsightRankingSet).

Hinzugefügt im September 2024

#### Währungseinstellungen für Tableau Pulse

Wenn Sie in Ihrer Definition die Verwendung des Währungszahlenformats aktivieren, können Sie jetzt festlegen, welche Landeswährung verwendet werden soll. Tableau Pulse zeigt dann dieses Währungssymbol und Zahlenformat an.

### Hinzugefügt im August 2024

#### Dashboard-Objekt in Tableau Pulse

Sie können jetzt Ihren Dashboards ein Pulse-Metrikobjekt hinzufügen.Wenn Sie dieses Objekt hinzufügen, stehen Metriken zur Auswahl, die mit denselben veröffentlichten Datenquellen verbunden sind, die von der Arbeitsmappe verwendet werden.Weitere Informationen dazu finden Sie unter [Hinzufügen von Metriken zu Dashboards und Erstellen von Metriken aus Dashboards](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#dashboard-object).

#### Gruppieren und Sortieren mit Tableau Pulse

Passen Sie Ihre Tableau Pulse-Homepage und die Zusammenfassungen durch das Gruppieren und Sortieren von Metriken an.Jetzt können Sie Metriken nach dem letzten Zeitpunkt sortieren, zu dem Sie die Metrik verfolgt haben, oder Metriken gruppieren, die dieselbe Metrikdefinition oder Datenquelle haben.Weitere Informationen finden Sie unter [Anpassen Ihrer Homepage und der Zusammenfassungen](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#Grouping).

#### Ziele in Tableau Pulse

Erstellen Sie in Tableau Pulse ein Ziel, um den entsprechenden Fortschritt einer Metrik zu verfolgen.Nachdem ein Ziel erstellt wurde, sehen Sie den entsprechenden Fortschritt in den Tableau Pulse-Zusammenfassungen und auf Ihrer Tableau Pulse-Homepage.Weitere Informationen finden Sie unter [Festlegen von manuellen Zielen und Schwellenwerten mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_goals.htm).

#### Tableau Pulse hat jetzt eine verbesserte Frage-Funktion zum Erkunden von Erkenntnissen

Stellen Sie weitere Fragen zu einer Metrik, um Vorschläge für Erkenntnisse zu erhalten, die auf derselben Metrikdefinition basieren.Sie können jetzt Fragen eingeben, bei denen die Zeitgranularität angepasst wird und Dimensionsfilter auf die aktuelle Metrikansicht angewendet werden.Beispiele: „Umsatz in Kalifornien letzte Woche“, „Technologie im Detail“ oder „Die Werte gestern?“Weitere Informationen finden Sie unter [Wie Tableau Pulse in seiner F&A-Funktion NLP einsetzt, um für mehr Produktivität für alle zu sorgen](https://www.tableau.com/de-de/blog/how-tableau-pulse-approaches-nlp-with-qa).

#### Tableau Pulse for Salesforce-App

Die Pulse for Salesforce-App verbindet Ihre Salesforce-Organisation mit Tableau, erstellt Metriken basierend auf Ihren Salesforce-Daten und stellt diese Metriken in Salesforce dar.Weitere Informationen finden Sie unter [Einrichten der Pulse for Salesforce-App](https://help.tableau.com/current/online/de-de/pulse_salesforce.htm).

Hinzugefügt im Juli 2024

#### Minimale Zeitgranularität in Tableau Pulse

Sie können jetzt für eine Metrikdefinition eine minimale Zeitgranularität festlegen, mit der die Zeitbereiche eingegrenzt werden, die Benutzer beim Filtern zum Erstellen von Metriken auswählen können.Dadurch wird verhindert, dass Benutzer Zeitbereiche auswählen, die ein leeres Diagramm erzeugen würden, weil für diese Granularität keine Daten vorhanden sind.Weitere Informationen finden Sie unter [Definieren des Metrikwerts](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#Define).

#### Tableau Pulse-Wochenstart basierend auf der Datenquelle

Wenn die Datenquelle, mit der eine Metrik verbunden ist, einen anderen Wochenbeginn als den standardmäßigen Tag (Sonntag) hat, spiegelt die Metrik diesen Starttag wider.Dieser Tag wird als erster Tag der Woche für Metrikdiagramme und Erkenntnisse angezeigt, die wöchentliche Werte liefern.

#### Einschränken der Bearbeitung von Metrikdefinitionen in Tableau Pulse

Sie können einschränken, wer eine Metrikdefinition bearbeiten oder löschen kann, sodass nur bestimmte Benutzer und Gruppen Zugriff haben.Weitere Informationen finden Sie unter [Einschränken der Bearbeitungsmöglichkeit von Definitionen und manuellen Zielen und Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#edit-permissions).

#### Erkenntnistyp „Ausreißer“ in Tableau Pulse

Mit dem neuen Erkenntnistyp „Ausreißer“ können Sie jetzt schnell Ausreißer in Ihren Daten erkennen, die sich auf die Metrikwerte auswirken.Dieser Erkenntnistyp zeigt extrem hohe oder niedrige Werte für eine Metrik im Kontext von Zeilenwerten der Metrik über einen bestimmten Zeitraum hinweg.Weitere Informationen erhalten Sie unter [Erkenntnistypen in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm#InsightTypesList).

#### Einstellung für Ausreißer-Erkenntnisse in Tableau Pulse

Aktivieren oder deaktivieren Sie den Erkenntnistyp „Ausreißer“, um festzulegen, ob Tableau Pulse in Ihren Daten nach extrem hohen oder niedrigen Werten suchen soll.Weitere Informationen finden Sie unter [Konfigurieren von Erkenntnissen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-insights).

Hinzugefügt im Juni 2024

#### Tableau Pulse-Datumsversatz

Sie können jetzt einen Datumsversatz zu Ihrer Metrikdefinition hinzufügen, um den Endpunkt der Zeitreihe von „Heute“ auf eine bestimmte Anzahl von Tagen in der Vergangenheit zu ändern.Weitere Informationen finden Sie unter [Definieren des Metrikwerts](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#Define).

#### Verbesserungen der anpassbaren Metrikfilter in Tableau Pulse

Die Metrikfilteroptionen, die Sie auswählen können, zeigen jetzt nur relevante Werte an, wenn Definitionsfilter auf eine metrische Definition angewendet wurden.Das heißt, wenn für eine Metrikdefinition ein Definitionsfilter festgelegt wurde, um die Daten beispielsweise auf eine bestimmte Region zu beschränken, werden nur Städte in dieser Region als Optionen für anpassbare Metrikfilter angezeigt.

#### Personalisierte Rangordnung der Erkenntnisse in Tableau Pulse

Verbessern Sie die Nutzung Ihrer Erkenntnisse, indem Sie Tableau Pulse wissen lassen, welche Erkenntnisse Sie am wertvollsten finden.Ihr Feedback zu den Erkenntnissen (Daumen hoch oder Daumen runter) beeinflusst, welche Erkenntnisse Sie zuerst sehen.

#### Tableau Pulse-Diagramme in Slack

Wenn Sie Ihre Tableau Pulse-Zusammenfassung in Slack überprüfen, sehen Sie jetzt ein Sparkline-Diagramm, das die Daten des jeweiligen Zeitraums anzeigt.

Hinzugefügt im März 2024

#### Verbesserte Tableau Pulse-Metrikempfehlungen für Dashboards

Wenn Sie empfohlene Metriken für Dashboards untersuchen, zeigt Tableau jetzt relevantere und informativere Empfehlungen an.Außerdem werden jetzt berechnete Felder aus der Datenquelle in den Empfehlungen angezeigt.

#### Voraggregierte Tableau Pulse-Felder in Metrikdefinitionen

Beim Erstellen einer Definition können Sie jetzt ein Feld auswählen, das in der Datenquelle voraggregiert ist, und es als Messgröße verwenden.

#### Tableau Pulse zeigt angewandte Filter für Metriken an

Wenn Sie die Seite zum Erkunden der Erkenntnisse für eine Metrik besuchen, werden die spezifischen Filter, die auf diese Metrik angewendet werden, jetzt über dem Diagramm aufgeführt.

#### Verbesserte Navigationsoptionen in Tableau Pulse

Das Sternensymbol von Tableau Pulse (obere linke Ecke der Seite zum Erkunden der Erkenntnisse) enthält jetzt Dropdown-Optionen für die Navigation zur Tableau Cloud-Startseite und zu den verfolgten Metriken.

#### Ad-hoc Fragen für Erkenntnisse in Tableau Pulse

Klicken Sie in der geführten Erkundung auf die Schaltfläche „Fragen“ und geben Sie Ihre eigenen Fragen zu den Erkenntnissen ein, die für eine Metrik dargestellt werden.Sie erhalten semantisch passende Vorschläge für weitere Erkenntnisse.Weitere Informationen finden Sie unter [Wie Tableau Pulse in seiner F&A-Funktion NLP einsetzt, um für mehr Produktivität für alle zu sorgen](https://www.tableau.com/de-de/blog/how-tableau-pulse-approaches-nlp-with-qa).

Hinzugefügt im Februar 2024

#### In Tableau Pulse verfolgte Metriken

Sie können Filterwerte anpassen und unterschiedliche Metriken basierend auf derselben Definition verfolgen.Wenn Sie einer Metrik folgen, bleiben der Zeitraum und die Filterauswahl auf Ihrer Tableau Pulse-Startseite und in den Zusammenfassungen erhalten.Weitere Informationen finden Sie unter [Metriken verfolgen](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#follow).

#### Unterstützung bei Erkenntnissen in Tableau Pulse

Tableau Pulse bietet einen Weg zum Erkunden Ihrer Daten, indem für jede Erkenntnis, die es für eine Metrik erkennt, Fragen angezeigt werden.Während Sie durch die vorgeschlagenen Fragen zu Ihren Daten klicken, werden die Antworten in leicht lesbaren Diagrammen mit Erkenntnissen zu den zugrunde liegenden Daten angezeigt.Weitere Informationen finden Sie unter [Erkunden Sie Metriken im Detail, passen Sie den Zeitraum an oder wenden Sie Filter an](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#explore-detail).

#### Erkenntnisplattform von Tableau Pulse

Die Erkenntnis-Plattform in Tableau Pulse erkennt automatisch Treiber, Trends, Mitwirkende und Ausreißer für Metriken.Sie markiert und beschreibt wichtige Erkenntnisse proaktiv mithilfe natürlicher Sprache und visueller Erklärungen.Weitere Informationen erhalten Sie unter [Die Erkenntnisse-Plattform und Erkenntnistypen in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm).

#### Erkenntniszusammenfassungen in Tableau Pulse

Tableau Pulse untersucht die von Ihnen verfolgten Metriken und nutzt KI in Tableau, um die wichtigsten Erkenntnisse zusammenzufassen.Erkenntniszusammenfassungen verwenden ein großes Sprachmodell (Large Language Model, LLM), um einen personalisierten Überblick in einfacher Sprache zu bieten.KI in Tableau basiert auf der Einstein-Vertrauensebene – das ermöglicht vertrauenswürdige, ethische und transparente KI-gestützte Erfahrungen, ohne dabei die Datensicherheit und den Datenschutz zu beeinträchtigen.Weitere Informationen finden Sie unter [Zusammenfassungen von Erkenntnissen heben interessante Kennzahlen hervor](https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm#insight-summaries).

#### Metrikebene von Tableau Pulse

Die Metrikebene bietet eine einzige Quelle der Wahrheit für Ihre Daten.Erstellen Sie Metrikdefinitionen, um die Kernmetadaten festzulegen, auf denen die Metriken basieren, und passen Sie dann Filter und Zeitoptionen an, um Metriken für verschiedene Gruppen von Followern zu erstellen.Weitere Informationen finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm).

#### Empfohlene Metriken für Dashboards in Tableau Pulse

Lassen Sie sich bei der Erstellung von Metriken helfen, indem Sie die empfohlenen Metriken verwenden, die für Tableau-Dashboards angezeigt werden.Weitere Informationen dazu finden Sie unter [Hinzufügen von Metriken zu Dashboards und Erstellen von Metriken aus Dashboards](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#recommended-metrics).

#### Bereitstellungseinstellungen für Tableau Pulse

Wählen Sie, ob Sie Tableau Pulse für eine bestimmte Benutzergruppe oder für alle Benutzer auf Ihrer Tableau-Site bereitstellen möchten.Weitere Informationen finden Sie unter [Bereitstellen von Tableau Pulse für Ihre Site](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#site-setting).

#### Einstellung für Erkenntniszusammenfassungen in Tableau Pulse

Zusammenfassungen von Erkenntnissen können unabhängig von der Site-Einstellung, die für die Bereitstellung von Tableau Pulse verwendet wird, aktiviert oder deaktiviert werden.Weitere Informationen finden Sie unter [KI in Tableau für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-ai).

#### Unterstützung von Finanzkalendern in Tableau Pulse

Tableau Pulse unterstützt jetzt Geschäftskalender, für die eine Datenquelle oder bestimmte Felder in einer Datenquelle eingestellt wurden.Weitere Informationen finden Sie unter [So funktionieren Finanzkalender mit Kennzahlen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#fiscal).

#### „Erkenntnisse für Admins“ in Tableau Pulse

Tableau Pulse-Metadaten wurden zu den Datenquellen Site Content, Users und Subscriptions für „Erkenntnisse für Admins“ hinzugefügt.Administratoren können diese Datenquellen verwenden, um mehr über die Definitionen und Metriken auf einer Site zu erfahren.Weitere Informationen finden Sie unter [Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm).

#### Primärer Zeitvergleich in Tableau Pulse

Sie können jetzt im Zuge einer Metrikdefinition einen primären Zeitvergleich festlegen. Alle Metriken, die auf der Definition beruhen, verwenden daraufhin diesen Vergleich in Zusammenfassungen und Erkenntnissen.Weitere Informationen finden Sie unter [Definieren des Metrikwerts](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#Define).