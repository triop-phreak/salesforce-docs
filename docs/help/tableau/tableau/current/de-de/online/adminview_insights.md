---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03281f4b2386f120b5045f3c09a816156bf3a19ee76db2a2b1d66f868615945b
title: Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/adminview_insights.md
canonical_url: https://help.tableau.com/current/online/de-de/adminview_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ed8f349ad899f9a8070184f69dc343e195d37ff929c37883d7e62e58cf110e3
description: Use Admin Insights curated data sources and workbook to build custom views about your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten

Sie können mit „Erkenntnisse für Admins“ mehr Einblick in Ihre Tableau Cloud\-Bereitstellung erhalten.

„Erkenntnisse für Admins“ ist ein ausschließlich in Tableau Cloud verfügbares Projekt, das bereits mit sorgfältig kuratierten Datenquellen und einer vorgefertigten Arbeitsmappe der Daten Ihrer Site gefüllt ist. Mithilfe der Ressourcen, die Ihnen über das „Erkenntnisse für Admins“-Projekt zur Verfügung stehen, können Sie benutzerdefinierte Ansichten erstellen, um häufige Fragen zu beantworten, die Sie möglicherweise zu Ihrer Site haben:

Beispiel:

- Wie hoch ist die Tableau Cloud\-Adoptionsquote in meinem Unternehmen?
- Was sind allgemeine Trends bei der Bereitstellung der Site?
- Welche Inhalte sind beliebt?
- Was machen meine Benutzer?
- Wie sollen Lizenzen zugewiesen werden?

## Verbinden mit „Erkenntnisse für Admins“-Daten

Wenn Sie ein Site-Administrator sind oder jemand, dem der Zugriff auf das „Erkenntnisse für Admins“-Projekt gewährt wurde, können Sie direkt von Tableau Cloud über Web Authoring oder über Tableau Desktop auf die Datenquellen von „Erkenntnisse für Admins“ zugreifen.

**Von Tableau Cloud**

1. Melden Sie sich bei Tableau Cloud an und navigieren Sie zum Projekt Erkenntnisse für Admins.
2. Wählen Sie Erstellen > Arbeitsmappe und anschließend eine der Datenquellen aus, um zu beginnen.

**Von Tableau Desktop**

1. Öffnen Sie Tableau Desktop und wählen Sie unter Verbinden die Option Tableau Server aus.
    
    **Anmerkung:** Wenn Sie sich noch nicht bei Tableau Cloud angemeldet haben, klicken Sie im Dialogfeld "Tableau Server-Anmeldung" auf den Hyperlink Tableau Cloud. Geben Sie Ihre Tableau Cloud Zugangsdaten ein und klicken Sie dann auf Anmelden.
2. Geben Sie im Suchfeld den Namen der gesuchten Datenquelle ein.
3. Wählen Sie eine Datenquelle aus und klicken Sie auf Verbinden, um mit der Analyse zu beginnen.

## Einstieg in das Erstellen benutzerdefinierter Ansichten

Wenn Sie über Ihren Ansatz für die Analyse Ihrer Site- und Nutzermetriken nachdenken, betrachten Sie einige der folgenden Fragen, die Organisationen häufig zu Ihren Sites stellen:

- Was sind die beliebtesten Ansichten oder Datenquellen?
- Wer sind die aktivsten Benutzer (d. h. wer sind die Poweruser)?
- Was sind die häufigsten auf der Site ausgeführten Aufgaben?
- Wie viele Lizenzen werden verwendet?
- Wer hat sich seit mehr als 90 Tagen nicht auf der Site angemeldet?

### Erkunden Sie die vorkonfigurierte Arbeitsmappe

Um Ihnen bei der Beantwortung der zuvor genannten Fragen (und mehr) zu helfen, gehen Sie zur vorgefertigten Arbeitsmappe („Erkenntnisse für Admins“-Starter), um die verschiedenen Informationen einzusehen. Die Arbeitsmappe dient als Vorlage für die Erstellung detaillierterer Dashboards und Arbeitsmappen für spezifische Fragen im Zusammenhang mit Ihrer Website oder Organisation.

