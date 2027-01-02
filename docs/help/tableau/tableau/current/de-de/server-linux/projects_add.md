---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29d9a85941d04ca070d4eb2b5dc403bac4113f6f93b8a66761e409e49070e463
title: Hinzufügen von Projekten und Verschieben von Inhalten in diese Projekte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a796e402588034540d5865d267aec701ec2ae4ade3d5e57beddda2a10babebd0
description: Add top-level and nested projects and move content between them.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Projekten und Verschieben von Inhalten in diese Projekte

Tableau-Inhalte (wie Arbeitsmappen oder Datenquellen) müssen sich in einem Projekt befinden. Ab Tableau Server 2022.3 und Tableau Cloud Oktober 2022 können, wenn Datenmanagement lizenziert und Catalog aktiviert ist, externe Assets (z. B. Datenbanken und Tabellen) ebenfalls in Projekten enthalten sein. Server- und Site-Administratoren können übergeordnete Projekte zu einer Site hinzufügen oder daraus entfernen und veröffentlichte Inhalte von einem Projekt in ein anderes verschieben. Projektleiter mit entsprechenden Site-spezifischen Rollen können untergeordnete Projekte hinzufügen oder entfernen und Inhalte zwischen Projekten verschieben, auf die sie Projektleiterzugriff haben.

In diesem Artikel werden die Schritte zum Erstellen und Verschieben von Projekten beschrieben. Es wird empfohlen, sich auch mit den folgenden zugehörigen Inhalten vertraut zu machen:

