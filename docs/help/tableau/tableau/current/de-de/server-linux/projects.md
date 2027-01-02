---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a40420b9afc7cfb48348a97b316ebdeb05e75379d38affeade62c6b1c53460c2
title: Verwenden von Projekten zur Verwaltung des Zugriffs auf Inhalte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/projects.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 416c6b1db8b3aed7633a261a237470e13509c2dc200bdc5430036663f16702d2
description: Use projects to organize content and manage permissions on Tableau Cloud and Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Projekten zur Verwaltung des Zugriffs auf Inhalte

Wenn Tableau Desktop\-Benutzer Inhalte auf einer Site auf Tableau Server veröffentlichen, können Sie ein _Projekt_ auswählen, in dem die Veröffentlichung erfolgen soll.

Projekte können zur Navigation in, Organisation von und Zugriffsverwaltung für Assets wie Arbeitsmappen, Datenquellen, Linsen und verschachtelte Projekte verwendet werden. Ab Tableau Server 2022.3 und Tableau Cloud Oktober 2022 kann ein Projekt, wenn Datenmanagement lizenziert und Catalog aktiviert ist, auch externe Assets (z. B. Datenbanken) enthalten.

Folgende Abbildung zeigt Inhalte des übergeordneten Projekts "Operations" in der Webdokument-Erstellungsumgebung. Das Projekt "Operations" enthält einige verschachtelte Projekte (hervorgehoben) sowie veröffentlichte Arbeitsmappen. Ein Projekt kann auch Assets anderer Typen enthalten.

![](/tableau/current/de-de/server-linux/de-de/Img/project_and_content.png)

## Warum sollten Sie Projekte verwenden?

Projekte helfen Ihnen bei der Erstellung eines skalierbaren Prozesses zum Verwalten des Zugriffs auf in Tableau Server veröffentlichte Inhalte. Projekte bieten u. a. folgende Vorteile:

- Sie bieten Administratoren die Möglichkeit, die Verwaltung von Inhalten an Projektleiter zu delegieren, die sich mehr mit den Inhalten beschäftigen, ohne dass diese Administratorzugriff auf die Site- oder Servereinstellungen haben müssen.
    - Projektleiter können verschachtelte Projekte unter ihrem übergeordneten Projekt erstellen, sodass sie die Inhalte ihres Teams innerhalb einer einzelnen Hierarchie verwalten können.
    - **Hinweis:** Projekteigentümer können Projekte auf oberster Ebene, die sie besitzen, löschen. Projektleiter können Projekte der obersten Ebene nicht löschen.
- Sie können Self-Service-Benutzern die Navigation auf der Site erleichtern.
    - Sie gliedern die Tableau Server\-Site in Bereiche, die Benutzern basierend auf der Art und Weise, wie sie die in diesen Bereichen veröffentlichten Daten verwenden, oder auf der Tableau-Benutzergruppe, mit der sie arbeiten, Zugriff gewähren.
    - Sie können Projekte vor Gruppen verbergen, die diese nicht verwenden müssen, ein unterscheidbares Schema zur Benennung von Projekten erstellen und Projektbeschreibungen nutzen, um hervorzuheben, wie das jeweilige Projekt zu verwenden ist.
- Sie versetzen Sie in die Lage, Berechtigungen effektiv nachzuverfolgen.
    - Sie können Gruppen auf Basis des benötigten Inhaltszugriffs der in der Gruppe zusammengefassten Benutzer erstellen und Standardberechtigungen für Projekte einrichten. Dadurch können Sie genau festlegen, welche Berechtigungen neue Benutzer standardmäßig erhalten und welche Berechtigungen alle Benutzer erhalten, wenn ein neues Projekt erstellt wird.

### Wann sollten Projekthierarchien erstellt werden? (Beispiel)