Seit Oktober 2024 sind lokalisierte Versionen der Arbeitsmappe „Erkenntnisse für Admins“-Starter als Beschleuniger auf [Tableau Exchange](https://exchange.tableau.com/search?q=admin+insights+starter) verfügbar.

![Ein Dashboard mit Daten zu Benutzern, Anmeldeaktivitäten, Datenverkehr und der Übernahme von Administratorvorlagen.](/tableau/current/de-de/online/de-de/Img/insights_workbook.png)

**Fokus:** Site-Aktivität  
**Datenquelle:** TS Users

Verwenden Sie dieses Dashboard, um die allgemeine Site-Aktivität nach Benutzerrollen zu analysieren.

Dieses Dashboard zeigt Ihnen einige Möglichkeiten, wie Sie die Protokoll- und Aktivitätsmetriken Ihrer Website analysieren können. „Erkenntnisse für Admins“ erfasst standardmäßig Daten für bis zu 90 Tage und mit einer [Advanced Management](https://help.tableau.com/current/online/de-de/itm_intro.htm)\-Lizenz bis zu 365 Tage. Die Datumsangaben „Letzte Veröffentlichung“ und „Letzter Zugriff“ können bis zum Datum der Erstellung der Website zurückreichen, mit Ausnahme dieser Felder:

- last\_datasource\_access\_date
- last\_datasource\_publish\_date
- last\_view\_access\_date
- last\_workbook\_publish\_date
- web\_authoring\_last\_access\_date

**Was Sie mit diesem Dashboard sonst noch machen können:**

- Ändern Sie den "Inaktivitätsschwellenwert" (standardmäßig gelb) über das Parametersteuerelement in der oberen rechten Ecke.
- Erstellen Sie URL-Aktionen, die Benutzer basierend auf ihrem Aktivitätstyp per E-Mail kontaktieren können. E-Mail-Benutzer, die sich in den letzten 90 Tagen nicht bei der Site angemeldet haben, nicht auf Inhalte zugegriffen haben oder keine Inhalte veröffentlicht haben.
- Erstellen Sie zusätzliche Ansichten für dieses Dashboard, das die letzten 90 Tage (Standard) der Aktivität (Anmelden, Zugriff oder Veröffentlichung) mit den letzten 30 Tagen, 60 Tagen und allen Tagen vergleicht.

**Fokus:** Gruppenmitgliedschaft und Lizenzierung  
**Datenquelle:** Gruppen, TS-Ereignisse, TS-Benutzer

Im Dashboard wird die Anzahl der Gruppen und gruppierten Benutzer auf der Site dargestellt. Verwenden Sie die Filter oder klicken Sie auf eine Zeile oder Markierung im Arbeitsblatt "Aufschlüsselung nach Gruppen", um eine Gruppe auszuwählen. Nachdem eine einzelne Gruppe ausgewählt wurde, können Sie Mitgliedschafts- und Lizenzdetails anzeigen.

Im Dashboard werden folgende Informationen angezeigt:

- Gruppenmitgliedschaft: Wie viele Gruppen und gruppierte Benutzer es auf der Site gibt
- Lizenzverbrauch: Der Prozentsatz der Gruppen, die bei der Anmeldung Lizenzen verwenden
- Site-Rollen und Lizenztyp: Welche Benutzer sind Mitglieder der Gruppe und welche Site-Rolle ist ihnen zugewiesen?

**Dieses Dashboard in größerem Umfang nutzen:** Wählen Sie einen Benutzer aus dem Mitgliedschaftsarbeitsblatt aus, um allen Gruppenmitgliedern eine E-Mail zu senden.

**Fokus:** Anmeldeaktivität  
**Verbindung mit:** TS Events (primär), TS Users (sekundär)

Verwenden Sie dieses Dashboard, um Trends bei der Anmeldung zu untersuchen.

Mit der Auswahl "Ereignisse oder einzelne Akteure auswählen" auf der linken Seite können Sie die wöchentlichen, täglichen und stündlichen Anmeldeaktivitäten Ihrer Website anzeigen. Da sich hinter diesem Dashboard zwei Datenquellen befinden, können Sie die Anmeldungen aller Benutzer anzeigen und nicht nur der Benutzer, für die kürzliche Anmeldeaktivitäten vorliegen.

**Dieses Dashboard in größerem Umfang nutzen:** Duplizieren Sie das Dashboard und behalten Sie nur die "Aufschlüsselung der Benutzeranmeldung" bei. Setzen Sie dann den Filter für "Letztes Anmeldedatum" auf "Null", um eine Liste der Benutzer anzuzeigen, die sich noch nie bei der Website angemeldet haben. Sie können diese Benutzer auch per E-Mail kontaktieren, je nachdem, welche Art von Aktion sie von den Benutzern erwarten.

**Fokus:** Zugriff auf und Nutzung von Inhalten  
**Verbindung mit:** TS Events

In den Dashboards werden folgende Informationen angezeigt:

- Ansichtszugriffsaktivität: Wann und von wem auf eine Ansicht zugegriffen wurde.
- Datenquellenzugriffsaktivität: Wann 1) eine veröffentlichte Datenquelle über die Webdokumenterstellung oder Tableau Desktop verbunden wurde oder 2) ein Benutzer eine Arbeitsmappe angezeigt oder veröffentlicht hat, die die veröffentlichte Datenquelle verwendet.
- Arbeitsmappenveröffentlichungsaktivität: Wann und von wem eine Arbeitsmappe veröffentlicht wurde.
- Datenquellenveröffentlichungsaktivität: Wann und von wem eine veröffentlichte Datenquelle veröffentlicht wurde.

