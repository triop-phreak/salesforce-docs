---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac3d0627372889d9ec6e85cad0e42ba07e2589ba7dc045f1953314c635c118b7
title: "Schritt 3: Erster Überblick per Drag & Drop"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/get-started-tutorial/get-started-tutorial-focus.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-focus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d670073d1c40ed91f6d94eaa32ab6d6b4f26a912f20b022e1607207fa3add18
description: "Tutorial step 3: focus your results using filters and color."
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 3: Ergebnisse fokussieren

Sie haben eine Ansicht der Produktumsätze erstellt, aufgeschlüsselt nach Kategorie und Unterkategorie. Sie nähern sich nun den Dingen, doch die zu sichtende Datenmenge ist immer noch sehr groß. Sie müssen die interessanten Datenpunkte schnell und einfach auffinden und bestimmte Ergebnisse fokussieren können. Da hat Tableau einige fantastische Optionen zu bieten!

Mit Filtern und Farben können Sie die wichtigen Details in den Vordergrund rücken. Und sobald Sie die Fokussierung auf die Ergebnisse richten, können Sie mithilfe weiterer Funktionen in Tableau Desktop mit diesen Daten interagieren.

## Hinzufügen von Filtern zur Ansicht

Mit Filtern können Sie Werte in der Ansicht berücksichtigen oder ausschließen. In diesem Beispiel beschließen Sie, das Arbeitsblatt mit zwei einfachen Filtern zu ergänzen, damit der Produktumsatz nach Unterkategorie für ein bestimmtes Jahr noch einfacher ersichtlich wird.

1. Klicken Sie im Bereich "Daten" mit der rechten Maustaste auf **Bestelldatum**, und wählen Sie **Filter anzeigen** aus.
2. Wiederholen Sie diesen Schritt für das Feld **Unterkategorie**.
    
    Die Filter werden auf der rechten Seite Ihrer Ansicht, und zwar in der Reihenfolge Ihrer Auswahl hinzugefügt. Filter sind Kartentypen und können im Arbeitsbereich verschoben werden. Klicken Sie dazu auf den Filter, und ziehen Sie ihn an eine andere Stelle in der Ansicht. Während Sie den Filter ziehen und so verschieben, wird eine Linie angezeigt, um anzugeben, wo Sie den Filter ablegen können.
    
    **Hinweis:** Im Tutorial "Erste Schritte" wird die Standardposition der Filterkarten verwendet.
    
    **Weitere Informationen zum Filtern** finden Sie in der Lernbibliothek (im oberen Menü).

![Ein Balkendiagramm mit Filtern für "Unterkategorie" und "Bestelldatum"](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag10.png)

Kontrollieren Sie Ihre Arbeit! Sehen Sie "Anwenden von Filtern auf die Ansicht" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

## Einfärben der Ansicht

Die Filter helfen Ihnen dabei, diese ganzen Daten zu sichten – aber jetzt ist alles blau! Dagegen sollten Sie jetzt etwas unternehmen.

Derzeit betrachten Sie den Gesamtumsatz für Ihre verschiedenen Produkte. Sie können sehen, dass einige Produkte durchweg niedrige Verkaufszahlen aufweisen und einige Produkte möglicherweise gute Kandidaten sind, um den Verkaufsaufwand für diese Produktlinien zu reduzieren. Aber wie sieht die Gesamtrentabilität für Ihre verschiedenen Produkte aus? Ziehen Sie das Feld **Gewinn** auf "Farbe", um zu sehen, was passiert.

Ziehen Sie den Wert **Gewinn** aus dem Datenbereich in den Bereich **Farbe** auf der Karte "Markierungen".

Wenn Sie den Gewinn farbig darstellen lassen, wird klar, dass Tische, Bücherregale und sogar Maschinen negative Gewinne abwerfen. Ein ganz neuer Einblick!

![Ein Balkendiagramm mit "Bestelldatum", "Kategorie" und "Unterkategorie" im Container "Spalten"; "SUM(Sales)" Container "Zeilen" und "Sum(Profit)" im Feld "Farbe" auf der Karte "Markierungen"](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Dragcolor1.png)

**Hinweis:** Die Daten umfassen sowohl negative als auch positive Werte, weshalb Tableau automatisch eine Farblegende hinzugefügt und eine auseinanderlaufende Farbpalette zugewiesen hat.

Weitere Informationen: Mit Farben arbeiten

