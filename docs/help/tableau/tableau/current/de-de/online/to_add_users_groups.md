---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0570977b5306961d7846cb5c261bedc786f00c754bd500495c0a7d876bae6a82
title: Erstellen einer Gruppe und Hinzufügen von Benutzern zu dieser Gruppe
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/de-de/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 586ce385e44005b2df99c1f77294310fcce442a80ebcebbc52005389aa611d7e
description: Create a group and add users to it on Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer Gruppe und Hinzufügen von Benutzern zu dieser Gruppe

Als Site-Administrator können Sie Tableau Cloud\-Benutzer in Gruppen unterteilen und sich so bei einer größeren Anzahl von Benutzern die Verwaltung erleichtern. Gruppen können auch von Benutzern (wie Site-Administratoren, Projektbesitzer und Inhaltseigentümer) verwendet werden, um Berechtigungsregeln für Tableau-Inhalte anzuwenden.

Benutzer können mehreren Gruppen angehören.

## Erstellen einer Gruppe

1. Klicken Sie in einer Site auf **Gruppen** und dann auf Neue Gruppe.
2. Geben Sie einen Namen für die Gruppe an.
    
    ![Neues Gruppenformular mit Optionen für Gruppennamen, On-Demand-Zugriff und lizenzierte Benutzer.](/tableau/current/de-de/online/de-de/Img/online_new_group.png)
