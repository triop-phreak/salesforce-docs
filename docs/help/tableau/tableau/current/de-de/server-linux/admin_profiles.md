---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc273644a5afa2173e39dc74c5de04b23da87b6be142595c74bc59fe1c94e5d1
title: Administratorprofile
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/admin_profiles.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/admin_profiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f8df72c7361f281e6d4c29a8eaf4c57e90a56e7b4f608a43bb7b22be754c901
description: Create admin profiles to grant users specific administrative capabilities without full content access.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Administratorprofile

Die Site-Rollen „Serveradministrator“ und „Site-Administrator“ gewähren Benutzern automatisch Berechtigungen für diverse administrative Einstellungen, aber auch für alle Inhalte.Dies bedeutet, dass, wenn ein Benutzer zu einem Administrator gemacht wird, sodass er der Site Benutzer hinzufügen oder Gruppen verwalten kann, er auch auf alle Inhalte der Site zugreifen kann.In vielen Umgebungen ist diese Art des Zugriffs nicht ideal.

Administratorprofile sind eine Möglichkeit, einem Benutzer einen bestimmten Satz an administrativen Fähigkeiten zu geben, ohne ihm universellen Zugriff auf Inhalte zu gewähren.Jedes Administratorprofil definiert einen bestimmten Satz von Fähigkeiten.Benutzer werden dann einem Profil zugewiesen und erhalten die Fähigkeit, diese Aufgaben auszuführen.

- Zu den Fähigkeiten von Administratorprofilen gehören Benutzerverwaltung und Gruppenverwaltung.Die Fähigkeit, Site-Einstellungen zu ändern, ist nicht enthalten.
- Administratorprofile werden von einem Tableau Server-Administrator erstellt und verwaltet.Site-Administratoren können autorisiert werden, Benutzer zu Profilen zuzuweisen, allerdings können Site-Administratoren Administratorprofile weder bearbeiten noch erstellen.
- Administratorprofile gewähren keinen Zugriff auf Inhalte.

## Erstellen eines Administratorprofils

Das Erstellen eines Administratorprofils besteht aus dem Einrichten der Profilfähigkeiten und dem Hinzufügen zu Sites.Nur ein Tableau Server-Administrator kann ein Administratorprofil erstellen.

### Öffnen der Seite „Administratorprofile“

1. Navigieren Sie als Tableau Server-Administrator zu Alle Sites, um auf Einstellungen auf Serverebene zuzugreifen.
    
    1. Öffnen Sie das Dropdown-Menü für die Site-Auswahl, und wählen Sie Alle Sites verwalten aus.
2. Wählen Sie im linken Bereich den Punkt Administratorprofile aus.

Alle vorhandenen Profile werden in der Liste „Administratorprofile“ angezeigt.In einem Bereich auf der rechten Seite werden Details zu dem ausgewählten Profil eingeblendet.Ein ausgewähltes Profil verfügt über drei Registerkarten: „Fähigkeiten“, „Sites“ und „Benutzer“.

- Die Registerkarte **Fähigkeiten** zeigt alle Fähigkeiten auf einen Blick an.
- Die Registerkarte „Sites“ zeigt an, auf welchen Sites das **Administratorprofil** vorhanden ist und wie viele Benutzer pro Site über das Profil verfügen.Fügen Sie das Profil über diese Registerkarte zu vorhandenen Sites hinzu.
- Die Registerkarte **Benutzer** zeigt an, welche Benutzer über das Profil verfügen.Diese Registerkarte ist für Audit-Zwecke nützlich, allerdings ist es nicht möglich, Benutzern von dieser Registerkarte aus ein Profil zuzuweisen.Die Profilzuweisung erfolgt auf der Seite „Benutzer“.

![Der Bildschirm „Administratorprofile“ mit einer Liste von vier Administratorprofilen, wobei eines dieser Profile ausgewählt ist, sodass seine Details eingeblendet werden](/tableau/current/de-de/server-linux/de-de/Img/admin_profiles.png)

### Erstellen eines neuen Administratorprofils

1. Klicken Sie auf die Schaltfläche Neues Administratorprofil.
2. Legen Sie einen Namen für das Profil fest.
    
    1. Dieser Name wird in einer Dropdown-Liste angezeigt, wenn das Profil Benutzern zugewiesen wird. Daher sollten Sie einen aussagekräftigen, aber kurzen Namen auswählen.
    2. Vermeiden Sie Namen, die möglicherweise Probleme verursachen können (z. B. Site-Rollen wie „Site-Admin Creator“.)
