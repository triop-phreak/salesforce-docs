---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fec95a4da357f6d87ce295940153610f5aa94ff9f26dbfd3ea6b431859da821
title: "Schritt 1: Aktivieren Ihrer Salesforce-Organisation"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82358f507cb87c43ce00fe94897d58d8905735efd54ec49dd0572e8c643ce738
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 1: Aktivieren Ihrer Salesforce-Organisation

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Wer führt diesen Schritt aus?** Salesforce-Admin

**Informationen zu diesem Schritt:** Für Tableau Next und Data Cloud ist eine Salesforce-Organisation als Grundlage erforderlich. Eine Organisation (Org) ist eine Bereitstellung von Salesforce, die über einen definierten Satz lizenzierter Benutzer verfügt. Ihre Organisation umfasst alle Ihre Daten und Anwendungen. Alle erwarteten Tableau Next\-Benutzer müssen in dieser Salesforce-Organisation vorhanden sein.

## Aktivieren Ihrer Salesforce-Organisation

**Warum:** Eine Salesforce-Organisation ist der einzigartige, virtuelle Bereich eines Unternehmens auf der Salesforce-Cloud-Plattform, der alle Salesforce-Daten, -Anwendungen und -Anpassungen enthält. Es ist der zentrale, sichere Hub für die Geschäftsabläufe eines Unternehmens auf Salesforce, einschließlich Tableau Next, Data Cloud und Agentforce.

So geht‘s

Nach Abschluss Ihres Kaufs sendet Ihnen Salesforce per E-Mail eine Einladung zur Aktivierung Ihrer neuen Salesforce-Organisation, sofern Sie noch keine haben. Durch Ihre Aktivierung wird Ihre Salesforce-Organisation bereitgestellt und die Erstellung Ihres Salesforce-Organisationsbenutzers abgeschlossen.

Melden Sie sich über den Link in der E-Mail mit Ihren Anmeldeinformationen bei Ihrer Organisation an.

**Weitere Informationen**: [Aktivieren Ihrer Salesforce-Organisation](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce).

## Überprüfen, ob Data Cloud bereitgestellt ist

**Warum:** Data Cloud ist eine Voraussetzung für Tableau Next. Data Cloud wird automatisch bereitgestellt, sobald Ihrer Salesforce-Organisation eine Data Cloud-Lizenz hinzugefügt wird, außer in Entwicklerorganisationen. Tableau Semantics ist für Data Cloud-Kunden verfügbar, und seine Funktionen sind sowohl in Data Cloud als auch in Tableau Next verfügbar.

So geht‘s

1. Klicken Sie oben auf einer beliebigen Salesforce-Seite auf das Zahnradsymbol ![Ein Zahnradsymbol](/tableau/current/de-de/tableau-next/de-de/Img/sf_setup_gear.png) und wählen Sie „Setup“ aus.
2. Geben Sie Data Cloud in das Feld „Schnellsuche“ ein und suchen Sie nach Data Cloud-Setup.
3. Wenn diese Option angezeigt wird, verfügen Sie über Data Cloud und Tableau Semantics.

**Hinweis:** Entwicklerorganisationen müssen Data Cloud manuell aktivieren, indem sie im Data Cloud-Setup die Option „Erste Schritte“ auswählen. Weitere Informationen finden Sie unter [Aktivieren von Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5).

## Hinzufügen von Benutzern in Ihrer Salesforce-Organisation

**Warum:** Wenn Sie außer sich selbst weitere Benutzer zu Tableau Next hinzufügen möchten, müssen Sie diese zu Ihrer Salesforce-Organisation hinzufügen. Benutzer müssen bereits in Salesforce vorhanden sein, bevor Sie ihnen Zugriff auf Data Cloud und Tableau Next gewähren können. Mit diesem Schritt werden Ihrer Organisation lediglich Benutzer hinzugefügt. Die Berechtigungssätze für Tableau Next und Data Cloud werden in Schritt 3 behandelt.

So geht‘s

Fügen Sie Ihrer Salesforce-Organisation Benutzer hinzu:

1. Geben Sie im Feld „Schnellsuche“ in „Setup“ Benutzer ein und wählen Sie diese aus.
2. Wählen Sie Neuer Benutzer aus, um einen einzelnen Benutzer hinzuzufügen, oder wählen Sie Mehrere Benutzer hinzufügen aus.
3. Wählen Sie eine Benutzerlizenz und ein Profil aus, um es mit den zu erstellenden Benutzern zu verknüpfen. Tableau Next\-Benutzer benötigen mindestens die Lizenz „Benutzeridentität“, bei Bedarf kann aber auch eine andere Lizenz verwendet werden.
    
    ![Die Einrichtungsseite zum Erstellen eines neuen Benutzers in Salesforce. Sie enthält mehrere Felder, und das Feld „Benutzerlizenz“ ist hervorgehoben.](/tableau/current/de-de/tableau-next/de-de/Img/tabnext_setup_lic.png)