**Dieses Dashboard in größerem Umfang nutzen:** Wählen Sie mit der Auswahl "Projektname" in der oberen rechten Ecke ein Projekt auf Ihrer Website aus, nach dem gefiltert werden soll. Dieser Filter wirkt sich auf alle Blätter im „Erkenntnisse für Admins“-Starter aus.

**Fokus:** Inhaltsnutzung und Speicherplatz  
**Verbunden mit:** Site-Inhalt, TS-Ereignisse

Im Dashboard werden folgende Informationen angezeigt:

- Speicherplatznutzung nach Aktivität: Speicherplatz, der von veralteten und als aktiv geltenden Inhalten belegt wird, d. h. von Inhalten, auf die im Zeitraum unterhalb des Schwellenwerts für veraltete Abfragen zugegriffen wurde.
- Speicherplatznutzung nach Element: Von einem Inhalt auf der Website belegter Speicherplatz. Die x-Achse zeigt die Anzahl der Tage an, seit dem der Inhalt das letzte Mal betrachtet wurde. Die y-Achse zeigt seine Größe an.
- Von veralteten und ungenutzten Inhalten belegter Speicherplatz: Gesamtmenge des von veralteten und ungenutzten Inhalten belegten Speicherplatzes. Diese Informationen geben an, welcher Inhalt am längsten nicht mehr verwendet wurde oder den meisten Speicherplatz einnimmt.

**Was Sie mit diesem Dashboard sonst noch machen können:**

- Verwenden Sie den Inaktivitätsschwellenwert, um festzulegen, wie lange Inhalte ungenutzt bleiben können, bevor sie als veraltet gelten. Wenn Sie diesen Wert ändern, werden Inhaltselemente herausgefiltert, die den Schwellenwert nicht erreichen.
- Verwenden Sie die Projektnamenauswahl, um Inhalte nach Projekt zu filtern. Dieser Filter wirkt sich auf alle Blätter im „Erkenntnisse für Admins“-Starter aus.
- Um die Website aktuell zu halten, entfernen Sie Inhalte, die nicht mehr verwendet werden. Wenn Sie sich nicht sicher sind, wählen Sie ein Element aus, um dem Inhaltseigentümer eine E-Mail zu senden, bevor Sie es löschen.

