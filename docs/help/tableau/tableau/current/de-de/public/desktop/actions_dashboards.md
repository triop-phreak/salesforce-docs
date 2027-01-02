---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 861db3fb79db9df47a729be286e56d4471d7e9ced62c1e97bce9fd5bbcf0c4bd
title: Aktionen und Dashboards
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bc407ff837c2f34b897f557203afbb740aef0ebed19b2eae6c2077596301d52
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Aktionen und Dashboards

Das liegt daran, dass ein Dashboard mehrere Ansichten enthalten kann, sodass ein einzelner Filter oder eine Hervorhebung weitläufige Auswirkungen haben kann.Dashboards können auch Webseitenobjekte enthalten, die Sie mit interaktiven URL-Aktionen abstimmen können.

## Verwenden einer einzelnen Ansicht zum Filtern von anderen Ansichten in einem Dashboard

Stellen Sie sich vor, Sie verfügen über ein Dashboard, das drei Ansichten zur Rentabilität enthält: eine Karte, ein Balkendiagramm und eine Tabelle mit Kundennamen.Mit einer Filteraktion können Sie festlegen, dass eine Ansicht in Ihrem Dashboard, z. B. die Karte, als Steuerung für die Filterung dient.Wenn Ihre Benutzer eine Region in der Karte auswählen, werden die Daten in den anderen Ansichten gefiltert, sodass nur Daten zu dieser Region angezeigt werden.

1. Wählen Sie im Dashboard die Ansicht, die Sie als Filter verwenden möchten.
2. Wählen Sie im Kontextmenü der Ansicht die Option Als Filter verwenden.Die gleiche Aktion können Sie auch durchführen, indem Sie auf das Symbol "Als Filter verwenden" ![Ein Filtersymbol.](/tableau/current/de-de/public/desktop/de-de/Img/action_dashboards3.png) klicken.

![Eine Karte des Nordostens der USA in Tableau mit farbig codierten Bundesstaaten (blau und orange) und der Option zur Verwendung als Filter.](/tableau/current/de-de/public/desktop/de-de/Img/action_dashboards4.png)

Mit Filteraktionen können Sie zudem die Daten in einem Dashboard filtern, wenn die Daten aus mehreren Datenquellen stammen.Weitere Informationen finden Sie in der Tableau-Knowledge Base unter [Filtern von mehreren Datenquellen mithilfe eines Parameters](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=de-de).