4. Wählen Sie Kennwörter generieren aus und benachrichtigen Sie Benutzer per E-Mail, um jedem Benutzer einen Anmeldenamen und ein temporäres Kennwort zu senden.
5. Speichern Sie Ihre Arbeit.

Weitere Informationen zum Hinzufügen von Salesforce-Benutzern finden Sie unter [Richtlinien zum Hinzufügen von Benutzern](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Hinzufügen eines einzelnen Benutzers](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)und [Hinzufügen mehrerer Benutzer](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5).

## Zuweisen von Data Cloud-Architekt- und Tableau Next\-Admin-Berechtigungen zu einem Benutzer

**Warum:** Ein Data Cloud-Architekt kann Data Cloud aktivieren und konfigurieren. Der Architekt kann derselbe Benutzer wie der Salesforce-Administrator oder ein anderer Benutzer sein. Wenn Sie Salesforce-Administrator (mit einem Systemadministratorprofil) sind, benötigen Sie keinen Data Cloud-Standardberechtigungssatz, um auf die Data Cloud-Einrichtung zuzugreifen. Der Tableau Next\-Administrator kann Tableau Next aktivieren und konfigurieren. Der Tableau Next\-Administrator kann derselbe Benutzer wie der Data Cloud-Architekt (empfohlen), der Salesforce-Administrator oder ein anderer Benutzer sein.

So geht‘s

1. Weisen Sie dem oder den Benutzer(n), die Data Cloud und Tableau Next einrichten und Benutzerberechtigungen zuweisen werden, Data Cloud-Architekt- und Tableau Next\-Administratorberechtigungen zu.
2. Geben Sie unter „Setup“ im Feld „Schnellsuche“ Benutzer ein und wählen Sie dieses aus.

![Der Setup-Bereich mit hervorgehobener Option „Benutzer“.](/tableau/current/de-de/tableau-next/de-de/Img/tabnext_setup_users.png)

4. Fügen Sie neue Benutzer hinzu oder bearbeiten Sie einen vorhandenen Benutzer.
5. Wählen Sie einen Benutzer aus und klicken Sie auf Berechtigungssatz-Zuweisungen.
6. Klicken Sie auf Zuweisungen bearbeiten.  
    ![Die Registerkarte „Berechtigungssatz-Zuweisungen“ mit hervorgehobener Schaltfläche „Zuweisungen bearbeiten“.](/tableau/current/de-de/tableau-next/de-de/Img/tabnext_setup_editassign.png)
7. Wählen Sie den Berechtigungssatz Data Cloud-Architekt aus und klicken Sie auf Hinzufügen.
8. Wählen Sie den Berechtigungssatz Tableau Next\-Admin aus, und klicken Sie auf Hinzufügen.  
    ![Ein Fenster mit zwei Listen: auf der linken Seite sind die verfügbaren und auf der rechten Seite die aktivierten Berechtigungssätze. Die rechte Seite ist hervorgehoben und enthält die Berechtigungssätze für Data Cloud-Architekt und Tableau Next-Admin.](/tableau/current/de-de/tableau-next/de-de/Img/tabnext_setup_permset.png)
9. Speichern Sie Ihre Änderungen.

Weitere Informationen zu den verfügbaren Berechtigungssätzen für Tableau Next finden Sie unter [Tableau Next\-Berechtigungssätze und -Lizenzen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) und [Zuweisen eines Tableau Next\-Berechtigungssatzes zu einem Benutzer](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5). Weitere Informationen zu den Berechtigungen für Data Cloud-Architekten finden Sie unter [Standardberechtigungssätze für Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5).

## Sie sind fertig!

Herzlichen Glückwunsch! Sie haben jetzt eine funktionierende Salesforce-Organisation mit Data Cloud und Tableau Semantics sowie einen Administrator für Tableau Next. Fahren Sie mit dem nächsten Schritt fort, um Data Cloud zu konfigurieren und Tableau Next zu aktivieren.

_Fahren Sie fort mit_ [Schritt 2: Konfigurieren von Data Cloud und Aktivieren von Tableau Next](https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_configure_data_cloud.htm)

## Ressourcen

- [Was passiert, wenn Sie Salesforce erwerben?](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [Lizenzen – Übersicht](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [Benutzer hinzufügen und verwalten](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Standardberechtigungssätze für Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Richtlinien für das Hinzufügen von Benutzern](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), das [Hinzufügen eines einzelnen Benutzers](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) und das [Hinzufügen mehrerer Benutzer](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [Daten-Cloud aktivieren](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Aktivieren Ihrer Salesforce-Organisation](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)