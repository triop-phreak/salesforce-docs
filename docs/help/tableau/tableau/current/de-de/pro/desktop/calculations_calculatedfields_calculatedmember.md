---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72970a56e7f72b7040afaf783c568972f567a44495b43fdf82765d7b144dd1ac
title: Erstellen eines berechneten Elements
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/calculations_calculatedfields_calculatedmember.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_calculatedmember.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b31ce7be16dd2df7347727f05c087ca6537de4c54b65723c928153841385000a
description: Create calculated members in multidimensional data sources using MDX formulas.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines berechneten Elements

Wenn Sie eine mehrdimensionale Datenquelle verwenden, können Sie berechnete Elemente mithilfe von MDX-Formeln statt Tableau-Formeln erstellen. Ein berechnetes Element kann entweder eine berechnete Kennzahl, d. h. ein neues Feld in der Datenquelle wie ein berechnetes Feld, oder ein berechnetes Dimensionselement sein, d. h. ein neues Element innerhalb einer bestehenden Hierarchie. Wenn die Dimension Produkte beispielsweise drei Elemente hat (Limonade, Kaffee und Kekse), können Sie ein neu berechnetes Element mit dem Namen Getränke definieren, das die Elemente Limonade und Kaffee addiert. Wenn Sie dann die Dimension Produkte im Container Zeilen platzieren, werden vier Zeilen angezeigt: Erfrischungsgetränke, Kaffee, Cracker und Getränke.

**Hinweis**: Mehrdimensionale Datenquellen werden von Tableau nur unter Windows unterstützt.

## Definieren berechneter Elemente

Sie können ein berechnetes Dimensionselement definieren, indem Sie im Datenbereichsmenü Berechnete Elemente auswählen. Im angezeigten Dialogfeld Berechnete Elemente können Sie berechnete Elemente erstellen, löschen und bearbeiten.

![Dropdown-Menü „Dimensionen“ wobei „Berechnete Mitglieder“ ausgewählt ist.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_field10.png)

Gehen Sie wie folgt vor, um ein neues berechnetes Element zu erstellen:

1. Klicken Sie oben im Dialogfeld auf "New" (Neu), um eine neue Zeile zur Liste der berechneten Elemente hinzuzufügen.
    
    ![Dialogfeld „Berechnete Elemente“ mit hervorgehobener Schaltfläche „Neu“.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_member2.png)
2. Geben Sie im Dialogfeld im Bereich "Calculated Member Definition" (Definition für berechnetes Element) einen Namen für das neue berechnete Element ein.
    
    ![Dialogfeld „Berechnungselementdefinition“, in dem der Name auf „Süd“ und die Hierarchie auf „Marktsegment“ festgelegt wurde.](/tableau/current/de-de/pro/desktop/de-de/Img/calc_member3.png)
3. Legen Sie das übergeordnete Element (Parent) für das neue berechnete Element fest. Die Option Alle Elemente ist standardmäßig aktiviert. Sie können jedoch die Option Ausgewähltes Element auswählen, um die Hierarchie zu durchsuchen und ein bestimmtes übergeordnetes Element auszuwählen.
    
    **Hinweis**: Die Funktion zur Festlegung eines übergeordneten Elements ist nicht verfügbar, wenn Sie mit Oracle Essbase verbunden sind.
4. Weisen Sie dem neuen Element eine "Solve Order" (Lösungsreihenfolge) zu.
    
    Manchmal kann eine einzelne Zelle in Ihrer Datenquelle mithilfe von zwei verschiedenen Formeln definiert sein. Die Lösungsreihenfolge legt die Vorrangigkeit für die Formeln fest. Formeln mit einer niedrigeren Lösungsreihenfolge werden zuerst gelöst. Der Standardwert für die Lösungsreihenfolge ist null.
5. Falls Sie mit einer Microsoft Analysis Services-Datenquelle verbunden sind, verfügt der Berechnungseditor über das Kontrollkästchen Vor SSAS ausführen. Wählen Sie diese Option aus, um die Tableau-Berechnung vor etwaigen Microsoft Analysis Services-Berechnungen auszuführen. Informationen zum Herstellen einer Verbindung zu Microsoft Analysis Services-Datenquellen finden Sie im Abschnitt [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/de-de/examples_msas.htm)
6. Geben Sie einen MDX-Ausdruck in das große weiße Textfeld ein, oder fügen Sie den Ausdruck in das Feld ein.
7. Klicken Sie auf Check Formula (Formel prüfen), um zu überprüfen, ob die Formel gültig ist.
8. Klicken Sie auf OK, wenn Sie fertig sind.

Das neue Element wird im Datenbereich als Teil des Bereichs Kennzahlen angezeigt, wenn Sie \[Kennzahlen\] als übergeordnetes Element ausgewählt haben, oder im Bereich Dimensionen unter dem angegebenen übergeordneten Element. Sie können das neue Element wie jedes andere Feld in der Ansicht verwenden.