Weitere Informationen über Filteraktionen finden Sie unter [Filteraktionen](https://help.tableau.com/current/public/desktop/de-de/actions_filter.htm).

## Verwenden mehrerer Ansichten zum Filtern anderer Ansichten in einem Dashboard

Sie können entweder eine einzelne Ansicht zum Filtern anderer Ansichten in einem Dashboard verwenden, oder aber mehrere Ansichten.Der Trick ist nicht nur, diese Ansichten als Filter zu verwenden, sondern auch zu verhindern, dass sie selbst gefiltert werden.

1. Erstellen Sie ein offenes Dashboard mit mindestens drei Ansichten.
    
    ![Eine Karte der Vereinigten Staaten zeigt den Gesamtgewinn nach Bundesstaaten, während eine Tabelle die 25 Kunden mit dem höchsten Gewinn auflistet.](/tableau/current/de-de/public/desktop/de-de/Img/actions_dashboard_multifilter1.png)
2. Wählen Sie die erste Ansicht, die Sie als Filter verwenden möchten (z. B. eine Karte), und wählen Sie dann im Kontextmenü der Ansicht die Option Als Filter verwenden.
    
    ![Eine Liste mit Optionen für eine Kartenebene in einem Dashboard, einschließlich der Optionen zur Verwendung als Filter, zur Anzeige der Seitensteuerung und zur Ansicht der Symbolleiste.](/tableau/current/de-de/public/desktop/de-de/Img/actions_dashboard_multifilter2.png)
3. Öffnen Sie das Kontextmenü der gleichen Ansicht erneut, und wählen Sie Aktionen ignorieren.So stellen Sie sicher, dass sich andere Filteraktionen, einschließlich derer, die Sie als Nächstes erstellen, nicht auf diese Ansicht auswirken.
    
    ![Eine Liste mit Optionen für eine Karte in einem Dashboard, einschließlich der Optionen zur Verwendung als Filter, zur Anzeige der Seitensteuerung und zur Ansicht der Symbolleiste, wobei „Aktionen ignorieren“ hervorgehoben ist.](/tableau/current/de-de/public/desktop/de-de/Img/actions_dashboard_multifilter3.png)
4. Wiederholen Sie die Schritte 2 und 3 für alle weiteren Ansichten, die Sie als Filter verwenden möchten.

Nun werden durch die Auswahl von Markierungen in steuernden Ansichten Daten in einer oder mehreren Detailansichten gefiltert, ohne dass sich dieser Vorgang auf andere steuernde Ansichten auswirkt.

![Ein Dashboard mit einer Karte der Vereinigten Staaten wird angezeigt, wobei Illinois hervorgehoben ist. Außerdem gibt es ein Callout-Feld mit nach diesem Staat gefilterten Kundeninformationen.](/tableau/current/de-de/public/desktop/de-de/Img/actions_dashboard_multifilter4.png)

## Navigieren zwischen Ansichten, Dashboards oder Storys

Die Aktion „Gehe zu Blatt“ erlaubt es Benutzern, zu einem zugehörigen Blatt zu wechseln, indem sie eine Markierung oder eine Quickinfo-Menüoption auswählen.

**Hinweis:** Für die unmittelbare Navigation zwischen zwei Dashboards, ohne dass Benutzer mit Daten interagieren müssen, wird die Verwendung des [Navigationsobjekts](https://help.tableau.com/current/public/desktop/de-de/dashboards_create.htm#Add_objects) empfohlen.

1. Wählen Sie in Ihrem Dashboard die Optionen Dashboard > Aktionen.
2. Klicken Sie im Dialogfeld "Aktionen" auf Aktion hinzufügen, und wählen Sie dann Gehe zu Blatt aus.
    
    ![Dialogfeld „Aktionen“ mit der Option „Zum Blatt gehen“.](/tableau/current/de-de/public/desktop/de-de/Img/go-to-sheet-action-1.png)
3. Geben Sie einen Namen für die Aktion an.(Wenn Sie festlegen, dass die Aktion über ein Quickinfo-Menü ausgeführt werden soll, wird der Name, den Sie hier angeben, in der Quickinfo angezeigt.)
    
    ![Dialogfeld „Blattnavigationsoption hinzufügen“.](/tableau/current/de-de/public/desktop/de-de/Img/go-to-sheet-action.png)
4. Wählen Sie ein Quellblatt aus, das die Aktion initiiert.
5. Geben Sie an, wie Benutzer, die Ihr Dashboard anzeigen, die Aktion ausführen.Auswählen oder Menü sind die besten Methoden für eine Navigationsaktion.
    
    Wenn Sie Auswählen gewählt haben, empfiehlt sich vermutlich auch die Aktivierung der Option Nur einfache Markierung. Die Benutzer verlassen dann die Ansicht nicht, wenn mehrere Hervorhebungen ausgewählt sind.
6. Wählen Sie als Zielblatt das Navigationsziel aus, das angezeigt werden soll, wenn Benutzer im Quellblatt auf Markierungen oder QuickInfo-Menüelemente klicken.Klicken Sie dann auf OK.

## Interaktiv eine Webseite innerhalb eines Dashboards anzeigen (Erstellung in Tableau Desktop)

Wenn in einem Dashboard interaktive Informationen aus dem Web angezeigt werden sollen, können Sie eine URL-Aktion mit einem Webseitenobjekt verwenden.Beispiel: Sie haben ein Dashboard, in dem Gewinne nach dem Land angezeigt werden.Zusätzlich zur Anzeige der Gewinndaten möchten Sie in Ihrem Dashboard ggf. noch zusätzliche Informationen zu Ländern von einer Webseite anzeigen.

**Tipp:** Um mehrere Webseitenobjekte in einem Dashboard zu organisieren und zu verwenden, [benennen Sie sie um](https://help.tableau.com/current/public/desktop/de-de/dashboards_organize_floatingandtiled.htm#Rename).

1. Ziehen Sie ein Webseitenobjekt auf Ihr Dashboard, und geben Sie eine URL ein.
    
    ![Menü „Dashboard-Objekte“ mit hervorgehobener Webseite.](/tableau/current/de-de/public/desktop/de-de/Img/actions_dashboard_urlaction4.png)
2. Wählen Sie in Ihrem Dashboard die Optionen Dashboard > Aktionen.
3. Klicken Sie im Dialogfeld "Aktionen" auf Aktion hinzufügen, und wählen Sie dann Gehe zu URL aus.
4. Geben Sie einen Namen für den Link an.Wenn Sie festlegen, dass die Aktion über ein Menü ausgeführt werden soll (wie beispielsweise eine Menüoption in einer Quickinfo), wird der Name angezeigt, den Sie hier angeben.
    
    ![Dashboard „URL-Aktion hinzufügen“ mit Texteingabefeld zum Benennen der Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/actions_dashboard_urlaction1.png)
5. Wählen Sie unter "Quellblätter" die Ansicht oder Datenquelle, die die Aktion anstößt.Wenn Sie beispielsweise festlegen möchten, dass die Aktion durch das Klicken des Benutzers auf einen Link in der QuickInfo der Karte initiiert wird, wählen Sie die Kartenansicht.
6. Geben Sie an, ob Benutzer, die Ihr Dashboard anzeigen, die Aktion durch Zeigen mit der Maus, Klicken oder Auswahl aus einem Menü ausführen.Einzelheiten hierzu finden Sie im Abschnitt [Ausführen von Aktionen](https://help.tableau.com/current/public/desktop/de-de/actions_running.htm).
7. Geben Sie die URL ein, und beginnen mit dem Präfix http:// oder https://, wie beispielsweise `http://www.example.com`.
    
    Sie können Feldwerte als Parameter in Ihrer URL verwenden.Wenn z. B. Land ein Feld ist, das von einer Ansicht im Dashboard verwendet wird, können Sie als Parameter in Ihrer URL `<Country>` verwenden.Einzelheiten hierzu finden Sie im Abschnitt [URL-Aktionen](https://help.tableau.com/current/public/desktop/de-de/actions_url.htm).
    
    ![Dashboard „URL-Aktion hinzufügen“ mit Texteingabefeld zum Einfügen der URL.](/tableau/current/de-de/public/desktop/de-de/Img/actions_dashboard_urlaction3.png)
8. Wählen Sie für das URL-Ziel Webseitenobjekt aus, und wählen Sie das Objekt aus, das Sie in Schritt 1 erstellt haben.
    
    Wenn Sie nun die Aktion auslösen, wird automatisch eine Webseite im Dashboard geladen und kein separates Browserfenster geöffnet.
    
    ![Dashboard mit einem Link zu einer Webseite, die zum Wikipedia-Eintrag über Brasilien weiterleitet.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard2.png)