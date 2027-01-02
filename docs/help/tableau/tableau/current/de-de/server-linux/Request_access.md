---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77eb0a3e299ad411487456a177acf2530bdc8f9a321a0867384593806b1d4543
title: Anfordern des Zugriffs auf Inhalte und Projekte durch Benutzer
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/Request_access.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/Request_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1470753a56d2f3e6a568d4366a51b8a99f2268fe1f87073b89d0b554230d6697
description: Let site users request access to content and projects they don't have permission for.
---
[Zum Hauptinhalt springen](#main-content)

# Anfordern des Zugriffs auf Inhalte durch Site-Benutzer

Berechtigungen legen fest, ob ein Benutzer über Anzeigezugriff auf eine Arbeitsmappe, eine Datenquelle oder andere Inhalte in einem Projekt verfügt. Wenn ein Benutzer auf einen Inhalt oder ein Projekt klickt, auf das er keinen Zugriff hat, kann er eine Zugriffsanfrage an den Besitzer senden, der die Berechtigungen für diesen Inhalt steuert.

![Das Dialogfeld "Zugriff anfordern"](/tableau/current/de-de/server-linux/de-de/Img/request_access.png)

Wenn jemand Zugriff anfordert, erhält der Besitzer, der Berechtigungen für diesen Inhalt (entweder auf Projekt- oder auf Arbeitsmappenebene) steuert, eine E-Mail mit dem Namen und der E-Mail-Adresse der anfordernden Person, dem betreffenden Inhalt oder Projekt sowie einem Link, um Zugriff auf den Inhalt zu gewähren. In Tableau Server 2022.3 (und früher) erhält der Besitzer einen Link zu dem Inhalt, um Berechtigungen zu verwalten, anstatt eines Links, um direkt Zugriff zu gewähren.

1. Wählen Sie in der E-Mail-Benachrichtigung Zugriff gewähren aus.
2. Wählen Sie in dem daraufhin angezeigten Dialogfeld die Option Zugriff gewähren aus, um die Vorlage für Anzeigeberechtigungen zu erteilen. Um andere Berechtigungen als die Ansichtsvorlage zu erteilen, wählen Sie Berechtigungen verwalten aus.
    
    ![Das Dialogfeld "Zugriff gewähren"](/tableau/current/de-de/server-linux/de-de/Img/grant_access.png)

Wenn ein Benutzer Zugriff auf eine Arbeitsmappe anfordert und Inhaltsberechtigungen für das Projekt gesperrt sind, erhält der Projektbesitzer die Anforderung. Wenn ein Benutzer Zugriff auf eine Arbeitsmappe anfordert und Projektberechtigungen vom Arbeitsmappenbesitzer verwaltet werden, erhält der Arbeitsmappenbesitzer die Anforderung.

Nachdem die Berechtigung erteilt wurde, kann der Besitzer die anfordernde Person per E-Mail darüber informieren, dass er über die Funktion "Ansicht" für das Projekt oder die Arbeitsmappe verfügt.

## Standardeinstellungen

Die Einstellung "Zugriff anfordern" ist standardmäßig auf einer neuen Site aktiviert. So aktivieren Sie die Einstellung, wenn sie deaktiviert wurde:

1. Wechseln Sie zur Registerkarte "Allgemein" auf der Seite "Einstellungen" für Ihre Site.
    - Wenn Sie über eine einzelne Site verfügen, klicken Sie im seitlichen Navigationsbereich auf Einstellungen und Allgemein.
    - Wenn Sie über mehrere Sites verfügen, wählen Sie die zu konfigurierende Site aus und klicken Sie auf Einstellungen und Allgemein.
2. Scrollen Sie auf der Registerkarte "Allgemein" nach unten zu "Zugriff anfordern", und wählen Sie Lassen Sie Benutzer den Zugriff auf Projekte, Arbeitsmappen und Ansichten anfordern aus.
3. Klicken Sie auf Speichern.

## Konfigurieren der Projektberechtigungen

Sie können steuern, wer die Zugriffsanforderung erhält, indem Sie die Inhaltsberechtigungen des Projekts anpassen. Sind Inhaltsberechtigungen:

- Für das Projekt gesperrt: Erhält der Projektbesitzer die Anforderung.
- Anpassbar: Erhält der Arbeitsmappenbesitzer die Anforderung.

Informationen zum Verwalten des Inhaltszugriffs mithilfe von Projekten finden Sie unter [Verwenden von Projekten zur Verwaltung des Zugriffs auf Inhalte](https://help.tableau.com/current/server-linux/de-de/projects.htm) und [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm#lock-project-permissions).

Weitere Informationen dazu, wie Berechtigungsregeln ausgewertet werden, finden Sie unter "[Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm#evaluate-permission-rules): Berechtigungsregeln auswerten".

## Ändern der Projektberechtigungen

_Für Administratoren und Projektleiter_

Berechtigungen können auf Projektebene sowohl für das Projekt selbst als auch für alle Inhalte des Projekts festgelegt werden. Wenn beispielsweise Arbeitsmappenberechtigungen auf Projektebene konfiguriert werden, erben alle Arbeitsmappen, die in diesem Projekt veröffentlicht werden, diese Standardberechtigungen. Benutzer mit der Creator können jedoch die Berechtigungen während der Veröffentlichung ändern, oder bestimmte Benutzer können die Berechtigungen für veröffentlichte Inhalte ändern. Um die auf Projektebene festgelegten Berechtigungen durchzusetzen, können die **Inhaltsberechtigungen** für das Projekt gesperrt werden. Weitere Informationen finden Sie unter [Sperren von Assetberechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions_projects.htm#LockProject).

So legen Sie Berechtigungen auf Projektebene fest:

1. Navigieren Sie zum Projekt.
2. Öffnen Sie das Menü "Aktionen (...)" und klicken Sie auf **Berechtigungen**. Das Dialogfeld "Berechtigungen" wird geöffnet.

Dieses Dialogfeld hat zwei Hauptbereiche: oben die Berechtigungsregeln und unten das Raster effektiver Berechtigungen. Verwenden Sie die Registerkarten, um zwischen den Inhaltstypen zu navigieren.

![Fenster der Projektberechtigungen mit hervorgehobener Gruppenzeile.](/tableau/current/de-de/server-linux/de-de/Img/perms_projectwrkbkperms.png)

Wenn eine Zeile oben ausgewählt ist, wird das Raster effektiver Berechtigungen ausgefüllt. Verwenden Sie dies zur Überprüfung der Berechtigungen. Wenn Sie mit dem Mauszeiger über ein Berechtigungsindikator fahren, erhalten Sie Informationen darüber, warum die Berechtigung für diesen bestimmten Benutzer gewährt oder verweigert wird.

6. Um eine bestehende Berechtigungsregel zu ändern, wählen Sie die Regel aus und klicken Sie auf die Fähigkeitsfelder, um zwischen gewährt/verweigert/nicht angegeben zu wechseln.
7. So erstellen Sie eine neue Regel:
    1. Wählen Sie \+ Gruppen-/Benutzerregel hinzufügen aus.
    2. Wählen Sie eine Gruppe oder einen Benutzer aus dem Dropdown-Feld aus. Dadurch wird eine Zeile erstellt, in der Sie die Berechtigungsregel konfigurieren können.
8. Wählen Sie in der Zeile für die Erlaubnisregel
    1. eine vorhandene Erlaubnisrollenvorlage aus der Dropdown-Box für jeden Inhaltstyp-Tab aus.
    
    ![Fenster der Berechtigungsregeln mit der im Menü „Benutzerdefinierte Vorlage“ ausgewählten Option „Erkunden“.](/tableau/current/de-de/server-linux/de-de/Img/perms_projwkbk_templates.png)
    
    3. Oder erstellen Sie eine benutzerdefinierte Regel, indem Sie zur Registerkarte eines Inhaltstyps navigieren und auf die Funktionen klicken. Ein Klick setzt die Berechtigung auf **Zulässig**, zwei Klicks auf **Verweigert** und ein dritter Klick löscht die Auswahl (**Keine Angabe**).
9. Wenn Sie fertig sind, klicken Sie auf **Speichern**.

## Ändern von Inhaltsberechtigungen.

_Für Administratoren, Projektleiter und Inhaltseigentümer_

Wenn Projektberechtigungen anpassbar sind, können Berechtigungen für einzelne Inhalte geändert werden.

> [!WARNING]
> 
> **Warnung**: Tableau empfiehlt, Berechtigungen für das Projekt zu sperren. Diese Schritte sind nur für Inhalte in Projekten relevant, in denen Berechtigungen anpassbar sind.

### Festlegen von Berechtigungen für Inhalte

1. Navigieren Sie zum Inhalt (Arbeitsmappe, Datenquelle, Schema, Datenrolle).
2. Öffnen Sie das Menü "Aktionen (...)" und klicken Sie auf **Berechtigungen**. Das Dialogfeld "Berechtigungen" wird geöffnet.

Dieses Dialogfeld hat zwei Hauptbereiche: oben die Berechtigungsregeln und unten das Raster effektiver Berechtigungen.

![Tabelle mit Benutzerberechtigungen und Site-Rollen.](/tableau/current/de-de/server-linux/de-de/Img/perms_workbook_siteroles.png)

Wenn eine Zeile oben ausgewählt ist, wird das Raster effektiver Berechtigungen ausgefüllt. Verwenden Sie dies zur Überprüfung der Berechtigungen. Wenn Sie mit dem Mauszeiger über ein Berechtigungsquadrat fahren, erhalten Sie Informationen darüber, warum die Berechtigung für diesen bestimmten Benutzer gewährt oder verweigert wird.

6. Um eine bestehende Berechtigungsregel zu ändern, öffnen Sie das Menü "Aktionen (...)" für die entsprechende Zeile und klicken Sie auf **Bearbeiten**.
7. So erstellen Sie eine neue Regel:
    1. Wählen Sie + Benutzer- oder Gruppenregel hinzufügen aus.
    2. Verwenden Sie ggf. das Dropdown-Feld auf der rechten Seite, um zwischen Gruppen und Benutzern zu wechseln.
    3. Wählen Sie eine Gruppe oder einen Benutzer aus dem Dropdown-Feld aus. Dadurch wird eine Zeile erstellt, in der Sie die Berechtigungsregel konfigurieren können.
8. Wählen Sie in der Zeile für die Berechtigungsregel eine vorhandene Berechtigungsrollenvorlage aus dem Dropdown-Feld aus oder erstellen Sie eine benutzerdefinierte Regel, indem Sie auf die Berechtigungen klicken.

Ein Klick setzt die Berechtigung auf **Zulässig**, zwei Klicks auf **Verweigert** und ein dritter Klick löscht die Auswahl (**Keine Angabe**).

10. Wenn Sie fertig sind, klicken Sie auf **Speichern**.

### Festlegen von Berechtigungen für eine Ansicht

In einigen Situationen kann es sinnvoll sein, Berechtigungen für eine Ansicht und unabhängig von der Arbeitsmappe festzulegen, die sie enthält. Um Berechtigungen für eine veröffentlichte Ansicht festzulegen, navigieren Sie zu der Ansicht innerhalb einer veröffentlichten Arbeitsmappe und befolgen Sie die obigen Schritte.

> [!WARNING]
> 
> **Warnung**: Es ist zwar möglich, innerhalb einer Arbeitsmappe Berechtigungen auf Ansichtsebene festzulegen, wir empfehlen jedoch dringend, die Berechtigungen so weit wie möglich auf Ebene des Projekts (oder der Arbeitsmappe) zu verwalten. Damit Ansichten Berechtigungen erben können, muss das Projekt gesperrt oder die Arbeitsmappe mit **Blätter als Registerkarten anzeigen** veröffentlicht werden. Weitere Informationen finden Sie unter [Anfordern des Zugriffs auf Inhalte durch Site-Benutzer](#sheettabs).