3. Wählen Sie aus, welche [Administratorprofil-Fähigkeiten](#capabilities) das Profil gewähren soll.
    
    1. Einige Fähigkeiten hängen von anderen Fähigkeiten ab.So ist beispielsweise die Fähigkeit „Benutzer anzeigen“ für die Fähigkeit „Neue Benutzer hinzufügen“ erforderlich.Der Hilfetext für jede Fähigkeit beschreibt alle Abhängigkeiten, die diese hat.
    2. Benutzer können höchstens ein Profil pro Site besitzen.
4. (Optional) Fügen Sie eine Beschreibung hinzu, die den Zweck des Administratorprofils beschreibt.
5. Klicken Sie auf die Schaltfläche Administratorprofil erstellen.

![Das Dialogfeld „Administratorprofile erstellen“ mit den Fähigkeiten für Benutzer- und Gruppenverwaltung](/tableau/current/de-de/server-linux/de-de/Img/admin_profiles_capabilities.png)

Das Profil ist jetzt auf dem Server vorhanden, aber noch auf keiner Site verfügbar.Der nächste Schritt besteht darin, das Profil zu einer Site hinzuzufügen und dann Benutzer hinzuzufügen.

### Hinzufügen des Profils zu einer Site

1. Wählen Sie das Profil in der Liste der Administratorprofile aus.
2. Wechseln Sie auf die Registerkarte Sites.
3. Klicken Sie auf die Schaltfläche Administratorprofil zu Site zuweisen.
4. Wählen Sie die Sites aus, auf denen das Profil verfügbar sein soll.

Der letzte Schritt besteht darin, das Profil zu Benutzern zuzuweisen.Da nur Serveradministratoren auf die Seite „Administratorprofile“ zugreifen können, wird dieser Schritt nicht auf der Seite „Administratorprofile“ ausgeführt.Stattdessen wird Benutzern auf der Seite „Benutzer“ ein Administratorprofil zugewiesen.

## Zuweisen eines Administratorprofils zu Benutzern

Um ein Administratorprofil zu erhalten, muss ein Benutzer über eine Site-Rolle vom Typ „Explorer“ oder „Creator“ verfügen.Benutzern kann nur ein Administratorprofil pro Site zugewiesen werden.

_Site- oder Serveradministrator_.Benutzern können Administratorprofile auf der Site-Ebene zugewiesen werden:

1. Wechseln Sie auf die Seite „Site-Benutzer“.
2. Öffnen Sie das Aktionsmenü (...) für den Benutzer.
3. Wählen Sie Site-Rolle… aus.
4. Verwenden Sie das Dropdown-Menü „Administratorprofil“, um ein Profil zuzuweisen.
    
    1. Wenn Sie ein Profil zuweisen möchten, das nicht in der Dropdown-Liste angezeigt wird, bitten Sie einen Serveradministrator, sich zu vergewissern, dass das Profil der Site hinzugefügt wurde.

![Das Dialogfeld „Site-Rolle“ mit Dropdown-Menüs für „Site-Rolle“ und „Administratorprofil“](/tableau/current/de-de/server-linux/de-de/Img/admin_profiles_siteroles.png)

_Nur Serveradministratoren_.Benutzern können Administratorprofile auf der Serverebene zugewiesen werden:

1. Wechseln Sie auf die Seite „Serverbenutzer“.
2. Öffnen Sie das Aktionsmenü (...) für den Benutzer.
3. Wählen Sie Site-Mitgliedschaft… aus.
4. Verwenden Sie für jede Site, zu der der Benutzer gehört, das Dropdown-Menü „Administratorprofil“, um ihm ein Profil zuzuweisen.
    
    1. Das Dropdown-Menü von jeder Site zeigt Profile an, die dieser Site hinzugefügt wurden.Wenn Sie ein Profil zuweisen möchten, das nicht in der Dropdown-Liste für diese Site enthalten ist, gehen Sie zurück zum Abschnitt [Hinzufügen des Profils zu einer Site](#addtosite) und stellen Sie sicher, dass das Profil zu dieser Site hinzugefügt wurde.

## Verwalten von Administratorprofilen

Um ein Administratorprofil zu verwalten, wechseln Sie auf die Seite „Administratorprofile“.(„Alle Sites“ > „Administratorprofile“ im linken Bereich).Von dort aus können Sie:

- Ein Administratorprofil bearbeiten, indem Sie das Aktionsmenü (...) für das Profil öffnen und Profil bearbeiten auswählen.
- Ein Administratorprofil löschen, indem Sie das Aktionsmenü (...) für das Profil öffnen und Profil löschenauswählen.
- Ein Profil aus einer Site entfernen, indem Sie das Profil auswählen und in dessen Registerkarte „Sites“ wechseln.Öffnen Sie das Aktionsmenü (...) für eine Site, und wählen Sie Aus Site entfernen aus.
    
    - Wenn diesem Profil auf dieser Site Benutzer zugewiesen sind, verlieren diese ihre Administratorfähigkeiten.

## Administratorprofil-Fähigkeiten

Im Gegensatz zu Gruppen, die in Kombination ausgewertet werden, um [effektive Berechtigungen](https://help.tableau.com/current/server/de-de/permission_effective.htm#evaluate-permission-rules) zu ermitteln, definiert ein einzelnes Administratorprofil, was ein Benutzer mit diesem Profil tun kann und was nicht. Richten Sie jedes Administratorprofil so ein, dass genau beschrieben wird, über welche Fähigkeiten ein Benutzer mit diesem Profil verfügt.

### Benutzerverwaltung

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Fähigkeit</td><td style="font-weight: bold;">Definition</td><td style="font-weight: bold;">Hinweise</td></tr><tr><td>Neue Benutzer hinzufügen</td><td>Erstellen und Hinzufügen neuer Benutzer zu der Site</td><td>Damit es möglich ist, Benutzer via Import eines Datei-Uploads hinzuzufügen, muss das Administratorprofil neben „Neue Benutzer hinzufügen“ auch über die Fähigkeit „Benutzereinstellungen verwalten“ verfügen.</td></tr><tr><td>Benutzereinstellungen verwalten</td><td>Zuweisen von Site-Rollen und Verwalten von Benutzereinstellungen</td><td>Zu Benutzereinstellungen gehören „Gebietsschema“, „E-Mail-Adresse“, „Kennwort-Aktualisierung erzwingen“ usw.Muss möglicherweise für mehrere Sites gewährt werden.*</td></tr><tr><td>Benutzer anzeigen</td><td>Sehen können, welche Benutzer auf der Site vorhanden sind</td><td>Die Fähigkeit „Benutzer anzeigen“ ist für alle anderen Benutzerverwaltungsfähigkeiten in der Benutzeroberfläche erforderlich.</td></tr><tr><td>Benutzer löschen</td><td>Dauerhaftes Entfernen von Benutzern</td><td>&nbsp;</td></tr></tbody></table>

\* Wenn ein Endbenutzer über Zugriff auf mehrere Sites verfügt, werden einige seiner Benutzereinstellungen (z. B. „E-Mail-Adresse“) Site-übergreifend geteilt.Damit ein Benutzer mit einem Administratorprofil diese Einstellungen verwalten kann, muss ihm die Funktion _Benutzereinstellungen verwalten_ auf jeder Site gewährt werden, auf der sich der Endbenutzer befindet.

Beispiel: Der Benutzer „Oscar“ ist Viewer für Site A und Site B. Der Benutzer „Uma“ ist ein Benutzer mit einem Administratorprofil, das _Benutzereinstellungen verwalten_ für Site A enthält. Uma kann daher die E-Mail-Adresse von Oscar nicht verwalten – auch nicht auf Site A –, es sei denn, Uma erhält ein Administratorprofil für Site B, das die Fähigkeit _Benutzereinstellungen verwalten_ enthält.

### Gruppenverwaltung

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Fähigkeit</td><td style="font-weight: bold;">Definition</td><td style="font-weight: bold;">Hinweise</td></tr><tr><td>Neue Gruppen erstellen</td><td>Erstellen von Gruppen mit und ohne Gewährung einer Rolle beim Anmeldevorgang</td><td>&nbsp;</td></tr><tr><td>Gruppen anzeigen</td><td>Sehen können, was für Gruppen auf der Site vorhanden sind</td><td>Die Fähigkeit „Gruppen anzeigen“ ist für alle anderen Gruppenverwaltungsfähigkeiten in der Benutzeroberfläche erforderlich.</td></tr><tr><td>Gruppendetails bearbeiten</td><td>Ändern der Gruppennamen und des Status „Rolle beim Anmelden gewähren“</td><td>&nbsp;</td></tr><tr><td>Benutzer zu Gruppen hinzufügen</td><td>Verwalten der Gruppenmitgliedschaft</td><td>Nur Benutzer mit einer Site-Rolle vom Typ „Administrator“ können einem anderen Benutzer eine Administrator-Site-Rolle zuweisen.</td></tr><tr><td>Gruppen löschen</td><td>Dauerhaftes Entfernen von Gruppen</td><td>&nbsp;</td></tr></tbody></table>