3. Optional können Sie einen oder beide der folgenden Schritte ausführen:
    
    1. Wenn Ihre Site mit dem nutzungsbasierten Modell ["Eingebettete Analytics"](https://help.tableau.com/current/online/de-de/license_product_keys.htm#embedding) lizenziert ist, aktivieren Sie das Kontrollkästchen On-Demand-Zugriff zulassen, um die On-Demand-Zugriffsfunktion zum Einbetten von Workflows zu aktivieren.
        
        Weitere Informationen finden Sie unter [On-Demand-Zugriff über verbundene Apps mit direkter Vertrauenswürdigkeit](https://help.tableau.com/current/online/de-de/connected_apps_direct.htm#ondemand) oder [On-Demand-Zugriff über verbundene Apps mit OAuth 2.0-Vertrauen](https://help.tableau.com/current/online/de-de/connected_apps_eas.htm#ondemand).
    2. Wählen Sie Rolle beim Anmelden gewähren aus, und wählen Sie eine minimale Site-Rolle für die Gruppe aus. Weitere Informationen finden Sie unter [Lizenz beim Anmelden gewähren](https://help.tableau.com/current/online/de-de/grant_role.htm).
4. Klicken Sie auf Erstellen.

**Hinweis:** Jeder Benutzer (außer Benutzern mit On-Demand-Zugriff), der einer Tableau Cloud-Site hinzugefügt wird, wird automatisch Mitglied der Gruppe Alle Benutzer. Die Gruppe "Alle Benutzer" ist standardmäßig in jeder Site vorhanden. Sie können diese Gruppe nicht löschen, aber Sie können Berechtigungen dafür festlegen.

## Hinzufügen von Benutzern zu einer Gruppe (Seite Benutzer)

- Klicken Sie in einer Site auf Benutzer.
- Wählen Sie die Benutzer aus, die Sie der Gruppe hinzufügen möchten, und klicken Sie auf Aktionen > Gruppenmitgliedschaft.
    
    ![Eine Benutzerliste mit Anzeigenamen, von denen zwei als Teil einer Gruppenaktion ausgewählt sind.](/tableau/current/de-de/online/de-de/Img/users7.png)
- Wählen Sie die Gruppen aus und klicken Sie dann auf Speichern.

## Hinzufügen von Benutzern zu einer Gruppe (Seite Gruppe)

- Klicken Sie im linken Navigationsbereich auf **Gruppen** und klicken Sie dann auf den Namen der Gruppe.
- Klicken Sie auf der Seite der Gruppe auf **Benutzer hinzufügen**.
    
    ![Gruppenseite mit der Schaltfläche „Benutzer hinzufügen“.](/tableau/current/de-de/online/de-de/Img/groups_addusers.png)
- Wählen Sie die hinzuzufügenden Benutzer aus, und klicken Sie dann auf **Benutzer hinzufügen**.

![Bildschirm „Benutzer hinzufügen“ mit einem Kontrollkästchen vor jedem Benutzernamen.](/tableau/current/de-de/online/de-de/Img/groups_addusers2.png)

## Dynamische Gruppenmitgliedschaft mithilfe von Assertionen

Ab Juni 2024 (Tableau 2024.2) können Sie die Gruppenmitgliedschaft dynamisch über Assertionen steuern, wenn Sie die OIDC- oder SAML-Authentifizierung konfiguriert haben oder mit Tableau verbundene Apps oder Unified Access Tokens (UATs) zum Einbetten von Workflows verwenden. Wenn dies konfiguriert ist, empfängt Tableau zur Laufzeit während der Benutzerauthentifizierung die Assertion und wertet dann die Mitgliedschaft in Gruppen und damit den Inhalt aus, dessen Berechtigungen von diesen Gruppen abhängen. Benutzer werden anhand der Assertion einer Gruppe zugewiesen, und die Mitgliedschaft gilt nur, während die Benutzer angemeldet sind.

Der Prozess zur dynamischen Steuerung der Gruppenmitgliedschaft durch Assertionen erfordert 1) die Aktivierung der Einstellung und 2) die Sicherstellung, dass die Ansprüche auf Gruppenmitgliedschaft in den Assertionen enthalten sind.

**Hinweis:** Benutzer, die dynamisch über Assertionen hinzugefügt wurden, werden in Tableau Cloud nicht als Benutzer angezeigt.

### Schritt 1: Schalten Sie die Einstellung ein

Aus Sicherheitsgründen wird die Gruppenmitgliedschaft in einem Authentifizierungsworkflow nur überprüft, wenn die Site-Einstellung aktiviert ist.

1. Melden Sie sich bei Tableau Cloud an, und gehen Sie zu Einstellungen > Allgemein.
2. Markieren Sie unter der Überschrift „Assertionen zur Gruppenmitgliedschaft“ das Kontrollkästchen Gruppen-Assertionen erlauben, die Gruppenmitgliedschaft durch SAML-, OIDC- oder JWT-Assertionen zu ermöglichen.
    
    ![](/tableau/current/de-de/online/de-de/Img/abac_assertions_setting_cloud.png)
3. Aktivieren Sie dann das Kontrollkästchen für den entsprechenden Assertionstyp, um ihn zu aktivieren.

Weitere Informationen über Site-Einstellungen finden Sie in der [Assertionen zur Gruppenmitgliedschaft](https://help.tableau.com/current/online/de-de/sites_add.htm#assertions).

### Schritt 2: Sicherstellen, dass Ansprüche auf Gruppenmitgliedschaft in der Assertion enthalten sind

Um die Gruppenmitgliedschaft zu spezifizieren, müssen zwei benutzerdefinierte Gruppenmitgliedschaftsansprüche (über mit Tableau verbundene Apps oder Unified Access Tokens) in die jeweilige OIDC-, SAML- oder JWT-Assertion aufgenommen werden. Die beiden benutzerdefinierten Ansprüche zur Gruppenmitgliedschaft sind:

- Gruppe: `https://tableau.com/groups`
- Gruppennamen. Diese Namen sollten mit den lokalen Gruppennamen in Tableau Cloud genau übereinstimmen.

**Hinweis:** Für Gruppensätze ist keine Assertion möglich.

Beispiele für Assertionen finden Sie in einem der folgenden Abschnitte:

- [Dynamische Gruppenmitgliedschaft in OIDC-Claims](https://help.tableau.com/current/online/de-de/openid_auth.htm#assertions)
- [Dynamische Gruppenmitgliedschaft mithilfe von SAML-Assertionen](https://help.tableau.com/current/online/de-de/saml_online_requ.htm#assertions)
- Verbundene Apps – direktes Vertrauen: [Beispiel-JWTs](https://help.tableau.com/current/online/de-de/connected_apps_direct.htm#example)
- Verbundene Apps – OAuth 2.0-Vertrauen: [Schritt 1: Bevor Sie beginnen](https://help.tableau.com/current/online/de-de/connected_apps_eas.htm#jwt)