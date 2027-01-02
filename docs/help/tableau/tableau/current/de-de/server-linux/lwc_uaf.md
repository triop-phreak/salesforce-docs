---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 432affb21ce8df8b7ce6da23b034d511e0e46209cb584cb747fb109e82eb1686
title: Verwenden von Benutzerattributfunktionen mit Tableau Lightning-Webkomponenten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/lwc_uaf.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/lwc_uaf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 441aeef780ad8804cf187dd2ceed7d7e85edd360920cda91d5554840d212270c
description: Use User Attribute Functions (UAF) with Tableau Lightning web components for row-level security.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Benutzerattributfunktionen mit Tableau Lightning-Webkomponenten

Sie können Benutzerattributfunktionen (User Attribute Functions, UAF) mit Ihren Tableau View- und Pulse Lightning-Webkomponenten (LWC) nutzen, um spezifische Daten basierend auf den Attributen des Benutzers anzuzeigen, der eine Visualisierung anzeigt. [Benutzerattributfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm) (UAFs) bieten Sicherheit auf Zeilenebene, damit Personen, die Ihre Visualisierung anzeigen, nur die für sie relevanten Daten angezeigt werden. Weitere Informationen zu UAFs finden Sie unter [Unlock the Power of Personalized Analytics with User Attribute Functions](https://www.tableau.com/de-de/blog/unlock-power-personalized-analytics-user-attribute-functions) (Schöpfen Sie die Leistungsfähigkeit von personalisierten Analysen mit Benutzerattributfunktionen voll aus).

Voraussetzungen

- Single Sign-On (SSO) mit Token-Authentifizierung ist für Tableau Lightning-Webkomponenten konfiguriert. Siehe [Konfigurieren von Tableau Lightning Web Components und Single Sign-On (SSO) mit Token-Authentifizierung](https://help.tableau.com/current/server/de-de/lwc_seamless_auth.htm).
- Tableau ist so konfiguriert, dass Benutzerattribute in Authentifizierungs-Workflows erfasst werden. Siehe [Zulassen der Erfassung von Benutzerattributen](https://help.tableau.com/current/server/de-de/lwc_seamless_auth.htm#allow-capture-of-user-attributes).
- Tableau-Inhalt, der eingebettet werden soll, enthält [Benutzerattributfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm). Ein Beispiel zur Verwendung von Benutzerattributfunktionen in einer Tableau-Arbeitsmappe finden Sie unter [Sicherstellen, dass der Inhaltsautor Benutzerattributfunktionen einfügt](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html#4-ensure-the-content-author-includes-user-attribute-functions).

## Tableau-UAF-Anspruchs-Definitionen in Salesforce

Mithilfe von Tableau-UAF-Definitionen können Sie Ansprüche für Benutzerattribute mit in das JWT aufnehmen. Die Werte für diese Attribute können aus „Account“-, „User“-, „Opportunity“- oder „Case“-Objekten in Salesforce entnommen werden. Wenn in Verbindung mit Benutzerattributfunktionen in Tableau-Inhalten verwendet, werden nur Daten angezeigt, die mit den angegebenen Attributen übereinstimmen.

So kann zum Beispiel ein Tableau-Dashboard so konfiguriert werden, dass nur Vertriebsdaten angezeigt werden, bei denen der Wert in der Datenspalte „\[Bundesland/Kanton\]“ mit einem der Werte im JWT-Anspruch für das Attribut „Bundesland“ übereinstimmt.

**Syntax**: USERATTRIBUTEINCLUDES('Attributname', erwarteter Wert)

**Beispiel**: USERATTRIBUTEINCLUDES('Bundesland', \[Bundesland/Kanton\])

Durch das Erstellen einer Anspruchsdefinition in Salesforce können die entsprechenden benutzerspezifischen Informationen in das JWT aufgenommen werden. In diesem Beispiel kann das Attribut „Bundesland“ mit Werten aus Konten gefüllt werden, bei denen der aktuelle Benutzer der Kontoinhaber ist, indem Werte aus dem Feld „Bundesland/Kanton der Rechnungsstellung“ entnommen werden.

**Beispiel für eine Anspruchsdefinition**

- Definitionsname: state\_Account\_BillingState
- Attributname: Bundesland
- Zielobjekt: Konto
- Zielobjektfeld: Bundesland/Kanton der Rechnungsstellung
- Betrachter-Zielobjekt-Beziehung: Aktueller Betrachter ist der Kontoinhaber

Im Falle eines Vertriebsmitarbeiters, der eigene Konten in Washington, Oregon und Kalifornien besitzt, enthält das JWT einen Anspruch für „Bundesstaat“ mit den Werten \[WA, OR, CA\]. Das Tableau-Dashboard zeigt dann nur Daten an, deren Werte für „\[Bundesland/Kanton\]“ mit „WA“, „OR“ oder „CA“ übereinstimmen.

## Unterstützung für externe Benutzer in Experience Cloud

Benutzerattributfunktionen (User Attribute Functions, UAF) und Hostzuordnung werden für **externe Benutzer** unterstützt, die über Experience Cloud-Sites auf Tableau zugreifen. Dadurch können Salesforce-Attribute, die mit dem angemeldeten externen Benutzer verknüpft sind, in das JWT aufgenommen werden, wodurch personalisierte Tableau-Ansichten basierend auf den Daten dieses Benutzers ermöglicht werden.

Zu externen Benutzern gehören authentifizierte Experience Cloud-Benutzer, wie beispielsweise Partner- und Kunden-Community-Benutzer. **Gastbenutzer werden nicht unterstützt.**

So gewährleisten Sie eine ordnungsgemäße Funktionalität:

- Externe Benutzer müssen Zugriff auf die relevanten Datensätze haben, die von UAF und Hostzuordnung verwendet werden.
- Die folgenden Objekte müssen so konfiguriert werden, dass sie externen Zugriff ermöglichen (z. B. Public Read Only (Nur öffentlich lesen)):
    - UAF-Token für Analytics
    - Hostzuordnung
- UAF-Ansprüche müssen von einem internen Salesforce-Benutzer mit Setup-Zugriff erstellt und konfiguriert werden.

Wenn die entsprechende Freigabekonfiguration vorhanden ist, funktionieren UAF und Hostzuordnung für externe Benutzer genauso wie für interne Benutzer.

## Erstellen einer Definition

Gehen Sie zum Erstellen einer Benutzerattributdefinition wie folgt vor:

1. Wählen Sie in Ihrer Salesforce-App rechts oben das Zahnrad und dann Setup (Einrichtung) aus.
2. Geben Sie im linken Navigationsbereich "Tableau" in die Leiste zur Schnellsuche ein.
3. Wählen Sie die Einstellungsseite Tableau UAF Claims Definition (Tableau-UAF-Anspruchs-Definition) aus.
4. Wählen Sie Create New (Neue erstellen) aus.
5. Füllen Sie die Definitionswerte aus:
    
    1. Definition Name: Geben Sie für den Definitionsnamen einen eindeutigen Namen ein. (Beispiel: state\_Account\_BillingState)
    2. Attribute Name: Geben Sie den Attributnamen ein, der von der Benutzerattributfunktion in Tableau angegeben wird. (Beispiel: Bundesland)
    3. Target Object (Zielobjekt): Wählen Sie das Zielobjekt aus, aus dem Sie die Werte abrufen möchten. Tableau-LWCs unterstützen derzeit die Objekte „Benutzer“ und „Konten“.
    4. Target Object Field (Zielobjektfeld): Wählen Sie das Feld im Zielobjekt aus, aus dem Sie die Werte abrufen möchten. (Beispiel: Bundesland/Kanton)
    5. Viewer Target Object Relationship: Wählen Sie die Beziehung zwischen dem aktuellen Betrachter und dem Zielobjekt aus. (Beispiel: Aktueller Betrachter ist der Kontoinhaber).
6. Wählen Sie Save (Speichern) aus. Wenn Sie ohne Speichern auf die Seite mit den Einstellungen für Tableau-UAF-Anspruchs-Definitionen zurückkehren möchten, wählen Sie die Option Cancel (Abbrechen) aus.

## Hinzufügen einer Definition zu einer Tableau Lightning-Webkomponenten-Seite

### Home-, App- und Datensatz-Lightning-Seiten

So fügen Sie eine Definition hinzu:

1. Wählen Sie Auswählen… aus.
2. Verwenden Sie die Pfeile, um verfügbare Definitionen in das Feld Ausgewählt zu verschieben.
3. Wählen Sie OK aus.
4. Wiederholen Sie diesen Vorgang für alle Tableau Lightning-Webkomponenten auf derselben Seite. Weitere Informationen finden Sie unter [Aspekte bei mehreren Komponenten auf derselben Seite](#Consider).

### Experience Cloud-Seiten und die Dienstprogrammleiste

Geben Sie eine kommagetrennte Liste mit Namen von UAF-Anspruchs-Definitionen ein. Um Definitionsnamen zu kopieren, navigieren Sie in der Salesforce-App auf die Einrichtungsseite Tableau UAF Claims Definition (Definition von Tableau UAF-Ansprüchen) und wählen Sie Copy (Kopieren) aus.

### Aspekte bei mehreren Komponenten auf derselben Seite

Wenn mehrere Tableau View- oder Tableau Pulse Lightning-Webkomponenten derselben Seite hinzugefügt werden, muss jede Komponente denselben Satz von UAF-Definitionsnamen haben. Nur eine der Komponenten authentifiziert sich bei Tableau, und diese Sitzung wird zum Laden beider Komponenten verwendet. Das bedeutet, dass die relevanten Benutzerattributinformationen für beide Komponenten in dieser Sitzung vorhanden sein müssen, unabhängig davon, welche Komponente die Authentifizierung durchführt.

Beispiel:

- Wenn Sie über zwei Tableau View-Komponenten verfügen und die eine Komponente die Benutzerattributinformationen aus Definition A und die andere die Benutzerattributinformationen aus Definition B benötigt, müssen beide Komponenten sowohl die Definition A als auch B enthalten.
- Wenn eine Tableau View-Komponente Definition A benötigt, die Tableau Pulse-Komponente auf derselben Seite jedoch keine Benutzerattributinformationen benötigt, müssen beide Komponenten Definition A enthalten.

## Löschen einer Definition

Gehen Sie zum Löschen einer Benutzerattributdefinition wie folgt vor:

1. Wählen Sie in Ihrer Salesforce-App rechts oben das Zahnrad und dann Setup (Einrichtung) aus.
2. Geben Sie im linken Navigationsbereich "Tableau" in die Leiste zur Schnellsuche ein.
3. Wählen Sie die Einstellungsseite Tableau UAF Claims Definition (Tableau-UAF-Anspruchs-Definition) aus.
4. Wählen Sie Delete (Löschen) für die Definition aus, die Sie löschen möchten.

### Home-, App- und Datensatz-Lightning-Seiten

Wenn Sie eine Definition löschen, die einer Tableau-LWC bereits hinzugefügt wurde, aktualisieren Sie die Seite im Lightning App Builder, um die verfügbaren Definitionen zu aktualisieren. Gelöschte Definitionen werden automatisch entfernt.

### Experience Cloud-Seiten und die Dienstprogrammleiste

Gelöschte Definitionen werden nicht automatisch aus dem Tableau LWC-Komponentenfeld entfernt. Gelöschte Definitionen im Komponentenfeld UAF Definition Names (UAF-Definitionsnamen) werden zwar keine Probleme erzeugen, verursachen aber unnötige und verwirrende Unordnung. Um Definitionen aus dem Tableau LWC-Komponentenfeld zu entfernen, wählen Sie das Feld „UAF Definition Names“ (UAF-Definitionsnamen) aus und löschen Sie manuell alle Namen, die nicht mehr verwendet werden.