---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 239d4d5b31534cd519ed182f6b8a5e524cdf26e61b7c37adc44bf27e6aa631dd
title: Anzeigen des Verbrauchs von Credits
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/de-de/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3556498206b86ed3b13aea50d1ec450079be3340eebc32710b7d457cfb269ee
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Anzeigen des Verbrauchs von Credits

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Hinweis**: Ab Oktober 2025 verbraucht KI in Tableau keine Einstein-Request-Credits mehr für die KI-Nutzung. Andere Dienste (wie beispielsweise Data 360-Dienste) können weiterhin andere Arten von Guthaben verbrauchen. Weitere Informationen finden Sie unter [Häufig gestellte Fragen zu Einstein Request und Aktualisierungen zu flexiblen Guthabenkarten](https://help.salesforce.com/s/articleView?id=005197697&type=1).

Wenn Sie generative KI-Funktionen in Tableau verwenden, können diese Data 360-Guthaben verbrauchen, falls Sie das Feature für Einstein-Datenerfassung und -speicherung („Audit-Trail“) verwenden. Weitere Informationen zu diesem Feature finden Sie unter [Audit für generative KI und Feedback-Daten](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) in der Salesforce-Hilfe.

Um den Überblick über Ihre Nutzung zu behalten, haben Sie die folgenden Möglichkeiten:

**In Salesforce Data 360**:

- Verwenden Sie die digitale Geldbörse (Digital Wallet), um die Gesamtzahl der verbrauchten Data 360-Guthaben und die Anzahl der verbleibenden Anfragen anzuzeigen.
    
    **Hinweis**: Möglicherweise wird in Ihrer digitalen Geldbörse ein Saldo für Einstein-Anfragen angezeigt. Seit dem 6. Oktober 2025 werden Einstein-Anfragen jedoch nicht mehr von KI in Tableau-Funktionen genutzt.
- Rufen Sie vorgefertigte Dashboards auf, um die Anzahl der Benutzer, die Anzahl der Anfragen, die wöchentliche Token-Nutzung und das Benutzer-Feedback nach Featurebereich anzuzeigen.

**In Tableau**:

- Stellen Sie eine Verbindung zu Data 360 her, und erstellen Sie Visualisierungen, die Daten aus Tabellen der digitalen Geldbörse verwenden. Weitere Informationen darüber, wie Sie eine Verbindung zu Datentabellen der digitalen Geldbörse in Tableau herstellen, finden Sie in der Salesforce-Hilfe unter [Abfragen von digitalen Geldbörsedaten in Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5).

## Anzeigen des Verbrauchs an Credits mit der digitalen Geldbörse

Die digitale Geldbörse ist ein kostenloses Kontoverwaltungstool, das in Data 360 für Ihre Salesforce-Organisation angeboten wird. Es bietet nahezu Echtzeitdaten und Tools, die Sie bei der Verwaltung Ihres Verbrauchs unterstützen. Auf der Startseite der digitalen Geldbörse wird eine Übersicht angezeigt, die Aufschluss über die Anzahl an verbrauchten und die Anzahl an verbleibenden Credits gibt. Sie können auch näher ins Detail gehen, um die Nutzung genauer nach Typ, Tag und Uhrzeit aufzuschlüsseln. Weitere Informationen zur digitalen Geldbörse finden Sie in der Salesforce-Hilfe unter [Informationen zur digitalen Geldbörse](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5).

![Die Übersichtsseite der digitalen Geldbörse in Salesforce Data Cloud.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_digital_wallet_summary.png)

### Berechtigungen

Um auf die digitale Geldbörse in Ihrer Salesforce-Organisation zugreifen zu können, muss Ihnen die Berechtigung Verbrauch anzeigen zugewiesen sein. Wenn Ihr Benutzerprofil Systemadministrator lautet, ist diese Berechtigung standardmäßig aktiviert, und Sie können auf die Verbrauchskarten der digitalen Geldbörse zugreifen, um Ihren Verbrauch an Credits anzuzeigen.

Als Systemadministrator können Sie die Berechtigung Verbrauch anzeigen einem benutzerdefinierten Berechtigungssatz hinzufügen. Dieser Berechtigungssatz kann dann auf verschiedene Profile und einzelne Benutzer angewendet werden. Weitere Informationen zu benutzerdefinierten Berechtigungen finden Sie unter [Benutzerdefinierte Berechtigungen](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) in der Salesforce-Hilfe.

Sie können die Berechtigung Verbrauch anzeigen auch einem Benutzerprofil hinzufügen, um allen Benutzern mit diesem Profiltyp Zugriff zu gewähren. Weitere Informationen zu Berechtigungen für die digitale Geldbörse finden Sie unter [Berechtigungen für digitale Geldbörse](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) in der Salesforce-Hilfe.

Um diese Berechtigung für ein Benutzerprofil zu aktivieren, gehen Sie wie folgt vor:

1. Klicken Sie in Ihrer Salesforce-Organisation oben rechts auf das Symbol Setup ![Salesforce-Setup – Zahnradsymbol](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_setup_icon_19x20.png).
2. Wählen Sie in dem Dropdown-Menü den Punkt Setup aus.
    
    ![Die Option „Setup“ im Salesforce-Menü.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_data_cloud_setup3.png)
3. Geben Sie im Feld „Schnellsuche“ die Zeichenfolge Users (Benutzer) ein, und wählen Sie dann in den Suchergebnissen den Eintrag **Profiles** (Profile) aus.
    
    ![Das Salesforce-Menü „Setup Users“ (Benutzer einrichten) mit der Option „Profiles“ (Profile).](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_setup_user_profile_menu.png)
4. Wählen Sie auf der Seite Profiles (Profile) den Profile Name (Profilnamen) des Typs von Benutzers aus, dem Sie die Berechtigungen Verbrauch anzeigen zuweisen möchten. Klicken Sie auf den Profilnamen, um die Berechtigungen für alle Benutzer mit diesem Profil zu öffnen und zu bearbeiten.
    
    ![Salesforce-Seite „User Profiles“ (Benutzerprofile).](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_setup_profiles.png)
5. Scrollen Sie auf der Seite Profiles (Profile) nach unten zu dem Abschnitt System, und wählen Sie dann System Permissions (Systemberechtigungen) aus.
    
    ![Salesforce-Seite mit den Einstellungen für Benutzerprofile](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_setup_sys_permissions.png)
6. Klicken Sie auf der Seite System Permissions (Systemberechtigungen) auf Edit (Bearbeiten).
    
    ![Salesforce-Option zum Bearbeiten der Systemberechtigungen.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Scrollen Sie nach unten zu der Berechtigung Verbrauch anzeigen, und wählen Sie das Kontrollkästchen Enabled (Aktiviert) aus. Klicken Sie anschließend auf Save (Speichern).
    
    ![Salesforce-Seite „User Profiles“ (Benutzerprofile) mit aktivierter Systemberechtigung „View Consumption“ (Verbrauch anzeigen).](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_set_user_permission_dw.png)

### Digitale Geldbörse anzeigen

Sie können über Consumption Cards (Verbrauchskarten) im App Launcher zu der digitalen Geldbörse in Ihrer Salesforce-Organisation navigieren. Weitere Informationen darüber, wie Sie auf die digitale Geldbörse zugreifen, finden Sie unter [Zugreifen auf digitale Geldbörse](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) in der Salesforce-Hilfe.

1. Klicken Sie in Ihrer Salesforce-Organisation oben rechts auf den App Launcher.
2. Geben Sie Consumption Cards (Verbrauchskarten) in das Suchfeld ein, und wählen Sie diese dann in den Suchergebnissen aus.
    
    ![Salesforce App Launcher mit dem Suchbegriff „Consumption Cards“ (Verbrauchskarten) im Suchfeld.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_view_dw.png)

## Überwachen des Verbrauchs mit vorgefertigten Dashboards

Um die Nutzung von generativen Tableau AI-Features von Tableau zu überwachen, verwenden Sie das Dashboard Generative Einstein-KI- und Feedback-Daten. Sie können die Anzahl der wöchentlichen Anfragen, das Benutzerengagement, das Benutzerfeedback und den Tokenverbrauch anzeigen und analysieren.

Um auf dieses Dashboard zuzugreifen und es zu verwenden, müssen Sie zuerst Datenerfassung und -speicherung durch die generative Einstein-KI in Ihrer Salesforce-Organisation aktivieren. Weitere Informationen darüber, wie Sie die Datenerfassung und -speicherung durch die generative Einstein-KI in Ihrer Salesforce-Organisation aktivieren, finden Sie unter [Konfigurieren Ihrer Salesforce-Organisation](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#configure-your-salesforce-org) und [Aktivieren der Datenerfassung und -speicherung durch die generative Einstein-KI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) in der Salesforce-Hilfe.

**Hinweis**: Wenn in Ihrem Dashboard keine Ergebnisse angezeigt werden, überprüfen Sie die Site-Einstellung KI in Tableau und stellen Sie sicher, dass Sie in Ihrer Salesforce-Organisation angemeldet sind und KI in Tableau für Tableau Cloud-Webdokumenterstellung, Tableau Prep oder Tableau Catalog aktiviert ist. Informationen dazu finden Sie unter [Konfigurieren von KI in Tableau](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#configure-tableau-ai). Ergebnisse sollten innerhalb von 24 Stunden angezeigt werden.

![Audit- und Feedback-Dashboard für die generative Einstein-KI.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Gehen Sie wie folgt vor, um das Audit- und Feedback-Dashboard in Data 360 anzuzeigen:

1. Klicken Sie in Ihrer Salesforce-Organisation auf App Launcher, und geben Sie den Suchbegriff Data Cloud in das Suchfeld ein.
    
    ![Das Menü „App Launcher“ in Salesforce mit einer Liste der Apps.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_data_cloud.png)
2. Klicken Sie in Data 360 oben rechts auf das Dropdown-Menü, und wählen Sie in der Liste den Eintrag Dashboards aus.
    
    ![Salesforce Data Cloud – Menü „Mehr“.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_data_cloud_more_menu.png)
3. Klicken Sie in „Dashboards“ im linken Bereich unter ORDNER auf Alle Ordner.
    
    - Geben Sie in das Suchfeld Einstein ein.
    - Klicken Sie auf Einstein Generative AI Audit & Feedback (Audit und Feedback durch die generative Einstein-KI)
        
        ![Der Ordner „Alle Dashboards“ der Salesforce-Organisation, in dem alle Ordner mit Dashboards für die generative Einstein-KI angezeigt werden.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_dashboards_all_folders.png)
4. Klicken Sie im Ordner Einstein Generative AI Audit & Feedback (Audit- und Feedback durch die generative Einstein-KI) auf Einstein Generative AI Audit & Feedback Data (Audit- und Feedback-Daten der generativen Einstein-KI).
    
    ![Link zum Audit- und Feedback-Dashboard für die generative Einstein-KI.](/tableau/current/de-de/tableau/de-de/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

Das Dashboard wird geöffnet und Ihrer Liste Kürzlich hinzugefügt.