- Informationen zu Projekten und dazu, wann oder warum sie verwendet werden sollten, finden Sie unter [Verwenden von Projekten zur Verwaltung des Zugriffs auf Inhalte](https://help.tableau.com/current/server-linux/de-de/projects.htm).
- Machen Sie sich vor der Erstellung von Projekthierarchien mit den Informationen unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm#projectpermissions) vertraut.
- Informationen dazu, welche Site-spezifischen Rollen den vollständigen Projektleiterzugriff zulassen, finden Sie unter [Verwaltung auf Projektebene](https://help.tableau.com/current/server-linux/de-de/projects.htm#project-admin).

## Hinzufügen eines übergeordneten oder untergeordneten (verschachtelten) Projekts

1. Wenn Sie als Administrator oder Projektleiter bei Tableau Server angemeldet sind, wählen Sie Durchsuchen aus und führen dann einen der folgenden Schritte aus:
    
    - Wählen Sie Neu > Projekt aus, um ein neues übergeordnetes Projekt zu erstellen (hierzu müssen Sie Administrator sein).
    - Navigieren Sie zu dem Projekt, in dem Sie ein untergeordnetes Projekt erstellen möchten, öffnen Sie es und wählen Sie Neu > Projekt aus. Wenn Sie nicht sicher sind, wo Sie das untergeordnete Projekt finden können, wählen Sie Alle Projekte aus dem Dropdown-Menü neben Durchsuchen oder verwenden Sie die Filter oben rechts.
2. Geben Sie einen Namen und eine Beschreibung für das Projekt ein, und klicken Sie dann auf Erstellen.
    
    ![Neuer Projektdialog mit Feldern für einen Projektnamen und eine Beschreibung.](/tableau/current/de-de/server-linux/de-de/Img/projects_new1.png)
    
    Sie können in die Projektbeschreibung Formatierungen und Hyperlinks aufnehmen. Wählen Sie die Option **Formatierungshinweise anzeigen** aus, um Informationen zur Syntax zu erhalten. Sie können auch [Hinzufügen eines Projektbilds](https://help.tableau.com/current/server-linux/de-de/custom_projectimage.htm).
    
    Fügen Sie bei der Eingabe einer Projektbeschreibung ein Leerzeichen zwischen Großbuchstaben sowie Klammern ein, um den darin enthaltenen Inhalt anzuzeigen, z. B. "PROJEKT (a)". Das Weglassen dieses Leerzeichens führt zu Anzeigeproblemen in der Projektbeschreibung.
    
    **Hinweis:** Die Projektbeschreibung können Sie auch später bearbeiten. Hierzu wählen Sie das Projekt aus, um es zu öffnen, klicken auf das Informationssymbol neben dem Projektnamen und klicken dann auf **Bearbeiten**.

## Verwenden des Projektbaums zum Navigieren in Projekten

Standardmäßig wird im Bereich „Erkunden“ ein Projektbaum angezeigt, der Ihnen die Navigation durch Ihre Projekte erleichtert. Über den Projektbaum können Sie innerhalb eines Projektordners nach Unterprojekten suchen. Sie können den Projektbaum auch für die Suche nach Projekten nutzen.  

![Der Projektbaum im Erkundungsbereich in Tableau Cloud.](/tableau/current/de-de/server-linux/de-de/Img/Cloud_ProjectTree.png)  

Sie können den Projektbaum aus- und einblenden, indem Sie im Erkundungsbereich auf das Projektbaumsymbol klicken.  
  
![Das Projektbaumsymbol im Erkundungsbereich in Tableau Cloud.](/tableau/current/de-de/server-linux/de-de/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Hinweis**: Um sicherzustellen, dass der Projektbaum sichtbar ist, achten Sie darauf, dass das Browserfenster mit der Seite „Erkunden“ mindestens 1441 Pixel breit ist. Wenn das Fenster schmaler als 1440 Pixel ist oder eine geringere Auflösung verwendet wird, wird der Projektbaum ausgeblendet.

## Verschieben eines Assets in ein anderes Projekt

1. Wählen Sie in der Spalte Name das Asset aus, das Sie verschieben möchten. Sie können die Filter oben rechts zum Suchen verwenden oder durch die Projekthierarchie navigieren.
2. Wählen Sie im Menü Aktionen (…) der Arbeitsmappe die Option Verschieben aus.
3. Wählen Sie das neue Projekt für die Arbeitsmappe aus, und klicken Sie dann auf Inhalt verschieben.
    
    ![](/tableau/current/de-de/server-linux/de-de/Img/projects_move_project.png)
    
    Beim Verschieben eines Projekts werden seine gesamten Assets verschoben, auch untergeordnete Projekte und deren Inhalte.

### Auswirkungen von Projektverschiebungen auf Berechtigungen

Wenn Sie ein Projekt verschieben, werden die Projektleiterberechtigungen an die neue Projektumgebung angepasst.

- Ist die Zielprojekthierarchie **gesperrt**, werden die vorherigen Projektleiterberechtigungen entfernt und neue Projektleiterberechtigungen entsprechend den Berechtigungen, die auf der übergeordneten Ebene der Zielhierarchie festgelegt wurden, zugewiesen.
- Ist die Zielprojekthierarchie **anpassbar**, werden vorherige implizit gewährte Projektleiterberechtigungen entfernt, explizit festgelegte Projektleiterberechtigungen beibehalten und neue Projektleiterberechtigungen entsprechend den Berechtigungen, die auf der übergeordneten Ebene der Zielhierarchie festgelegt wurden, zugewiesen.

Das Verschieben von Projekten und Assets kann sich auf die Berechtigungen auswirken. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm#moveproject).

## Löschen eines Projekts

Wenn Sie ein Projekt löschen, wird auch der gesamte Tableau-Inhalt des Projekts gelöscht. Wenn Sie ein Projekt, nicht aber dessen Inhalte löschen möchten, müssen Sie den Inhalt in ein anderes Projekt verschieben und dann das zuerst genannte Projekt löschen.

Externe Assets (z. B. Datenbanken oder Tabellen) werden nicht gelöscht, sondern in das Standardprojekt für externe Assets verschoben. (In Tableau Server 2022.3 und früher sind die Assets in zu finden Externe Vermögenswerte.)

**Wichtig**

- Sie können das Löschen eines Projekts nicht rückgängig machen.
- Wird ein Projekt gelöscht, werden alle darin befindlichen Tableau-Inhalte gelöscht, einschließlich untergeordneter Projekte und deren Inhalte, jedoch nicht externe Assets.
- Sie können das Standardprojekt oder das Standardprojekt für externe Assets nicht löschen.

Zum Löschen eines Projekts:

1. Wählen Sie im Abschnitt Durchsuchen das Projekt aus, das Sie entfernen möchten. Wenn Sie nicht sicher sind, wo Sie das Projekt finden können, wählen Sie Alle Projekte aus dem Dropdown-Menü neben Durchsuchen oder verwenden Sie die Filter oben rechts.
2. Wählen Sie im Menü Aktionen (…) des Projekts die Option Löschen aus.
3. Bestätigen Sie, dass Sie das Projekt löschen möchten.

## Anforderungen für das Verschieben von Assets

Das Verschieben eines Assets ist im Prinzip, als ob Sie es aus einem Projekt entfernen und in einem anderen veröffentlichen. Für Personen, die keine Administratoren sind, unterscheiden sich die erforderlichen Berechtigungen für das Quellprojekt von denen für das Zielprojekt.

### Erforderliche Site-Rolle

Um Assets verschieben zu können, müssen Benutzer über eine der folgenden Site-spezifischen Rollen verfügen:

- Serveradministrator (nur Tableau Server)
- Site-Administrator-Creator oder Site-Administrator-Explorer
- Creator oder Explorer (kann veröffentlichen)

Benutzer mit den Site-Rollen Serveradministrator oder Site-Administrator benötigen keine zusätzlichen Fähigkeiten.

### Erforderliche Berechtigungen für das Projekt, _in_ das Benutzer Inhalt verschieben

Benutzer ohne Administratorrechte müssen über die Berechtigung Veröffentlichen für das Zielprojekt verfügen.

### Erforderliche Berechtigungen für das Projekt, _aus_ dem Benutzer Inhalt verschieben

Benutzer ohne Administratorrechte müssen

- Projektbesitzer, Projektleiter oder Inhaltsbesitzer für das ursprüngliche Projekt sein
    
    OR
- Über die Berechtigungsfunktion Verschieben für den Inhalt (oder der Datenquellenbesitzer für Datenquellen sein) verfügen. Beim Verschieben einer Datenbank mit deren Tabellen muss der Benutzer über die Funktion zum Verschieben sowohl für die Datenbank _als auch_ für deren Tabellen verfügen.

Weitere Informationen finden Sie unter [Inhalt verschieben](https://help.tableau.com/current/server-linux/de-de/permissions.htm#MoveContent).