Farben werten die Ansicht optisch auf, und es lassen sich damit auch interessante Daten hervorheben. In Tableau werden die Farben den Produkten in der Ansicht anhand einer standardmäßigen Farbpalette zugewiesen, Sie sind jedoch nicht auf diese Farbpalette beschränkt. Sie haben die Wahl!

Wenn Sie andere Farben verwenden möchten, können Sie die Farben oder die Farbpalette jederzeit ändern. Klicken Sie einfach auf der Karte "Markierungen" auf **Farbe**, und wählen Sie **Farben bearbeiten**. Im Dialogfeld "Farben bearbeiten" können Sie dann eine andere Farbpalette auswählen.

**Hinweis:** Im Tutorial zu den ersten Schritten wird die standardmäßige Farbpalette verwendet.

Abhängig von den Daten in der Ansicht bietet das Dialogfeld "Farben bearbeiten" eine auseinanderlaufende Farbpalette oder eine kategorische Farbpalette.

Die nachfolgende Abbildung zeigt eine auseinanderlaufende Farbpalette. Auseinanderlaufende Farbpaletten werden im Allgemeinen fortlaufenden Feldern zugewiesen.

![Auseinanderlaufende Farbpaletten, die im Menü "Farben bearbeiten" aufgeführt sind](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Dragcolor2.png)

Wenn Sie eine Legende verwenden, wird diese ähnlich wie in der nachstehenden Abbildung dargestellt. Kategorische Farbpaletten (wie diese) werden im Allgemeinen diskreten Feldern zugewiesen.

![Im Menü "Farben bearbeiten" aufgeführte kategorische Farbpaletten](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag12.png)

Kontrollieren Sie Ihre Arbeit! Sehen Sie "Einfärben der Ansicht" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

## Gewinnen wichtiger Erkenntnisse

Wie Sie bereits erfahren haben, können Sie Ansichten in Tableau Desktop aufbauen und so Ihre Daten erkunden. Mithilfe von Filtern und Farben können Sie die Daten besser visualisieren und mögliche Probleme sofort erkennen.

Im nächsten Schritt interagieren Sie mit der Ansicht, sodass Sie erste Schlussfolgerungen ziehen können.

In der Ansicht haben Sie erkannt, dass Ihr Unternehmen einige unrentable Produkte anbietet. Nun möchten Sie erfahren, ob diese Produkte schon seit mehreren Jahren unrentabel waren.

Damit ist es an der Zeit, mit den Filtern einen näheren Blick auf die Daten zu werfen.

1. Deaktivieren Sie in der Ansicht auf der Filterkarte **Unterkategorie** alle Kontrollkästchen außer **Bücherregale**, **Maschinen** und **Tische**.
    
    ![Ein Balkendiagramm mit einer auseinanderlaufenden Farbpalette, um Gewinne und Verluste für Unterkategorien anzuzeigen](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_FocusFilter1.png)
    
    Damit wird ersichtlich, dass Bücherregale und Maschinen in bestimmten Jahren rentabel waren. In letzter Zeit sind Maschinen jedoch unrentabel. Das ist eine wichtige Erkenntnis, doch Sie möchten erst noch weitere Informationen sammeln, bevor Sie Ihrer Vorgesetzten weitere Maßnahmen vorschlagen.
    
    Aus einer Ahnung heraus beschließen Sie, die Ansicht nach Region aufzuschlüsseln:
2. Ziehen Sie den Wert **Region** aus dem Datenbereich in den **Zeilen**\-Container und platzieren Sie ihn links neben dem Wert Summe(Umsatz).
    
    Tableau erstellt eine Ansicht mit mehreren Achsen, die nach Region aufgeschlüsselt sind.

Nun sehen Sie die Umsätze und die Rentabilität nach Produkten in den einzelnen Regionen. Durch Hinzufügen der Region zu der Ansicht und Filtern der Unterkategorie stellen Sie fest, dass Maschinen im Süden einen höheren negativen Gesamtgewinn erzielen als in den anderen Regionen. Sie haben einen verborgenen Einblick aufgedeckt!

![Balkendiagramme, die die Rentabilität der Unterkategorie "Maschinen" in den einzelnen Regionen anzeigen](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Focus_MachineSpike.png)

Diese Ansicht fasst Ihre bisherigen Arbeiten optimal zusammen. Wählen Sie **Alle** auf der Filterkarte **Unterkategorie** aus (falls Sie einen anderen Filter ausgewählt hatten), damit wieder alle Unterkategorien angezeigt werden. Geben Sie einen Namen für das Arbeitsblatt ein, und fügen Sie einen Titel hinzu.

6. Doppelklicken Sie unten links im Arbeitsbereich auf **Blatt 1**, und geben Sie **Sales by Product/Region** (Umsatz nach Produkt/Region) ein.
    
    Sie möchten Ihre Analyse auf den Süden konzentrieren, ohne dabei die erstellte Ansicht zu verlieren. In Tableau Desktop können Sie das Arbeitsblatt duplizieren und so an der Stelle weiterarbeiten, an der Sie aufgehört haben.
7. Klicken Sie in der Arbeitsmappe mit der rechten Maustaste auf das Blatt **Umsatz nach Produkt/Region**, und wählen Sie **Duplizieren** aus.
8. Benennen Sie das duplizierte Blatt in **Umsatz im Süden** um.
9. Ziehen Sie im neuen Arbeitsblatt das Feld **Region** aus dem Datenbereich auf den **Filter**\-Container. Das Feld wird als Filter in die Ansicht aufgenommen.
10. Deaktivieren Sie im Dialogfeld "Region filtern" alle Kontrollkästchen außer **Süden**, und klicken Sie auf **OK**.
11. Klicken Sie mit der rechten Maustaste auf das Feld **Region** im **Zeilen**\-Container, und deaktivieren Sie **Kopfzeile anzeigen**.

Die aktualisierte Ansicht sieht ähnlich wie die nachfolgende Abbildung aus.

![Ein Balkendiagramm, das die Rentabilität der Unterkategorie im Süden anzeigt](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_FocusSouth1.png)

Nun können Sie sich auf den Umsatz und den Gewinn im Süden konzentrieren. Sie erkennen sofort, dass die Maschinen im Jahr 2022 und dann noch einmal 2025 einen negativen Gewinn abgeworfen haben. Das sollten Sie definitiv näher untersuchen!

4. Speichern Sie Ihre Arbeit mit **Datei** > **Speichern unter**. Geben Sie einen Namen für die Arbeitsmappe ein, z. B. "Regionaler Umsatz und Gewinn".

Weitere Informationen: Organisation der gespeicherten Arbeitsmappen in Tableau

Beim Installieren von Tableau wird automatisch ein persönliches Verzeichnis für Sie unter **Dokumente** > **Eigene Dokumente** > **Eigenes Tableau-Repository** angelegt. Das Verzeichnis "Eigenes Tableau-Repository" enthält verschiedene Ordner für Datenquellen, gespeicherte Arbeitsmappen, Geokodierungsdaten u. v. m.

**Weitere Informationen zum Speichern einer Arbeitsmappen unter verschiedenen Tableau-Dateitypen** finden Sie in der Lernbibliothek (im oberen Menü).

Kontrollieren Sie Ihre Arbeit! Unten sehen Sie "Gewinnen wichtiger Erkenntnisse" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

## Überblick über diesen Schritt

In diesem Schritt haben Sie die Arbeit mit Ihren Daten mithilfe von Filtern und Farben ein wenig erleichtert. Sie haben außerdem einige fabelhafte Tableau-Funktionen kennengelernt, mit denen Sie wichtige Fragen zu Ihren Daten beantworten. Sie haben Folgendes erlernt:

- Filter und Farben anwenden und so den Fokus auf die für Sie interessanten Teile Ihrer Daten lenken
- Mit dem Diagramm mithilfe der Tableau-Tools interagieren
- Arbeitsblätter duplizieren und Änderungen speichern, sodass Sie Ihre Daten mit unterschiedlichen Methoden untersuchen können, ohne Ihre bisherige Arbeit zu verlieren.

Beim Untersuchen Ihrer Daten in Tableau Desktop haben Sie einige Bereiche mit Verbesserungspotenzial erkannt. Sie wissen, dass die Umsätze und Gewinne im Süden ein Problem sind, doch bislang haben Sie noch keine Lösung dafür parat. Sie sollten weitere Faktoren betrachten, die womöglich zu diesen Ergebnissen beitragen. Als Nächstes arbeiten Sie mithilfe einer anderen wichtigen Tableau-Funktion mit geografischen Daten.

Weiter mit [Schritt 4: Daten geografisch untersuchen](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-explore.htm)