Viele Organisationen haben einige oder zahlreiche unterschiedliche Gruppen von Tableau-Benutzern, die jeweils über eigene Prioritäten und Leiter verfügen. Diese Gruppen teilen sich möglicherweise einige unternehmensweite Inhalte (oder beziehen Inhalte von einem unternehmensweiten Pool von Datenquellen), aber hauptsächlich verwenden sie Daten und Berichte, die spezifisch für ihr Team sind. In diesem oder einem ähnlichen Szenario sieht ein Beispiel zur Verwendung von Projekthierarchien möglicherweise wie folgt aus:

1. Sie, als Site- oder Server-Administrator, können übergeordnete Porjekte für jeden Ihrer unterschiedlichen Tableau-Teams erstellen.
2. In jedem übergeordneten Projekt weisen Sie den Teamleitern den Status "Projektleiter" zu, und Sie ändern dann das Besitzrecht für die Inhalte des Projekts. Projektleiter sind im Endeffekt die Inhaltsadministratoren. Daher ist es wichtig, dass sie neben den Best Practices zur Verwaltung von Inhalten in Tableau verstehen, wie die Berechtigungen in Tableau funktionieren.
3. Jeder Projektleiter kann sein Projekt verwalten und erstellt die für sein Team am besten geeignetste Struktur innerhalb des Projekts. Das bedeutet, sie können untergeordnete Projekte, die sie benötigen, basierend auf der Art und Weise erstellen, wie die Teammitglieder zusammenarbeiten und Daten und Berichte austauschen.

Der Vorteil für Sie als Site-Adminstrator liegt darin, dass Sie sich auf den Systemzustand konzentrieren können. Der Vorteil für Ihre Tableau-Benutzer liegt darin, dass Personen, die mit den Best Practices hinsichtlich der Arbeit mit Tableau und Daten vertraut sind, diese Dinge für ihre Teams verwalten können, ohne dass Anforderungen an die IT-Abteilung zum Ändern von Berechtigungen oder Hinzufügen von Projekten gestellt werden müssen.

### Verwenden des Projektbaums zum Navigieren in Projekten

Standardmäßig wird im Bereich „Erkunden“ ein Projektbaum angezeigt, der Ihnen die Navigation durch Ihre Projekte erleichtert. Über den Projektbaum können Sie innerhalb eines Projektordners nach Unterprojekten suchen. Sie können den Projektbaum auch für die Suche nach Projekten nutzen.  

![Der Projektbaum im Erkundungsbereich in Tableau Cloud.](/tableau/current/de-de/server-linux/de-de/Img/Cloud_ProjectTree.png)  

Sie können den Projektbaum aus- und einblenden, indem Sie im Erkundungsbereich auf das Projektbaumsymbol klicken.  
  
![Das Projektbaumsymbol im Erkundungsbereich in Tableau Cloud.](/tableau/current/de-de/server-linux/de-de/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Hinweis**: Um sicherzustellen, dass der Projektbaum sichtbar ist, achten Sie darauf, dass das Browserfenster mit der Seite „Erkunden“ mindestens 1441 Pixel breit ist. Wenn das Fenster schmaler als 1440 Pixel ist oder eine geringere Auflösung verwendet wird, wird der Projektbaum ausgeblendet.  

### Warum sollten keine Sites verwendet werden?

Sites sind bestens geeignet, wenn Inhalte während aller Phasen vollständig voneinander getrennt bleiben können und es wenig bis gar keine Überlappung von Benutzern gibt. Ein gutes (und gängiges) Beispiel für die Verwendung mehrerer Sites ist das Erstellen einer Site für jeden der mehreren externen Clients, deren veröffentlichte Inhalte Sie als Berater oder Anbieter verwalten.

Projekte bieten die Flexibilität, die Sie zur Verwaltung gemeinsam genutzter Daten und Berichte sowie von Benutzern benötigen, die möglicherweise zu mehreren Gruppen gehören. Projekte sind besser geeignet für Inhalte, die sich von der Entwicklung über die Bereitstellung bis hin zur Produktion verändern.

## Verwaltung auf Projektebene

Weitere Informationen zum Verwalten von Projekten finden Sie unter [Verwalten von Berechtigungen mit Projekten](https://help.tableau.com/current/server-linux/de-de/permissions_projects.htm).

## Andere Artikel in diesem Abschnitt