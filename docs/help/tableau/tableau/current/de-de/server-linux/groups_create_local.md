---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36f8e13044d843b1500ef0aa5162458ce4e0ad82c4d9dc003fb0335553dd6328
title: Erstellen einer lokalen Gruppe
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/groups_create_local.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/groups_create_local.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40d05ae813df8b16f84e503b9e6a9d2f24096bf8728b5d62aa03c07bd267f32d
description: Create a local group and optionally grant a minimum site role on sign in.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer lokalen Gruppe

Lokale Gruppen werden mithilfe des internen Benutzerverwaltungssystems Tableau Server erstellt. Nachdem Sie eine Gruppe erstellt haben, können Sie Benutzer hinzufügen und entfernen sowie eine Site-Mindestrolle festlegen, die Benutzern in der Gruppe gewährt werden soll, wenn sie sich anmelden.

1. Klicken Sie auf einer Site auf **Gruppen** und dann auf Lokale Gruppe.
    
    ![Dialogfeld zum Erstellen einer neuen lokalen oder Active Directory-Gruppe.](/tableau/current/de-de/server-linux/de-de/Img/grantrole_atgroup.png)
2. Geben Sie einen Namen für die Gruppe an.
3. Um eine Site-Mindestrolle für die Gruppe festzulegen, wählen Sie Site-Rolle bei Anmeldung gewähren aus, und wählen Sie eine Site-Mindestrolle aus der Dropdownliste aus.
    
    ![Neues Formular zur Erstellung lokaler Gruppen.](/tableau/current/de-de/server-linux/de-de/Img/grant_localgroup.png)
4. Klicken Sie auf Erstellen.

## Dynamische Gruppenmitgliedschaft mithilfe von Assertionen

Ab Tableau Server 2024.2 können Sie die Gruppenmitgliedschaft dynamisch über Assertionen steuern, wenn Sie die SAML-Authentifizierung konfiguriert haben oder mit Tableau verbundene Apps zum Einbetten von Workflows verwenden. Wenn dies konfiguriert ist, empfängt Tableau zur Laufzeit während der Benutzerauthentifizierung die Assertion und wertet dann die Mitgliedschaft in Gruppen und damit den Inhalt aus, dessen Berechtigungen von diesen Gruppen abhängen. Benutzer werden anhand der Assertion einer Gruppe zugewiesen, und die Mitgliedschaft gilt nur, während die Benutzer angemeldet sind.

Der Prozess zur dynamischen Steuerung der Gruppenmitgliedschaft durch Assertionen erfordert 1) die Aktivierung der Einstellung und 2) die Sicherstellung, dass die Ansprüche auf Gruppenmitgliedschaft in den Assertionen enthalten sind.

**Hinweis:** Benutzer, die dynamisch über Assertionen hinzugefügt wurden, werden in Tableau Server nicht als Benutzer angezeigt.

### Schritt 1: Schalten Sie die Einstellung ein

Diese Funktion hat zwei Einstellungen: eine serverweite Einstellung und eine Einstellung auf Site-Ebene. Die Einstellung auf Site-Ebene kann nur aktiviert werden, wenn zuerst die serverweite Einstellung aktiviert wurde. Erwägen Sie das Aktivieren der Einstellung auf Site-Ebene, wenn Sie Site-SAML oder verbundene Apps konfiguriert haben.

Aus Sicherheitsgründen wird die Gruppenmitgliedschaft in einem Authentifizierungsworkflow nur überprüft, wenn die Einstellung aktiviert ist.

1. Melden Sie sich bei Tableau Cloud an, und navigieren Sie zur Seite Einstellungen.
    
    **Hinweis:** Navigieren Sie bei einem Multi-Site-Server für alle Sites zur Seite Einstellungen.
2. Markieren Sie unter der Überschrift „Assertionen zur Gruppenmitgliedschaft“ das Kontrollkästchen Gruppen-Assertionen erlauben, die Gruppenmitgliedschaft durch SAML- oder JWT-Assertionen zu ermöglichen.
    
    ![](/tableau/current/de-de/server-linux/de-de/Img/abac_assertions_setting_server.png)
3. (Optional) Wenn Site-SAML oder verbundene Apps auf Site-Ebene konfiguriert sind, gehen Sie wie folgt vor:
    
    1. Navigieren Sie zur Site, gehen Sie zur Seite „Einstellungen“, und markieren Sie dann unter der Überschrift „Assertionen zur Gruppenmitgliedschaft“ das Kontrollkästchen Gruppen-Assertions erlauben, um die Gruppenmitgliedschaft durch SAML- oder JWT-Assertions zu aktivieren.
    2. Markieren Sie das Kontrollkästchen für den entsprechenden Assertionstyp, um ihn zu aktivieren.

Weitere Informationen zu den Einstellungen finden Sie in einem der folgenden Themen:

- Serverweit - [Servereinstellungen (Allgemein und Anpassung)](https://help.tableau.com/current/server-linux/de-de/maintenance_set.htm)
- Auf Site-Ebene - [Referenz für Site-Einstellungen](https://help.tableau.com/current/server-linux/de-de/sites_add.htm)

### Schritt 2: Sicherstellen, dass Gruppenmitgliedschaftsansprüche in der Assertion enthalten sind

Um die Gruppenmitgliedschaft anzugeben, müssen zwei benutzerdefinierte Gruppenmitgliedschaftsansprüche in die jeweilige SAML-, OIDC- oder JWT-Assertion aufgenommen werden. Die beiden benutzerdefinierten Ansprüche zur Gruppenmitgliedschaft sind:

- Gruppe: `https://tableau.com/groups`
- Gruppennamen: Diese Namen sollten genau mit den lokalen Gruppennamen in Tableau Server übereinstimmen.

Beispiele für Assertionen finden Sie in einem der folgenden Abschnitte:

- [Dynamische Gruppenmitgliedschaft mithilfe von SAML-Assertionen](https://help.tableau.com/current/server-linux/de-de/saml_requ.htm#assertions)
- Verbundene Apps – direktes Vertrauen: [Beispiel-JWTs](https://help.tableau.com/current/server-linux/de-de/connected_apps_direct.htm#example)