**Fokus:** Inhaltseigentum und Speicherplatz  
**Verbunden mit:** Site-Inhalt, TS-Ereignisse

Im Dashboard werden folgende Informationen angezeigt:

- Site-Kapazität: Genutzter Speicherplatz im Verhältnis zur gesamten Site-Kapazität.
- Speicherplatznutzung nach Projekt: Von Projekten der obersten Ebene genutzter Speicherplatz. Wenn Sie ein Projekt auswählen, werden die anderen Arbeitsblätter gefiltert, um Inhaltselemente, Größe und Eigentumsdetails anzuzeigen.
- Speicherplatznutzung nach Element: Von Inhaltselementen wie Arbeitsmappen, Datenquellen, Schemata und virtuellen Verbindungen genutzter Speicherplatz.
- Speicherplatznutzung nach Benutzer: Überprüfen Sie, wie viel Speicherplatz Inhaltseigentümer nutzen, und ermitteln Sie, ob Gruppen oder Benutzer ihren zugewiesenen Speicherplatz überschreiten.

**Was Sie mit diesem Dashboard sonst noch machen können:** 

- Verwenden Sie die Projektnamenauswahl, um Inhalte nach Projekt zu filtern. Dieser Filter wirkt sich auf alle Blätter im „Erkenntnisse für Admins“-Starter aus.
- Wählen Sie ein Element oder einen Benutzer aus, um eine E-Mail zu senden und zu klären, wie der Inhalt verwendet wird.

**Schwerpunkt:** Dashboard-Leistung  
**Verbindung mit:** Ladezeiten von Visualisierungen

Im Dashboard werden folgende Informationen angezeigt:

- Erfolgsmetriken: Sehen Sie die durchschnittliche Dashboard-Ladezeit, die Gesamtzahl der Anfragen und die Gesamtzahl der Inhaltsbesitzer.
- Leistungsbewertungen: Benutzer können Leistungsschwellenwerte festlegen, um zu sehen, wie viel Prozent der Dashboards in die jeweilige Bewertung fallen. Mithilfe von Leistungsbewertungen können Sie schnell Inhalte identifizieren, die verbessert werden müssen.
- Anzahl der Anfragen: Benutzer können nach der Anzahl der Anfragen filtern, um die beliebtesten Inhalte anzuzeigen. Wenn Sie wissen, wie oft Inhalte angezeigt werden, können Sie Leistungsverbesserungen besser priorisieren.
- Inhaltsliste: Sehen Sie die Anzahl und durchschnittliche Ladezeit für Projekte, Arbeitsmappen und Ansichten. Benutzer können Spalten nach Elementnamen oder das gesamte Dashboard nach Arbeitsmappenbesitzer filtern.

**Was Sie mit diesem Dashboard sonst noch machen können:** 

- Nutzen Sie Leistungsbewertungen, um sich einen besseren Überblick über den Gesamtzustand von Dashboards zu verschaffen. Wenn die problematischsten Dashboards angezeigt werden sollen, wählen Sie den unteren Prozentsatz in den einzelnen Leistungsbewertungen aus, um Inhalte zu filtern.
- Identifizieren Sie Leistungsprobleme und -trends im zeitlichen Verlauf. Wenn Sie gemeinsam mit Inhaltseigentümern an Leistungsproblemen arbeiten möchten, zeigen Sie mit dem Mauszeiger auf die Markierungen in der Spalte „Ansichten“, oder wählen Sie sie aus, um deren Benutzernamen anzuzeigen.

### Erkunden Sie die Datenquellen

