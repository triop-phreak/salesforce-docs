---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55657c43348da73954616b966e1881b3f9d57da50fcfbd4006b4f1f988f9972c
title: Arbeiten mit Gruppensätzen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/group_sets.md
canonical_url: https://help.tableau.com/current/online/de-de/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b25f6ed53cd9b7f33906787bcbcc898a1ef9b15d0bdbf948123fc4ed6677abe9
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[Zum Hauptinhalt springen](#main-content)

# Arbeiten mit Gruppensätzen

Ab der Version vom Juni 2024 (Tableau 2024.2) können Sie mithilfe von Gruppensätzen einen Container für Ihre Gruppen erstellen. Ein Gruppensatz kann eine oder mehrere Gruppen enthalten und zum Anwenden detaillierterer Regeln für Inhaltsberechtigungen verwendet werden. Wenn Funktionen basierend auf einem Gruppensatz aktiviert werden, müssen Benutzer in den zum Gruppensatz gehörigen Gruppen Mitglieder aller Gruppen sein, damit die Funktion ausgewertet werden kann. Auf diese Weise erzwingen Gruppensätze die UND-Logik.

**Vorteile von Gruppensätzen:**

- Sie können synchronisierte Gruppen mit lokalen Gruppen in Berechtigungsregeln beliebig mischen und so dynamischere Zugriffskontrollszenarien entwickeln.
- Verwenden Sie in Berechtigungsregeln für Gruppen die UND-Logik. Dies kann in einigen Szenarien die Zugriffskontrolle vereinfachen.

**Hinweise:**

- Gruppensatz-Berechtigungsregeln werden hinter Benutzer- und Gruppenregeln ausgewertet. Weitere Informationen zu diesen Regeln finden Sie unter [Berechtigungsregeln auswerten](https://help.tableau.com/current/online/de-de/permission_effective.htm#EvaluatePermRules).
- Gruppensätze können nur von Site-Administratoren erstellt werden.
- Gruppensätze dürfen nicht als eine Gruppe von Gruppen verwendet werden.

## Aktivieren von Gruppensätzen

Bevor Gruppensätze für Berechtigungen verwendet werden können, müssen Gruppensatzeinstellungen aktiviert werden.

1. Melden Sie sich in Tableau Cloud als Site-Administrator an.
2. Navigieren Sie zur Seite Einstellungen.
3. Wählen Sie im Abschnitt „Gruppensätze“ das Kontrollkästchen Gruppensätze erlauben aus.
    
    ![](/tableau/current/de-de/online/de-de/Img/abac_groupset_setting.png)

Nach der Aktivierung von Gruppensätzen wird im Navigationsbereich eine spezielle Seite Gruppensätze angezeigt.

## Erstellen von Gruppensätzen

Um einen Gruppensatz zu erstellen, navigieren Sie zur Seite „Gruppensätze“, und erstellen Sie einen Gruppensatz so, wie Sie eine Gruppe erstellen würden.

1. Melden Sie sich in Tableau Cloud als Site-Administrator an.
2. Navigieren Sie zur Seite „Gruppensätze“, und klicken Sie auf die Schaltfläche für Neue Gruppensätze.
3. Geben Sie einen Namen für den Gruppensatz ein, und klicken Sie auf Erstellen:
    
    ![](/tableau/current/de-de/online/de-de/Img/abac_groupset_create.png)
4. Klicken Sie in der Gruppensatz-Tabelle auf den Namen des soeben erstellten Gruppensatzes und dann auf die Schaltfläche Gruppen hinzufügen.
5. Wählen Sie aus der Liste der verfügbaren Gruppen die Gruppen aus, die Sie dem Gruppensatz hinzufügen möchten, und klicken Sie auf die Schaltfläche Hinzufügen.
    
    ![](/tableau/current/de-de/online/de-de/Img/abac_groupset_add_groups.png)

## Auswählen von Berechtigungen für Gruppensätze

Um Gruppensätze zu verwenden, fügen Sie als Site-Administrator, Projektleiter oder Inhaltseigentümer die Berechtigungen des Inhalts hinzu oder bearbeiten Sie sie für die Verwendung des Gruppensatzes.

Beispiel: Sie sind der Eigentümer der Arbeitsmappe „Batters“ (Schlagmänner). Um Berechtigungen basierend auf dem Gruppensatz anzuwenden, gehen Sie wie folgt vor:

1. Gehen Sie zur Arbeitsmappe und wählen Sie aus dem Aktionsmenü Berechtigungen aus.
2. Klicken Sie im Dialogfeld „Berechtigungen“ auf die Schaltfläche Gruppen-/Benutzerregel hinzufügen und führen Sie die folgenden Schritte aus:
    1. Geben Sie im Textfeld den Gruppensatznamen ein (z. B. „Alle Auftragnehmer“).
    2. Wählen Sie in der Vorlage die gewünschten Funktionen aus.
    3. Klicken Sie auf Speichern.
        
        ![](/tableau/current/de-de/online/de-de/Img/abac_groupset_permissions.png)

Wenn Berechtigungen mithilfe des Gruppensatzmodells angewendet werden, erstellen Sie dadurch Berechtigungen, die sich auf Benutzer auswirken, welche Mitglied in _allen_ Gruppen im Gruppensatz sind.

Sie können beispielsweise je nach der regionalen Gruppenzugehörigkeit eines Benutzers den Zugriff auf unterschiedliche Ansichten der Arbeitsmappe einschränken: Angenommen, Sie haben Benutzer, die Auftragnehmer, Auftragnehmermanager, Vollzeitmitarbeiter und Vollzeitmanager sind und auf diese Arbeitsmappenansichten zugreifen.

Gruppen mit Standardberechtigung zum Anzeigen der Arbeitsmappe sind: Alle, Nord, Süd, Ost, West, Vollzeit und Manager.

- Für die detaillierte Ansicht „Region Nord“:
    
    - Berechtigungen basieren auf dem Gruppensatz: Region Nord
    - Gruppen im Gruppensatz: Vollzeit, Nord
    
    Ergebnis: Nur Vollzeitbeschäftigte und Vollzeitmanager im Norden können die Daten in der Detailansicht der Region Nord sehen.
- Für die detaillierte Ansicht „Alle Regionen“:
    
    - Der Gruppensatz heißt „Manager“
    - Gruppen im Gruppensatz: Alle, Manager
    
    Ergebnis: Nur Vertragsmanager und Vollzeitmanager können die Daten in der detaillierten Ansicht „Alle Regionen“ sehen.

Weitere Informationen zu Berechtigungen finden Sie unter [Konfigurieren von Projekten, Gruppen und Berechtigungen für den verwalteten Self-Service](https://help.tableau.com/current/online/de-de/projects_data_gov.htm).