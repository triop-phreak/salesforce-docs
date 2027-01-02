---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b99d9a04c72111344a512d4ec03c7eb71b781dd00525591940b493e799915bba
title: Rolle beim Anmelden gewähren (Lizenz beim Anmelden gewähren)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/grant_role.md
canonical_url: https://help.tableau.com/current/online/de-de/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6f803ace52e28cd670a4928423bb373620e1da3c4f0840aadabd0d29b5ca359
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[Zum Hauptinhalt springen](#main-content)

# Lizenz beim Anmelden gewähren

Die Option „Lizenz beim Anmelden gewähren“ („Rolle beim Anmelden gewähren“) ermöglicht es nicht lizenzierten Benutzern in bestimmten Gruppen, sich zu lizenzieren, wenn sie sich bei einer Tableau-Site anmelden. Dadurch wird die Lizenzbereitstellung für Administratoren optimiert, und der Benutzer muss vor der Verwendung von Tableau eine Lizenz anfordern.

Weitere Informationen zu Site-Rollenfunktionen und Site-Mindestrollen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/online/de-de/users_site_roles.htm).

Stellen Sie sich beispielsweise vor, dass Ihr Unternehmen 100 Mitarbeiter in der Gruppe "Marketing" hat, von denen aber nur 25 Mitglieder auf Tableau Cloud zugreifen müssen. Aber der Tableau Cloud-Site-Administrator weiß nicht genau, welche 25 Mitarbeiter Tableau benötigen. Dieser Administrator kann eine Benutzergruppe „Marketing“ mit der minimalen Site-Rolle „Explorer“ erstellen, Rolle beim Anmelden gewähren und alle 100 Marketing-Mitglieder der Gruppe hinzufügen. Anstatt Lizenzen für die gesamte Gruppe bereitzustellen, werden für die 25 Tableau-Benutzer in der Gruppe "Marketing" Explorer-Lizenzen bereitgestellt, wenn sie sich bei ihrer Tableau Cloud-Site anmelden. Diejenigen, die Tableau Cloud nicht benötigen, bleiben nicht lizenziert, sofern sie sich nicht anmelden.

**Hinweis**: weitere Informationen zu den Vorteilen und bewährten Methoden finden Sie unter [Gewähren der Rolle bei der Anmeldung](https://help.tableau.com/current/blueprint/de-de/bp_license_management.htm#grant-role-on-sign-in) in Tableau Blueprint, dem Planungstool von Tableau für datengesteuerte Organisationen.

## Aktivieren der Option „Rolle beim Anmelden gewähren“

Sie können die Option „Rolle beim Anmelden gewähren“ für neue oder bereits vorhandene Gruppen aktivieren. In den folgenden Schritten wird erläutert, wie Sie die Option „Rolle beim Anmelden gewähren“ zum Hinzufügen neuer Benutzer verwenden, die zwar Anspruch auf eine Lizenz haben, aber möglicherweise keine nutzen. Dies kann der Fall sein, wenn in Ihrem Unternehmen viele Benutzer Anspruch haben, aber nur begrenzte Tableau-Lizenzen vorliegen.

1. Fügen Sie in einer Site eine neue Gruppe hinzu:
    
    1. Klicken Sie im linken Navigationsbereich auf **Gruppen**, und klicken Sie dann auf Neue Gruppe.
    2. Geben Sie einen Gruppennamen ein.
        
        ![Neues Gruppenformular mit Optionen für Gruppennamen, On-Demand-Zugriff und lizenzierte Benutzer.](/tableau/current/de-de/online/de-de/Img/online_new_group.png)
    3. Optional und wenn Ihre Site mit dem [nutzungsbasierten Modell](https://help.tableau.com/current/online/de-de/license_product_keys.htm#embedded-analytics-usagebased-license-model) lizenziert ist, aktivieren Sie das Kontrollkästchen Zugriff auf Abruf zulassen.
        
        Weitere Informationen finden Sie unter [On-Demand-Zugriff über verbundene Apps mit direkter Vertrauensstellung](https://help.tableau.com/current/online/de-de/connected_apps_direct.htm) oder [On-Demand-Zugriff über verbundene Apps mit OAuth 2.0-Vertrauensstellung](https://help.tableau.com/current/online/de-de/connected_apps_eas.htm).
    4. Wählen Sie Rolle beim Anmelden gewähren aus, und wählen Sie eine minimale Site-Rolle für die Gruppe aus. Diese Einstellung hat zur Folge, dass Lizenzen und Site-Rollen nur für Gruppenbenutzer bereitgestellt werden, die sich bei dieser Tableau Cloud-Site anmelden.
    5. Klicken Sie auf Erstellen.
2. Fügen Sie Benutzer zu einer Site hinzu, indem Sie die Benutzernamen der Benutzer (im E-Mail-Adressformat) einzeln eingeben oder Benutzer mithilfe einer CSV-Datei massenweise importieren.
    
    Befolgen Sie zum massenweisen Importieren von Benutzern die Schritte unter [Importieren von Benutzern](https://help.tableau.com/current/online/de-de/users_import.htm) aus einer CSV-Datei, die Sie gemäß den [Richtlinien für CSV-Importdatei](https://help.tableau.com/current/online/de-de/csvguidelines.htm) erstellt haben.
    
    ![Ein Site-Administrator kann Benutzer per E-Mail hinzufügen oder aus einer Datei importieren.](/tableau/current/de-de/online/de-de/Img/users_add_online.png)
    
    Wenn Sie Benutzer nach Benutzernamen hinzufügen, gehen Sie wie folgt vor
    
    1. Klicken Sie auf der Seite „Benutzer“ auf die Schaltfläche Benutzer hinzufügen.
    2. Geben Sie die Benutzernamen ein (im E-Mail-Adressformat). Informationen zum Zuweisen der Google-, OIDC-, SAML- oder Salesforce-Authentifizierung beim Hinzufügen von Benutzern finden Sie unter [Hinzufügen von Benutzern zu einer Site](https://help.tableau.com/current/online/de-de/sites_addusers.htm).
        
        Wenn Sie mehr als einen Benutzer hinzufügen, trennen Sie die Benutzernamen mit einem Semikolon.
        
        Zum Beispiel: _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
    3. Legen Sie die Site-Rolle für diese Benutzer auf Nicht lizenziert fest.
    4. Klicken Sie auf Benutzer hinzufügen.
3. Fügen Sie diese neuen, nicht lizenzierten Benutzer der neuen Gruppe hinzu.
    
    - Klicken Sie im linken Navigationsbereich auf **Gruppen** und klicken Sie dann auf den Namen der Gruppe.
    - Klicken Sie auf der Seite der Gruppe auf **Benutzer hinzufügen**.
        
        ![Gruppenseite mit der Schaltfläche „Benutzer hinzufügen“.](/tableau/current/de-de/online/de-de/Img/groups_addusers.png)
    - Wählen Sie die hinzuzufügenden Benutzer aus, und klicken Sie dann auf **Benutzer hinzufügen**.

Weitere Informationen finden Sie unter [Erstellen einer Gruppe und Hinzufügen von Benutzern zu dieser Gruppe](https://help.tableau.com/current/online/de-de/to_add_users_groups.htm).

## Ändern von Benutzerrollen mit der Funktion "Rolle beim Anmelden gewähren"

Wenn ein Benutzer Teil einer Gruppe ist, die die Funktion „Rolle beim Anmelden gewähren“ verwendet, kann dessen Benutzerrolle nicht auf „Nicht lizensiert“ festgelegt oder auf eine Rolle herabgestuft werden, die unter der für die Gruppe festgelegten Site-Mindestrolle liegt, unabhängig davon, ob er sich anmeldet oder nicht. Administratoren können die Site-Rolle eines Benutzers jedoch manuell aktualisieren.

Um die Site-Rolle eines Benutzers herabzustufen oder die Lizenzierung des Benutzers von der Website zu entziehen, entfernen Sie den Benutzer aus der Gruppe, für die die Funktion "Rolle beim Anmelden gewähren" aktiviert ist.

Gemäß den Bestimmungen des [Endbenutzer-Lizenzvertrags](https://mkt.tableau.com/legal/tableau_eula.pdf) können Lizenzen, die auf der Basis des autorisierten Benutzers erteilt werden, dauerhaft neuen Benutzern zugewiesen werden. Benutzer können nur dann auf eine niedrigere Site-Rolle (einschließlich "Nicht lizenziert") herabgestuft werden, wenn sie den Zugriff auf Serversoftware mit der höheren Rolle endgültig einstellen.

## Entfernen von Benutzern, die bei der Funktion "Rolle beim Anmelden gewähren" betroffen sind

Sie können einen Benutzer nur dann von einer Site entfernen, wenn der Benutzer keinen Inhalt besitzt. Wenn Sie versuchen, einen Benutzer zu entfernen, der Eigentümer von Inhalten ist, wird die Rolle des Benutzers auf "Nicht lizenziert" gesetzt und aus allen Gruppen entfernt, aber der Benutzer wird nicht von der Site entfernt. Um Inhaltseigentümer zu entfernen, entfernen Sie die Eigentümer aus der Gruppe mit aktivierter gewährter Site-Rolle, oder weisen Sie das Inhaltsbesitzrecht einem anderen Benutzer zu. Weitere Informationen finden Sie unter „Entfernen von Benutzern von einer Site“ im Hilfethema [Anzeigen, Verwalten oder Entfernen von Benutzern](https://help.tableau.com/current/online/de-de/users_view.htm).

Wenn standardmäßig "Allen Benutzer Site-Rolle bei Anmeldung gewähren" aktiviert ist, können Benutzer, die Inhalte besitzen, nicht von der Site entfernt oder delizenziert werden. Um diese Benutzer zu entfernen oder zu delizenzieren, weisen Sie den Besitz von Inhalten einem anderen Benutzer zu, und entfernen oder delizenzieren Sie den Benutzer.

Die Tableau-REST API kann verwendet werden, um den Besitz von Inhalten einer Arbeitsmappe neu zuzuweisen. Weitere Informationen finden Sie in der REST API-Dokumentation in dem Thema zu der Methode [Arbeitsmappe aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_workbooks_and_views.htm#update_workbook). Die REST-API kann auch verwendet werden, um Benutzer von der Site zu entfernen und den Besitz von Inhalten an einen anderen Benutzer zu übertragen. Weitere Informationen finden Sie in der REST API-Dokumentation in dem Thema zu der Methode [Benutzer von Site entfernen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site).

Weitere Informationen zum Neuzuweisen des Inhaltsbesitzrechts in Tableau Cloud finden Sie unter [Verwalten des Inhaltsbesitzrechts](https://help.tableau.com/current/online/de-de/owner.htm#change-the-owner-of-a-content-resource).