Sie können eine Verbindung zu „Erkenntnisse für Admins“-Datenquellen von Tableau Cloud und Tableau Desktop herstellen. Durch die direkte Verbindung mit den Datenquellen können Sie die Daten untersuchen und Dashboards oder Arbeitsmappen erstellen, die speziell auf Ihr Unternehmen zugeschnitten sind. Weitere Informationen zum Herstellen einer Verbindung finden Sie unter [Herstellen einer Verbindung zu „Erkenntnisse für Admins“-Daten](#connect) in diesem Thema.

Die folgende Tabelle bietet einen Überblick über die einzelnen Datenquellen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Datenquelle</th><th>Beschreibung</th></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_events.htm">TS Events</a></td><td>„TS Events“ fungiert als eine primäre Datenquelle für Auditzwecke. Sie enthält Daten zu den verschiedenen Ereignissen, die in Ihrer Site auftreten, darunter Anmeldungen, Veröffentlichungen und aufgerufene Ansichten.</td></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_users.htm">TS Users</a></td><td>Die Datenquelle „TS User“ (TS-Benutzer) enthält Daten über Ihre Benutzer, wie beispielsweise die noch verfügbaren Lizenzen, Site-Rollen und Arbeitsmappen, die einem Benutzer gehören. Es umfasst weiterhin Produktaktivierungs- und Nutzungsdaten für <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep, die Webdokumenterstellung und rollenspezifische Site-Funktionen.</td></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_groups.htm">Gruppen</a></td><td>Die Datenquelle „Gruppen“ identifiziert die Gruppenmitgliedschaft von Benutzern auf der Site.</td></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_site_content.htm">Site-Inhalte</a></td><td>Die Datenquelle „Site-Inhalt“ bietet wichtige Governance-Informationen zu den Assets auf Ihrer Site, z.&nbsp;B. Projekten, Arbeitsmappen, Schemata und Ansichten. Sie enthält auch Tableau Pulse-Informationen.</td></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_viz_load_times.htm">Ladezeiten von Visualisierungen</a></td><td>Die Ladezeiten von Visualisierungen enthalten die Ladezeitinformationen für die Ansichten auf Ihrer Site, um den Autoren von Inhalten ein gutes Verständnis der Benutzererfahrung beim Laden der Ansichten zu ermöglichen.</td></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_job_performance.htm">Auftragsleistung</a></td><td>Die Datenquelle „Job Performance“ (Auftragsleistung) enthält Ereignisse und Laufzeitinformationen für Hintergrundaufträge auf der Site (z.&nbsp;B. Extraktaktualisierungen und Schemaausführungen). Dazu gehören auch Aktualisierungsdaten von Tableau Bridge, etwa der Name des Bridge-Clients, die Pooling-Daten oder die Start- und Abschlusszeiten der Aktualisierung.</td></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_permissions.htm">Berechtigungen</a></td><td>Die Datenquelle „Permissions“ (Berechtigungen) enthält die effektiven Berechtigungen für alle Benutzer und Inhalte auf der Site. Site-Administratoren können die Datenquelle verwenden, um Lücken in der Berechtigungssicherheit zu identifizieren und sicherzustellen, dass nur die entsprechenden Benutzer auf Inhaltselemente zugreifen können.</td></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_subscriptions.htm">Abonnements</a></td><td>Die Datenquelle „Subscriptions“ (Abonnements) stellt Details zu Abonnements auf der Site bereit, einschließlich der Namen von Ersteller und Empfänger, Inhaltselement, Auftragsstatus und Zeitpläne. Sie enthält auch Tableau Pulse-Informationen.</td></tr><tr><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights_tokens.htm">Token</a></td><td>Token enthalten Informationen zu aktiven, nicht abgelaufenen Benutzertoken auf der Site, einschließlich persönlicher Zugriffstoken (PATs), Aktualisierungstoken und OAuth-Token. Site-Administratoren können die Nutzung und die Gültigkeit von Token über die Datenquelle überwachen und wichtige Token nach Bedarf rotieren.</td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt