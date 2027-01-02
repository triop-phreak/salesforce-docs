---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5966db693fce4c286185b77e2313b7c118e6507cc2106d1bbec8dc07af75545a
title: "Schritt 7: Story zur Präsentation aufbauen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/get-started-tutorial/get-started-tutorial-story.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84f85cffaa959df52807b4e91079f22988726ab75c82965e3525eeabf159f1d9
description: "Tutorial step 7: build a story to present your data discovery process."
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 7: Story zur Präsentation aufbauen

Sie möchten Ihre Erkenntnisse im gesamten Team mitteilen. Gemeinsam kann Ihr Team den Verkauf von Maschinen in North Carolina überdenken.

Statt zu raten, an welchen wichtigen Erkenntnissen Ihr Team interessiert sein könnte und diese in eine Präsentation aufzunehmen, entscheiden Sie sich, eine Story in Tableau zu erstellen. So können Sie die Betrachter durch Ihren Datenerkennungsprozess führen, und Sie haben die Möglichkeit, die Daten interaktiv zu untersuchen und damit alle Fragen zu beantworten, die sich während Ihrer Präsentation ergeben.

## Erstellen des ersten Story Point

Storys in Tableau sind fast wie Diashows. Jeder Story Point ist im Grunde eine unabhängige Folie in einer Präsentation. Und im Gegensatz zu einem Dashboard kann jeder Story Point dieselbe Visualisierung oder dasselbe Dashboard mit einem unabhängigen Status anzeigen. Sie sind sich nicht sicher, was das bedeutet? Folgen Sie den unten aufgeführten Anweisungen, und es sollte klar werden.

Für die Präsentation beginnen Sie mit einem Überblick.

1. Klicken Sie auf die Schaltfläche **Neue Story**.
![Symbol zum Erstellen einer neuen Story](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Story1.png)

Sie sehen einen nun leeren Arbeitsbereich, in dem steht „Blatt an diese Stelle ziehen“. Hier erstellen Sie den ersten Story Point.

Leere Storys sehen fast so aus wie leere Dashboards. Wie bei einem Dashboard können Sie Arbeitsblätter hineinziehen, um sie zu präsentieren. In einer Story können Sie auch Dashboards in Ihre Präsentation ziehen.

5. Ziehen Sie das Arbeitsblatt **Umsätze im Süden** aus dem Bereich "Story" auf der linken Seite in Ihre Ansicht.
6. Tragen Sie eine Beschriftung ein, beispielsweise "Umsatz und Gewinn nach Jahr". Bearbeiten Sie dazu den Text im grauen Feld oberhalb des Arbeitsblatts.
    
    ![Blatt "Umsätze im Süden", das in einer Story angezeigt wird](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Story2.png)

Dieser Story Point bietet Betrachtern einen guten Einstieg in Ihre Daten.

Sie möchten allerdings eine Story über den Verkauf von Maschinen in North Carolina erzählen. Daher sollten Sie sich auf diese Daten konzentrieren.

## Hervorheben der Umsätze mit Maschinen

Rücken Sie die Maschinen ins Blickfeld: mit dem Filter "Unterkategorie" im Balkendiagramm "Umsätze im Süden".

1. Klicken Sie im Bereich **Story** unter „Neuer Story Point“ auf **Duplizieren**, um den ersten Story Point zu duplizieren.
    
    Arbeiten Sie dort weiter, wo Sie aufgehört haben. Der erste Story Point bleibt dabei unverändert erhalten. In diesem neuen Story Point können Sie Filter und andere interaktive Elemente ändern, ohne dabei den ersten Story Point oder die zugrunde liegende Visualisierung zu verändern.
2. Sie möchten die Story auf Maschinen beschränken. Deaktivieren Sie daher im Filter "Unterkategorie" die Option **(Alle)**, und aktivieren Sie die Option **Maschinen**.
    
    Damit werden die Umsätze und Gewinne der Maschine nach Jahr schnell und einfach für die Betrachter ersichtlich.
3. Heben Sie das Angezeigte mit einer Unterschrift hervor, beispielsweise "Umsatz und Gewinn mit Maschinen nach Jahr".
    
    ![Story, die das Blatt "Umsätze im Süden" enthält und nach Maschinen gefiltert ist](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Story4.png)
    
    Sie haben die Maschinen ins Blickfeld gerückt, doch etwas kommt Ihnen merkwürdig vor: Anhand dieser Ansicht können Sie nicht feststellen, welcher Bundesstaat zum Verlust beiträgt.
    
    Diesen Aspekt behandeln Sie in Ihrem nächsten Story Point, in dem Sie die Karte einbinden.
    
    Weitere Informationen: Wozu dient diese kleine Symbolleiste unterhalb der Bildunterschrift Ihres Story Points?
    
    Sobald Sie Ihren ersten Story Point in den Arbeitsbereich ziehen und mit der Maus auf den Navigationsbereich zeigen, wird die Story Point-Überschrift mit der Symbolleiste „Story“ ![Symbole, die angezeigt werden, wenn Sie mit der Maus auf Story Point-Überschriften zeigen](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_story_toolbar.png) versehen. Verwenden Sie ihn zum Rückgängigmachen von Änderungen, Anwenden von Aktualisierungen auf einen Story Point, Löschen eines Story Points oder zum Erstellen eines neues Story Points auf Grundlage des aktuellen, angepassten Story Points. Alle Optionen sind verfügbar, nachdem Sie Änderungen am Story Point vorgenommen haben. Andernfalls steht nur die Löschoption zur Verfügung.

Kontrollieren Sie Ihre Arbeit! Sehen Sie "Erstellen des ersten Story Point" und "Hervorheben der Umsätze mit Maschinen" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

## Punktlandung

Unter dem Strich ist der Verkauf von Maschinen in North Carolina für Ihr Unternehmen also ein Verlustgeschäft. Sie konnten das anhand der von Ihnen erstellten Dashboards erkennen. Der Gesamtumsatz und Gesamtgewinn pro Jahr allein können das Argument nicht stützen, doch der regionale Gewinn kann das.

1. Wählen Sie im Bereich **Story** die Option **Leer** aus, um einen neuen, leeren Story Point hinzuzufügen. Ziehen Sie dann das Dashboard **Regionale Umsätze und Gewinne** in den Arbeitsbereich.
    
    Damit erhalten die Betrachter einen neuen Blickwinkel auf Ihre Daten: Negative Gewinne springen ins Auge.

![Story, die das Dashboard "Regionale Umsätze und Gewinne" verwendet](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Story6.png)

3. Tragen Sie eine Beschriftung ein, beispielsweise "Artikel mit niedriger Leistung im Süden".

Begrenzen Sie Ihre Ergebnisse nun auf North Carolina; duplizieren Sie hierzu einen Story Point.

1. Erstellen Sie mit **Duplizieren** einen weiteren Story Point im Dashboard "Regionaler Gewinn".
2. Wählen Sie **North Carolina** auf der Karte aus. Sie werden feststellen, dass das Balkendiagramm automatisch aktualisiert wird.
3. Wählen Sie Alle auf der Filterkarte "Year of Order Date" (Jahr des Bestelldatums) aus.
4. Tragen Sie eine Beschriftung ein, beispielsweise "Gewinn in North Carolina, 2022-2025".

Nun können Sie die Betrachter durch die Gewinnschwankungen der einzelnen Jahre in North Carolina führen. Hierzu legen Sie vier Story Points an:

1. Wählen Sie zunächst im Dashboard "Regionaler Gewinn", das bereits auf North Carolina fokussiert ist, die Option **Duplizieren**.
2. Klicken Sie im Filter "Jahr des Bestelldatums" auf den Pfeil nach rechts, bis der Eintrag **2022** angezeigt wird.
3. Tragen Sie eine Beschriftung ein, beispielsweise "Gewinn in North Carolina, 2022", und klicken Sie auf **Duplizieren**.
4. Wiederholen Sie die Schritte 2 und 3 für die Jahre 2023, 2024 und 2025.

Damit wird für die Betrachter ersichtlich, welche Produkte zu welchem Zeitpunkt auf den Markt in North Carolina gebracht wurden und welche niedrigen Leistungen sie erzielt haben.

Kontrollieren Sie Ihre Arbeit! Sehen Sie "Punktlandung" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

## Der letzte Schliff

In diesem Story Point über die Daten aus dem Jahr 2025 möchten Sie Ihre Erkenntnisse darlegen. Fügen Sie dazu mehr Details als nur eine Beschriftung hinzu.

1. Wählen Sie im linken Bereich das Feld **Zum Hinzufügen von Text ziehen** aus, und ziehen Sie es in die Ansicht.
2. Geben Sie eine Beschreibung für Ihr Dashboard ein, die die niedrige Leistung bei Maschinen in North Carolina hervorhebt (z. B. „Die Wiedereinführung von Maschinen auf dem Markt in North Carolina in 2025 führte zu hohen Verlusten“).
    
    Der Dramatik halber können Sie bei Ihrer Präsentation mit der Maus auf "Maschinen" im Balkendiagramm "Umsätze im Süden" zeigen, sodass eine nützliche QuickInfo eingeblendet wird: die Verluste liegen bei nahezu 4.000 US-Dollar.
    
    ![Das Dashboard "Regionale Umsätze und Gewinne" mit einer Textbeschriftung, die besagt, dass die Einführung von Maschinen am Markt in North Carolina 2021 zu erheblichen Verlusten führte.](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Story9.png)

Bei der letzten Folie führen Sie nun einen Drilldown in die Details durch.

4. Klicken Sie im Bereich "Story" auf die Option **Leer**.
5. Ziehen Sie das **Negativgewinn-Balkendiagramm** vom Bereich "Story" in die Ansicht.
6. Grenzen Sie die Ansicht auf der Filterkarte **Jahr des Bestelldatums** ein, sodass nur noch Werte für **2025** angezeigt werden.
    
    Sie können nun deutlich erkennen, dass einzig und allein Burlington, North Carolina, für den Verlust im Bereich "Maschinen" verantwortlich ist.
7. Klicken Sie in der Ansicht mit der rechten Maustaste auf die Markierung **Burlington** (den Balken), und wählen Sie **Mit Anmerkung versehen** > **Markierung** aus.
8. Löschen Sie im daraufhin angezeigten Dialogfeld "Anmerkung bearbeiten" den Fülltext und geben Sie Folgendes ein: "Maschinen in Burlington führten im Jahr 2025 zu einem Verlust von nahezu 4.000 US-Dollar".
9. Klicken Sie auf **OK**.
10. Klicken Sie in der Ansicht auf die Anmerkung und ziehen Sie sie, um den Anzeigeort anzupassen.
11. Geben Sie diesem Story Point eine Überschrift: "Wo kommt es zu Verlusten im Bereich "Maschinen" in North Carolina?"
12. Doppelklicken Sie auf die Registerkarte **Story 1**, und benennen Sie Ihre Story wie folgt um: "Gewinne im Süden steigern".
13. Wählen Sie **Fenster** > **Präsentationsmodus**, und überprüfen Sie Ihre Story.

Weitere Informationen: Größe anpassen

Was bedeuten die Bildlaufleisten, die im Präsentationsmodus am rechten und unteren Rand des Story Points im Dashboard angezeigt werden?

![Story mit horizontalen und vertikalen Bildlaufleisten](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Story7.png)

Ihr Dashboard passt anscheinend nicht gut in die Präsentation. Das ist seltsam. Beenden Sie die Präsentation mit der **Esc**\-Taste, und wählen Sie dann unten in Ihrer Arbeitsmappe das Blatt **Regionaler Umsatz und Gewinn** aus.

Ändern Sie im linken Bereich unter **Dashboard** die Auswahl im Dropdown-Menü **Größe** in **Anpassen, um Gewinne im Süden zu steigern**. Damit erhält das Dashboard automatisch die richtige Größe, mit der die Story optimal dargestellt werden kann.

![Dashboard-Menü zum Ändern der Größe Ihres Dashboards](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Story10.png)

Wählen Sie die Story **Fit to Improve Profits in the South** (Anpassen, um Gewinne im Süden zu steigern) aus, und wechseln Sie erneut in den Präsentationsmodus. Das Dashboard passt einwandfrei in den Bildschirm.

Kontrollieren Sie Ihre Arbeit! Sehen Sie "Der letzte Schliff" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

## Nach der Präsentation

Ihre Präsentation ist sehr gut gelaufen. Die Teammitglieder sind sich darüber im Klaren, dass sie etwas unternehmen müssen, um den Gewinn in Burlington, North Carolina, zu steigern. Außerdem möchten sie erfahren, warum die Maschinen so schlecht abgeschnitten haben. Ihre Vorgesetzte ist begeistert – Sie haben nicht nur eine Möglichkeit gefunden, die negativen Gewinne anzugehen, sondern Sie haben auch das Team dazu gebracht, Fragen zu den Daten zu stellen.

Damit die Teammitglieder die Fakten frisch in Erinnerung behalten, bittet Sie Ihre Vorgesetzte, dem Team per E-Mail ein Dokument mit Ihren Erkenntnissen zu senden. Gut, dass Sie bereits wissen, wie Sie Ihre Visualisierung mit Tableau Server und Tableau Public weitergeben können.

Weiter mit [Schritt 8: Erkenntnisse mitteilen](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-share.htm)