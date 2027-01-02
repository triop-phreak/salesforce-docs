---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d574f556388c0f06721c7a629781e91f01802b36ae91e7c86720561887be5fe
title: Aktivieren von KI in Tableau für Ihre Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f75868fa93f56c1617f38f0a6756503eb3c93ad6501c93dff4fc7a02d8f532ad
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren von KI für Ihre Tableau Cloud-Site

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Durch KI in Tableau stehen auf der gesamten Tableau-Plattform die zuverlässigen Funktionen generativer KI zur Verfügung.KI in Tableau kann Ihre Datenanalyse verbessern, indem es Schritte vorschlägt, die Ihnen helfen, Ihre Daten in Tableau Prep-Schemas zu bereinigen oder Berechnungen für Tableau Prep-Schemas zu erstellen. Beim Erstellen einer Visualisierung empfiehlt es aufschlussreiche Fragen mit denen Sie Ihre Daten erkunden können, fasst wichtige Kennzahlen zusammen, erstellt direkt aus Ihren Datensätzen überzeugende Visualisierungen und hilft Ihnen, Erkenntnisse in Dashboards zu erkunden und zu sammeln.

KI in Tableau basiert auf generativer KI und übernimmt die Sicherheitsmechanismen und Schutzfunktionen der [Einstein-Vertrauensebene](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust_layer.htm).Weitere Informationen zu KI in Tableau finden Sie unter [KI in Tableau](https://help.tableau.com/current/tableau/de-de/about_tableau_gai.htm).Allgemeine Informationen zur generativen AI von Einstein finden Sie in der Salesforce-Hilfe unter [Informationen zur generativen AI von Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5).

Dieses Thema umfasst Verfahren für vier verschiedene Szenarien und führt Sie durch die erforderlichen Schritte zum Konfigurieren von KI für die Verwendung in Tableau Cloud in jedem dieser Szenarien.Die folgenden Schritte hängen davon ab, was Sie tun möchten:

- **KI kostenlos ausprobieren**: Wenn Sie bereits ein Tableau Cloud-Kunde sind, aber nicht über Tableau+ verfügen, können Sie einen 60-tägigen Test von ausgewählten Tableau Agent-Funktionen starten.Weitere Informationen finden Sie unter [Testen von Tableau Agent auf einer vorhandenen Site](#Try-AI-Discover).
- **Testkunden:** Wenn Sie KI in Tableau mit einer Testversion ausprobieren möchten, lesen Sie die Anweisungen weiter unten in diesem Thema: [Aktivieren von KI in Tableau mithilfe einer neuen Test-Site in Tableau Cloud](#GenAI_trial).
- **Tableau Pulse-Kunden:** Tableau Cloud-Administratoren können Erkenntniszusammenfassungen und eine verbesserteb semantischen Abgleich für die Funktion „F&A fragen“ in Tableau Pulse aktivieren.Weitere Informationen finden Sie unter [KI in Tableau für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
- **Kunden von Tableau Cloud+ und Tableau+:** Kunden von Tableau Cloud+ und Tableau+ können Tableau Agent in Pulse sowie andere generative KI- und Tableau Agent-Funktionen konfigurieren.Diese Funktionen erfordern zusätzliche Konfigurationsschritte in Salesforce und werden in [Konfigurieren von Tableau Cloud-Sites für KI](#GenAI_config_SF_Tab) beschrieben.

**Zugriff auf Tableau Agent in anderen Anwendungen**

- **Tableau Desktop** (Version 2025.1 und höher): Benutzer, die bei einer Tableau Cloud-Site mit Tableau Cloud+ oder Tableau+ mit aktivierter KI angemeldet sind, können auf Tableau Agent zugreifen und Einstellungen für Tableau Agent in Dashboards konfigurieren (Version 2026.2.4 und höher).Weitere Einzelheiten finden Sie unter [Erstellen von Ansichten und erkunden von Daten mit Tableau Agent](https://help.tableau.com/current/pro/desktop/de-de/desktop_einstein.htm) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung.
- **Tableau Prep** (Version 2025.2 und höher): Benutzer, die bei einer Tableau Cloud-Site mit Tableau Cloud+ oder Tableau+ mit aktivierter KI angemeldet sind, können für die Tableau Prep-Webdokumenterstellung Tableau Agent in Tableau Prep Builder und in Tableau Cloud verwenden, um Daten zu bereinigen und umzuwandeln.Weitere Informationen zu dieser Funktion finden Sie unter [Erstellen von Tableau Prep-Schemata mit Tableau Agent](https://help.tableau.com/current/prep/de-de/prep_einstein.htm) in der Tableau Prep-Hilfe.
- **Tableau Server** (Version 2025.3 und höher): Verwenden Sie Tableau Agent, wenn Sie mit aktivierter KI eine Verbindung zu Tableau Server herstellen.Weitere Informationen zum Verwenden von Tableau Agent mit Tableau Server finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

## Voraussetzungen für die Aktivierung von KI in Tableau Cloud

**Hinweis**: KI in Tableau ist für Benutzer der Government Cloud nicht verfügbar.

Für Tableau Cloud-Kunden gibt es mehrere Möglichkeiten, generative KI in ihren Sites zu konfigurieren.Die erforderlichen Schritte hängen davon ab, auf welche Funktionen Sie Zugriff haben und welche Sie verwenden möchten.

- Tableau Pulse-Funktionen wie Erkenntniszusammenfassungen und der verbesserte semantischer Abgleich für die Funktion „F&A fragen“ müssen in den Site-Einstellungen von Tableau Cloud aktiviert sein, erfordern jedoch keine Anmeldung bei einer Salesforce-Organisation.
- Tableau Agent in Pulse muss in den Site-Einstellungen von Tableau Cloud aktiviert sein und erfordert außerdem eine Verbindung zu einer Salesforce-Organisation.Weitere Informationen finden Sie unter [Konfigurieren von Tableau Cloud-Sites für KI](#GenAI_config_SF_Tab) und [KI in Tableau für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-ai).
- Um generative KI mit anderen Funktionen (wie Tableau Cloud-Webdokumenterstellung, Tableau Prep und Tableau Catalog) zu verwenden, benötigen Sie Tableau Cloud+ oder Tableau+. Außerdem ist eine Konfiguration sowohl in Tableau als auch in Salesforce erforderlich.Anweisungen hierzu finden Sie unter [Konfigurieren von Tableau Cloud-Sites für KI](#GenAI_config_SF_Tab).Um KI in Tableau für diese Features zu aktivieren, benötigen Sie Folgendes:
    
    - Eine Tableau Cloud-Site mit Tableau+ oder Tableau+.Weitere Informationen finden Sie unter [Über Tableau Cloud+ Edition](https://help.tableau.com/current/online/de-de/to_tab_cloud_plus_features.htm) oder [Über Tableau+](https://help.tableau.com/current/online/de-de/to_tab_plus_features.htm).
    - Eine Salesforce-Organisation mit eingerichteter generativer Einstein-KI.Wenn Sie Tableau Cloud+ oder Tableau+ erwerben, wird eine Salesforce-Organisation für Sie bereitgestellt, falls Sie noch keine haben. Diese müssen Sie jedoch noch für die generative Einstein-KI konfigurieren.Die folgenden Anweisungen führen Sie durch den Vorgang.
    - Eine Data Cloud-Instanz.Beim Kauf von Tableau Cloud+ oder Tableau+ wird Ihnen eine Data Cloud-Instanz bereitgestellt, sofern Sie noch keine haben.
    - Die richtigen Berechtigungen und Anmeldeinformationen für Tableau und Salesforce.Diese werden im Folgenden erläutert.
    
    Vollständige Anweisungen finden Sie unter [Konfigurieren von Tableau Cloud-Sites für KI](#GenAI_config_SF_Tab) unten.

### Berechtigungen und Anmeldeinformationen für die Verbindung von Tableau und Salesforce

Um Ihre Salesforce-Organisation mit Ihrer Tableau-Site zu verbinden, benötigen Sie Benutzeranmeldeinformationen mit den folgenden Rollen und Berechtigungen:

- **Tableau**_: Tableau Cloud-Site-Administrator (Explorer oder Creator)._Weitere Informationen zu Site-spezifischen Rollen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/online/de-de/users_site_roles.htm).
- **Salesforce**: Berechtigung _Anwendungsprofilberechtigung anpassen_.Weitere Informationen zu dieser Berechtigung finden Sie unter [Benutzerfunktionen mit der Profilberechtigung „Anwendung anpassen“](https://help.salesforce.com/s/articleView?id=000386451&type=1) in der Salesforce-Hilfe.
    
    Wenn Sie bei dem Versuch, eine Verbindung zu Ihrer Salesforce-Organisation herzustellen, die Fehlermeldung „API\_CURRENTLY\_DISABLED: API ist für diesen Benutzer deaktiviert“ erhalten, überprüfen Sie das Benutzerprofil unter System >Systemberechtigungen, und stellen Sie sicher, dass das Kontrollkästchen API-aktiviert aktiviert ist.

**Hinweis**: Wenn die Salesforce-Organisation für Tableau Cloud+- oder Tableau+-Kunden bereitgestellt wird, sollte dem erstellten Administratorbenutzer bereits die Berechtigung „Anwendung anpassen“ zugewiesen sein.Weitere Informationen zu dieser Berechtigung finden Sie unter [Benutzerdefinierte Berechtigungen](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5) und [Erteilen von Berechtigungen für benutzerdefinierte Einstellungen](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) in der Salesforce-Hilfe.

## Konfigurieren von Tableau Cloud-Sites für KI

Um die Vorteile der generativen KI in Tableau voll auszunutzen, müssen Sie sowohl in Salesforce als auch in Ihrer Tableau Cloud-Site Konfigurationsänderungen vornehmen.Dies ist ein mehrstufiger Prozess. Die folgenden Verfahren beschreiben die Vorgehensweise.Diese Optionen stehen Tableau-Kunden zur Verfügung.

Kurz gesagt besteht die Konfiguration aus zwei Hauptteilen: dem Einrichten der generativen Einstein-KI in Salesforce und dem anschließenden Einrichten in Ihrer Tableau Cloud-Site.

**Hinweis**: Wenn Sie über eine vorhandene Instanz von Salesforce mit Tableau+ verfügen, müssen Sie mit Ihrem Salesforce-Administrator zusammenarbeiten, um eine ordnungsgemäße Konfiguration der Salesforce-Organisation sicherzustellen.Nachdem der Salesforce-Administrator die Konfiguration der Salesforce-Organisation abgeschlossen hat, kann er dem Tableau-Administrator einen Satz von Anmeldeinformationen für einen Salesforce-Benutzer mit den erforderlichen Berechtigungen bereitstellen.Der Tableau-Administrator kann diese Anmeldeinformationen dann verwenden, um die Verbindung für KI in Tableau und dieser Salesforce-Organisation zu aktivieren.

Hier ist eine Übersicht dieser Schritte, gefolgt von detaillierten Anweisungen:

- Einrichten der generativen Einstein-KI in Salesforce:
    
    [Schritt 1: Aktivieren Ihrer Salesforce-Organisation](#GenAI_activate_SForg).
    
    [Schritt 2: Einrichten eines Data Cloud-Architekt-Benutzers](#setup_dc_permissions).
    
    [Schritt 3: Data Cloud aktivieren](#GenAI_enable_DC).
    
    [Schritt 4: Konfiguration Ihrer Salesforce-Organisation](#configure_SF_org).

- [Konfigurieren von KI in Tableau](#GenAI_config_Tab)

### Einrichten der generativen Einstein-KI in Salesforce

Führen Sie die folgenden Schritte aus, um die generative Einstein-KI für Ihre Salesforce-Organisation einzurichten.

#### Schritt 1: Aktivieren Ihrer Salesforce-Organisation

Nach Abschluss Ihres Kaufs sendet Ihnen Salesforce per E-Mail eine Einladung zur Aktivierung Ihrer neuen Salesforce-Organisation, sofern Sie noch keine haben.Durch Ihre Aktivierung wird Ihre Salesforce-Organisation bereitgestellt und die Erstellung Ihres Salesforce-Organisationsbenutzers abgeschlossen.

**Hinweis**: Wenn Sie eine vorhandene Salesforce-Organisation angegeben haben, wenden Sie sich an Ihren Salesforce-Administrator, um gemeinsam Data Cloud und die generative Einstein-KI zu aktivieren.Wenn Ihre Organisation als Data Cloud One Companion konfiguriert ist, müssen Sie die Schritte zur Einrichtung der generativen KI in der damit verbundenen Home-Organisation ausführen.Weitere Informationen finden Sie in der Salesforce-Hilfe unter [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5).

#### Schritt 2: Einrichten eines Data Cloud-Architekt-Benutzers

Um Data Cloud aktivieren zu können, müssen Sie über den Berechtigungssatz Data Cloud-Architekt verfügen.Wenn in Ihrem Einrichtungsmenü der Menüpunkt Data Cloud Setup (Data Cloud-Setup) nicht angezeigt wird, führen Sie die Schritte durch, die in diesem Abschnitt aufgeführt sind.Andernfalls fahren Sie mit dem nächsten Abschnitt fort, um Data Cloud zu aktivieren.

Weitere Informationen zu Data Cloud-Berechtigungssätzen finden Sie in der Salesforce-Hilfe unter [Data 360-Standardberechtigungssätze](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5).

![Das Salesforce-Setup-Menü.](/tableau/current/de-de/online/de-de/Img/tab_gai_data_cloud_setup2.png)

##### Hinzufügen des Berechtigungssatzes „Data Cloud-Architekt“ zu einem Benutzer

1. Wählen Sie oben rechts das Symbol Setup![Salesforce-Setup – Zahnradsymbol](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_icon_19x20.png) aus.
2. Wählen Sie in dem Dropdown-Menü den Punkt Setup aus.
    
    ![Die Option „Setup“ im Salesforce-Menü.](/tableau/current/de-de/online/de-de/Img/tab_gai_data_cloud_setup3.png)
3. Geben Sie im Feld „Schnellsuche“ die Zeichenfolge Users (Benutzer) ein und wählen Sie dann in den Suchergebnissen den Eintrag **Users** (Benutzer) aus.
    
    ![Das Benutzer-Setup-Menü](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_users.png)
4. Wählen Sie auf der Seite Users (Benutzer) den Benutzer aus, der über Data Cloud-Berechtigungen verfügen soll.Klicken Sie auf den User Name (Benutzername), Alias, oder Username (Benutzername), um das Benutzerprofil zu öffnen und zu bearbeiten.
    
    ![Seite mit einer Liste der Administratorbenutzer in Salesforce.](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_user_list.png)
5. Um die Berechtigungssätze anzuzeigen, die dem Benutzer zugewiesenen sind, zeigen Sie mit der Maus auf Permission Set assignments (Berechtigungssatzzuweisungen), und wählen Sie dann Edit Assignments (Zuweisungen bearbeiten) aus.Wenn dem Benutzer der Berechtigungssatz Data Cloud-Architekt oder Marketing-Administrator für Data Cloud bereits zugewiesen ist, würde dieser in den ersten 5 Berechtigungssätzen aufgeführt sein.
    
    ![](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_user_permissions.png)
6. Wählen Sie auf der Seite Berechtigungssätze die Berechtigung Data Cloud Architekt in Verfügbare Berechtigungssätze aus, und klicken Sie dann auf den Pfeil Hinzufügen, um die Berechtigung zu Aktivierte Berechtigungssätze hinzuzufügen.Wählen Sie dann Save (Speichern) aus.
    
    ![Die Seite „Permission Sets“ (Berechtigungssätze) in Salesforce.](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_add_permissions.png)

Nun sollte der Menüpunkt Data Cloud Setup (Data Cloud-Setup) im Menü Setup angezeigt werden.

![Salesforce-Setup-Menü mit hervorgehobener Menüoption „Data Cloud Setup“](/tableau/current/de-de/online/de-de/Img/tab_gai_data_cloud_setup.png)

#### Schritt 3: Data Cloud aktivieren

Aktivieren Sie Data Cloud in Ihrer bereitgestellten Salesforce-Organisation.Benutzer müssen über den Berechtigungssatz Data Cloud-Architekt verfügen, damit sie Data Cloud aktivieren können.Weitere Informationen zum Einrichten von Data Cloud in Salesforce finden Sie in der Salesforce-Hilfe unter [Einrichten und Aktivieren von Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5).

1. Melden Sie sich in Ihrer Salesforce-Organisation in Salesforce an.
2. Wählen Sie oben rechts das Symbol Setup![Salesforce-Setup – Zahnradsymbol](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_icon.png) aus.
3. Wählen Sie im Dropdown-Menü Data Cloud-Einrichtung aus.Wenn diese Option nicht angezeigt wird, sind für Ihre Benutzer möglicherweise keine Data Cloud-Berechtigungen eingerichtet.Wenn dies der Fall ist, folgen Sie den Anweisungen in [Schritt 2: Einrichten eines Data Cloud-Architekt-Benutzers](#setup_dc_permissions).
    
    ![Salesforce-Setup-Menü mit hervorgehobener Menüoption „Data Cloud Setup“](/tableau/current/de-de/online/de-de/Img/tab_gai_data_cloud_setup.png)
4. Wählen Sie auf der Seite „Data Cloud Setup“ unten rechts auf Get Started (Erste Schritte), um mit der Bereitstellung der Data Cloud Ihrer Organisation zu beginnen.Dies kann ein paar Minuten dauern.
    
    ![Seite „Data Cloud Setup“ in Salesforce-Organisation.](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_datacloud.png)

Der Vorgang wird automatisch ausgeführt.Nach Fertigstellung wird Ihre Seite ungefähr wie die unten gezeigte Seite aussehen.

![Der Bildschirm „Welcome to Data Cloud“ (Willkommen in Data Cloud) nach Abschluss der Ersteinrichtung.](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_datacloud2.png)

#### Schritt 4: Konfiguration Ihrer Salesforce-Organisation

Richten Sie Ihre Salesforce-Organisation ein, um die generative Einstein-KI zu aktivieren.Die Einrichtung von Data Cloud muss abgeschlossen sein, bevor Sie die Einstein-Vertrauensebene aktivieren, Datenmaskierung einrichten und die Erfassung und Speicherung von Daten durch die generative Einstein-KI aktivieren können.

Sie müssen Folgendes durchführen:

- Aktivieren Sie die generative Einstein-KI, um Einstein und Data Cloud zu synchronisieren und generative KI-Features zu verwenden.
- Richten Sie Einstein-Vertrauen ein und richten Sie die Datenmaskierung für PII (Personally Identifying Information, personenbezogene Daten) ein.
- (Optional) Aktivieren Sie Einstein-Datenerfassung und -speicherung, damit Ihre Audit- und Feedback-Daten aus der generativen AI von Einstein in Data Cloud gespeichert werden.

Weitere Informationen finden Sie in der Salesforce-Hilfe im Abschnitt [Einrichten der generativen Einstein-KI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5).

##### Aktivieren von Einstein

1. Wenn Sie sich noch nicht auf den Setup\-Seiten befinden, klicken Sie in Ihrer Salesforce-Organisation auf das Setup\-Symbol ![Salesforce-Setup – Zahnradsymbol](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_icon.png) in der oberen rechten Ecke der Seite.Wählen Sie dann in dem Dropdown-Menü den Punkt „Setup“ aus.
2. Geben Sie im Feld „Setup-Schnellsuche“ die Zeichenfolge Einstein Setup ein und wählen Sie dann in den Suchergebnissen den Eintrag Einstein Setup aus.
    
    ![](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_einstein.png)
3. Aktivieren Sie Turn on Einstein (Einstein aktivieren).

![Einstein-Setup-Dialog mit Optionen zum Aktivieren von generativer Einstein-KI, Vertrauen und Auditing](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_einstein_setup.png)

##### Einrichten der Einstein-Vertrauensebene

Die Einstein-Vertrauensebene identifiziert und maskiert personenbezogene Daten in den Eingabeaufforderungen, bevor sie an das LLM (Large Language Model) gesendet werden.Die Einstein-Vertrauensebene setzt Datenmaskierung ein, um vertrauliche Daten (z. B. personenbezogene Daten, PII) davor zu schützen, dass sie externen LLMs gegenüber offengelegt werden.Führen Sie diesen Schritt aus, um Vertrauen in Ihre generative KI aufzubauen und Datenschutzkontrollen zu personalisieren, die in das Endbenutzererlebnis integriert sind.

**Hinweis**: Die Einrichtung von Data Cloud muss abgeschlossen sein, bevor Sie die Einstein-Vertrauensebene aktivieren und Datenmaskierung konfigurieren können.

1. Wählen Sie auf der Einstein-Einrichtungsseite im Abschnitt Konfigurieren der Einstellungen der Einstein-Vertrauensebene die Option Go to Einstein Trust Layer (Zur Einstein-Vertrauensebene).
2. Aktivieren Sie auf der Seite Einstein-Vertrauensebene die Option Datenmaskierung für große Sprachmodelle, und legen Sie die Optionen für die Maskierung personenbezogener Daten für Ihre Organisation fest.
    
    ![Seite mit den Einstellungen für Einstein-Vertrauensebene und PII-Maskierung.](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_trust_pii_2.png "Einstellungen für PII-Maskierung der Einstein-Vertrauensebene.")

##### Aktivieren der Datenerfassung und -speicherung durch die generative Einstein-KI

Verfolgen Sie die Verwendung generativer KI in Ihrer Salesforce-Organisation und stellen Sie sicher, dass die KI-Nutzung gemäß Ihren Richtlinien für Sicherheit, Datenschutz, Vorschriften und KI-Governance erfolgt.Dieses Feature kann unter Umständen Data Cloud-Credits verbrauchen.Weitere Informationen finden Sie unter [Nutzung von KI in Tableau](https://help.tableau.com/current/tableau/de-de/tableau_gai_usage.htm).

**Hinweis**: Die Einrichtung von Data Cloud muss abgeschlossen sein, bevor Sie die Datenerfassung und -speicherung durch die generative Einstein-KI aktivieren können.

1. Geben Sie im Feld „Setup-Schnellsuche“ die Zeichenfolge Einstein Audit ein, und wählen Sie dann in den Suchergebnissen den Eintrag Setup von Einstein-Audit, -Analysen und -Überwachung aus.
    
    ![Schnellsuchfeld im Salesforce-Organisation-Setup, das nach der Einstein-Feedback-Seite sucht.](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_feedback.png)
2. Aktivieren Sie auf der Seite Setup von Einstein-Audit, -Analysen und -Überwachung die Option Audit und Feedback.Es kann einige Stunden dauern, bis Audit-Daten von generativer Einstein-KI in Data Cloud verfügbar sind.
    
    ![Seite „Einstein Feedback“ in der Salesforce-Organisation.](/tableau/current/de-de/online/de-de/Img/tab_gai_sf_setup_feedback2.png)

### Konfigurieren von KI in Tableau

Aktivieren Sie die generative KI für bestimmte Funktionen in Tableau Cloud, indem Sie die folgenden Schritte ausführen.Bei einigen Features können Sie wählen, ob es für eine einzelne Benutzergruppe oder für alle Benutzer auf Ihrer Site aktiviert werden soll.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau für Benutzer in einer Gruppe](#AI_user_groups).

**Hinweis:** Dieses Feature verwendet generative KI, die auf der Einstein-Vertrauensebene basiert. Ihre Daten bleiben durch Daten- und Datenschutzkontrollen, die nahtlos in das Benutzererlebnis integriert sind, sicher und geschützt. Weitere Informationen finden Sie unter [Einstein-Vertrauensebene](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust_layer.htm).

1. Melden Sie sich bei Tableau Cloud als Site-Administrator an.
2. Klicken Sie auf der Site, für die Sie die generative KI-Funktionalität aktivieren möchten, auf Einstellungen.
3. (Optional) Wählen Sie im Abschnitt AI Setting by Feature (KI-Einstellung nach Funktion) das Aktionsmenü![Menü „Aktionen“.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_actions_menu_24x13.png) und dann Einschalten neben Tableau Pulse: Fasst die Erkenntnisse aus kritischen Kennzahlen zusammen und Tableau Pulse: Ergibt bessere semantische Übereinstimmungen bei Erkenntnissen in allen Sprachen, wenn Fragen gestellt werden.Für diese Funktionen ist keine Salesforce-Organisation erforderlich.
4. Melden Sie sich in Ihrer Salesforce-Organisation an.
    
    - Wählen Sie Mit Salesforce verbinden aus.
    - Geben Sie auf der Anmeldeseite von Salesforce die Salesforce-Anmeldeinformationen für die Salesforce-Organisation ein.
        
        - Der Salesforce-Benutzer-ID muss die Berechtigung Anwendungsprofil anpassen zugewiesen sein.Weitere Informationen finden Sie unter [Benutzerfunktionen mit der Profilberechtigung „Anwendung anpassen“](https://help.salesforce.com/s/articleView?id=000386451&type=1) in der Salesforce-Hilfe.
        - In Ihrer Salesforce-Organisation muss generative AI von Einstein aktiviert sein.
        
        ![Salesforce-Anmeldeseite mit Feldern für Benutzernamen und Kennwort und einer blauen Anmelden-Schaltfläche.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_login_sf.png)
    - Wählen Sie auf der Seite Zugriff ermöglichen die OptionZulassen.
    - Nachdem Sie erfolgreich eine Verbindung zu Ihrer Salesforce-Organisation hergestellt haben, können Sie Ihre Verbindung nach Bedarf bearbeiten, testen oder löschen.
        
        ![Site-Einstellung für KI in Tableau mit dem Abschnitt „Verbinden“.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. Wählen Sie für jedes KI-Feature in Tableau, das Sie aktivieren möchten, das Menü „Aktionen“ ![Menü „Aktionen“](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_actions_menu.png) aus, und klicken Sie dann auf Einschalten.Sie können zwischen den folgenden Funktionen wählen:
    
    - Tableau Agent in Pulse: Decken Sie detaillierte Erkenntnisse mit gesprächsbasierten Analysen auf: Ermöglichen Sie es Benutzern, Gruppen von Metriken mithilfe von Tableau Agent in Pulse zu untersuchen.Die Funktion „Tableau Agent in Pulse“ verwendet statistische Algorithmen, um gruppierte Metriken zu untersuchen und Erkenntnisse bereitzustellen, die relevant, interessant und untersuchenswert sind.Weitere Informationen zu dieser Funktion finden Sie unter [Aktivieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
        
        **Hinweis:** Das Feature „Erweiterte Fragen und Antworten (Erkunden)“ wurde in Pulse in Tableau Agent umbenannt.Die Funktionalität bleibt gleich.Nur der Name hat sich geändert.
    - Tableau Agent in der Dokumenterstellung: Erstellt Visualisierungen oder führt Aufgaben für Sie über eine gesprächsorientierte Benutzeroberfläche durch: Ermöglichen Sie Benutzern, mithilfe von Tableau Agent in der Tableau Cloud-Webdokumenterstellung und in Tableau Desktop (Version 2025.1 und höher) Visualisierungen zu erstellen und Berechnungen durchzuführen und zu verstehen.Weitere Informationen zu Tableau Agent finden Sie unter [Erkunden Sie Ihre Daten mit Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein.htm).
    - Tableau Agent in Dashboards: Stellt Dashboard-Zusammenfassungen und -Erkenntnisse bereit und ermöglicht es Benutzern, Fragen zu ihren Daten in natürlicher Sprache zu stellen: Ermöglichen Sie es Dashboard-Verbrauchern, sich schnell eine Übersicht oder Erkenntnisse über ihre Dashboards zu verschaffen sowie die zugrunde liegende Datenquelle abzufragen, um Fragen zu ihren Daten zu stellen.Dashboard-Autoren können den Zugriff auf diese Funktionen steuern und festlegen, welche Arbeitsblätter und Erkenntnisse eingeschlossen werden sollen.Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm).
        
        **Hinweis**: Tableau Agent in Dashboards setzt voraus, dass Benutzer über die Berechtigung „KI-Zugriff“ und „Abfrage vollständiger Daten“ für alle Arbeitsmappen verfügen, in denen sie Tableau Agent verwenden möchten.Die Berechtigung „Abfrage vollständiger Daten“ stellt sicher, dass der Agent Zugriff auf die zugrunde liegenden Daten hat, die er für seine Aktivitäten benötigt.Als Administrator können Sie auch eine Option konfigurieren, damit Benutzer Zugriffsberechtigungen direkt in Tableau Agent anfordern können.Weitere Informationen finden Sie unter [Zulassen, dass Benutzer Berechtigungen für den Zugriff auf Tableau Agent in Dashboards anfordern](#request_permissions) und [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#DashboardAgent).
    - Tableau Agent in Tableau Prep: Schlägt Schritte zum Aufbereiten und Umwandeln Ihrer Daten vor: Ermöglichen Sie Benutzern, mithilfe von Tableau Agent Daten aufzubereiten sowie berechnete Felder und Schemata zu erstellen.Diese Funktion ist in der Tableau Prep-Webdokumenterstellung, in Tableau Cloud und in Tableau Prep Builder (Version 2025.2 und höher) verfügbar.Weitere Informationen zu Tableau Agent in Tableau Prep finden Sie unter [Erstellen von Tableau Prep-Schemata mit Tableau Agent](https://help.tableau.com/current/prep/de-de/prep_einstein.htm).
    - Tableau Agent in Tableau Catalog: Entwirft Asset-Beschreibungen: Ermöglichen Sie Benutzern die automatische Generierung von Beschreibungen für Datenquellen, Arbeitsmappen und Tabellen.Weitere Informationen zur generativen KI in Tableau Catalog finden Sie unter [Verwalten von Webinhalten](https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm).
    - Tableau Knowledge: Verwalten und Optimieren von Geschäftswissen zur Verbesserung der Genauigkeit des KI-Agenten: Verwenden Sie Tableau Knowledge, um verknüpfte Wissensgraphen zu erstellen, die vertrauenswürdige Inhalte aus Tableau Cloud (Arbeitsmappen, Datenquellen, Tabellen) mit organisatorischem Kontext und geschäftlichen Einstellungen kombinieren.Weitere Informationen finden Sie unter „Über Tableau Knowledge“.
        
        ![Abschnitt „KI in Tableau“ der Site-Einstellungen, die die Liste der verfügbaren KI-Funktionen anzeigt.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_agent_264.1.png)

#### Aktivieren von KI in Tableau für Benutzer in einer Gruppe

Sie können Features von KI in Tableau entweder für eine einzelne Benutzergruppe oder für alle Benutzer auf Ihrer Site aktivieren.Derzeit ist diese Option für ausgewählte Funktionen von Tableau Agent in Pulse sowie für Funktionen von Tableau Agent in der Dokumenterstellung und in Tableau Prep verfügbar.Wie Sie für diese KI in Tableau-Features eine Benutzergruppe erstellen, erfahren Sie unter [Erstellen einer Gruppe und Hinzufügen von Benutzern zu dieser Gruppe](https://help.tableau.com/current/online/de-de/to_add_users_groups.htm).

1. Wählen Sie unter KI in Tableau das Menü Aktionen![Menü „Aktionen“.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_actions_menu_24x13.png)für das Feature aus, für das Sie Gruppenzugriff festlegen möchten.
2. Wenn das Feature nicht aktiviert ist, wählen Sie Einschalten aus.
3. Wählen Sie erneut das Menü Aktionen![Menü „Aktionen“.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_actions_menu_24x13.png)und dann Benutzergruppe auswählen aus.
    
    ![Menüpunkt „Benutzergruppe auswählen“ im Menü „Aktionen“.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_actions_group_menu.png)
4. Wählen Sie im Dialogfeld Benutzergruppe auswählen eine einzelne Benutzergruppe aus, und klicken Sie dann auf Übernehmen.Nur Benutzer in dieser Benutzergruppe werden in der Lage sein, für den ausgewählten Bereich von Features auf Tableau Agent zugreifen.Alle anderen Benutzer können zwar auf das Tableau Agent-Symbol klicken, erhalten jedoch einen Berechtigungsfehler angezeigt.
    
    ![Dialogfeld „Benutzergruppe auswählen“.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_select_user_groups.png)
5. Klicken Sie oben auf der Seite auf Speichern, um Ihre Site-Einstellungen zu speichern.

#### Zulassen, dass Benutzer Berechtigungen für den Zugriff auf Tableau Agent in Dashboards anfordern

Um Tableau Agent in Dashboards zu verwenden, müssen Benutzern sowohl die Berechtigungen KI-Zugriff als auch Vollständige Datenabfrage für die Arbeitsmappe erteilt worden sein.Benutzern, die Tableau Agent ohne diese Berechtigungen öffnen, können Sie es erlauben, diese Berechtigungen direkt von der Dashboard-Ansicht aus anzufordern.Wenn aktiviert, sieht der Benutzer beim Öffnen von Tableau Agent in einem Dashboard die Option Zugriff anfordern.Eine E-Mail mit einer Zugriffsanforderung wird an den Inhalts- oder Projektbesitzer gesendet, der ihnen dann die erforderlichen Berechtigungen gewähren kann.

1. Melden Sie sich als Site-Admin in Ihrer Tableau Cloud-Site an.
2. Klicken Sie im Navigationsbereich auf Einstellungen.
3. Scrollen Sie auf der Registerkarte Allgemein zum Abschnitt Zugriff für KI-Funktionen anfordern.
4. Aktivieren Sie das Kontrollkästchen für Zulassen, dass Benutzer Berechtigungen für „KI-Zugriff“ und „Vollständige Datenabfrage“ anfordern.
    
    ![Dialogfeld „Site-Einstellung“ zum Aktivieren der Option „Zugriff für KI-Funktionen anfordern“.](/tableau/current/de-de/online/de-de/Img/tab_gai_dashboard_site_settings_request_access.png)
5. Klicken Sie oben oder unten auf der Seite „Einstellungen“ auf Speichern.

## Aktivieren von KI in Tableau mithilfe einer neuen Test-Site in Tableau Cloud

Sie können KI in Tableau auf einer neuen Tableau-Site testen, indem Sie sich für eine kostenlose Testversion von Tableau Cloud anmelden.Um Ihre Testversion zu starten, füllen Sie dieses [Formular](https://www.tableau.com/de-de/products/trial) aus oder wenden Sie sich an Ihren Kundenbetreuer.Sobald Sie sich angemeldet haben, erhalten Sie Zugriff auf eine neue Tableau Cloud-Site.

Als Testbenutzer werden die meisten Konfigurationen für Sie durchgeführt.Während Anfragen in der Testversion kostenlos sind, gelten möglicherweise Beschränkungen hinsichtlich der Anzahl der Anfragen, die Sie pro Stunde stellen können.

Die Testversion der neuen Site von Tableau Cloud umfasst die folgenden KI-Funktionen in Tableau.

- Tableau Agent in Pulse.Erkenntniszusammenfassungen in Tableau Pulse und die semantische Zuordnung in Tableau Pulse beim Stellen von Fragen erfordern kein Tableau+. Daher benötigen Sie keine Test-Site, um diese Funktionen zu aktivieren.
- Tableau Agent-Funktionen in der Webdokumenterstellung, Tableau Desktop (Version 2025.1 und höher) und Tableau Prep Builder (Version 2025.2 und höher).
- Tableau Agent in Dashboards.

Die folgenden Funktion und Optionen sind bei Verwendung der Testversion nicht verfügbar:

- Tableau Agent in Tableau Catalog
- Tableau Knowledge
- Anpassen der Datenmaskierung
- Audit-Trail in der Data Cloud

> [!TIP]
> 
> **Tipp:** Eine Testversion aller KI-Funktionen in Tableau kann nicht zu einer bestehenden Tableau Site hinzugefügt werden.Sie können jedoch Tableau Agent in Pulse auf einer vorhandenen Site ausprobieren.Weitere Informationen erhalten Sie unter [Testen von Tableau Agent auf einer vorhandenen Site](#Try-AI-Discover).

Führen Sie die folgenden Schritte aus, um mit der Verwendung von KI in Tableau zu beginnen:

1. Melden Sie sich als Site-Administrator bei Ihrer Testversion der Tableau Cloud-Site an.
2. Wählen Sie Einstellungen aus.
3. Wählen Sie im Abschnitt KI in Tableau, KI-Einstellungen nach Feature das Menü Menü![Menü „Aktionen“](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_actions_menu.png) und dann Einschalten aus.
    
    **Hinweis**: Bei einigen Features können Sie wählen, ob es für eine einzelne Benutzergruppe oder für alle Benutzer auf Ihrer Site aktiviert werden soll.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau für Benutzer in einer Gruppe](#AI_user_groups).
    
    ![Die Seite mit den Site-Einstellungen für KI in Tableau, auf der Sie KI-Funktionen für Ihre Test-Site aktivieren können.](/tableau/current/de-de/online/de-de/Img/tab_gai_admin_trials_264.1.png)
4. Sie können zwischen den folgenden Funktionen wählen:
    
    - Tableau Pulse-Erkenntniszusammenfassungen: Fasst zentrale Erkenntnisse zu den Metriken zusammen, denen Benutzer folgen: Damit können sich Benutzer personalisierte Erkenntniszusammenfassungen anzeigen lassen und sich eine schnelle Übersicht über wichtige Änderungen an ihren Metriken verschaffen.Weitere Informationen zur generativen KI in Tableau Pulse finden Sie unter [KI in Tableau für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
    - Tableau Pulse – Semantischer Abgleich: Erzielt in jeder Sprache bessere Übereinstimmungen bei Erkenntnissen für „Fragen und Antworten“: Ermöglichen Sie Benutzern, die besten semantischen Ergebnisse zu erzielen, wenn sie in einer beliebigen Sprache in „Fragen und Antworten“ einen einzelnen Messwert untersuchen.Weitere Informationen zu diesem Feature finden Sie unter [Aktivieren von verbessertem semantischem Abgleich bei „Fragen und Antworten“ in Tableau](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau).
    - Tableau Agent in Pulse: liefert detaillierte Erkenntnisse mit dialogbasierten Analysen: Ermöglicht Benutzern, Gruppen von Metriken mithilfe von Tableau Agent in Pulse zu untersuchen und relevante und aufschlussreiche Erkenntnisse zu gewinnen.Weitere Informationen zu dieser Funktion finden Sie unter [Aktivieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
    - Tableau Agent in der Dokumenterstellung: Erstellt Visualisierungen oder führt Aufgaben über eine gesprächsorientierte Benutzeroberfläche durch: Ermöglichen Sie Benutzern mithilfe von Tableau Agent Visualisierungen zu erstellen sowie Berechnungen durchzuführen und zu verstehen.Weitere Informationen zu Tableau Agent in Tableau Cloud-Webdokumenterstellung finden Sie unter [Erkunden Sie Ihre Daten mit Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein.htm).
    - Tableau Agent in Dashboards: Stellt Dashboard-Zusammenfassungen und -Erkenntnisse bereit und ermöglicht es Benutzern, Fragen zu ihren Daten in natürlicher Sprache zu stellen: Ermöglichen Sie es Dashboard-Verbrauchern, sich schnell eine Übersicht oder Erkenntnisse über ihre Dashboards zu verschaffen sowie die zugrunde liegende Datenquelle abzufragen, um Fragen zu ihren Daten zu stellen.Dashboard-Autoren können den Zugriff auf diese Funktionen steuern und festlegen, welche Arbeitsblätter und Erkenntnisse eingeschlossen werden sollen.Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm).Sie müssen sich zunächst anmelden, um diese Funktion zu aktivieren.
        
        **Hinweis**: Tableau Agent in Dashboards setzt voraus, dass Benutzer über die Berechtigung „KI-Zugriff“ und „Abfrage vollständiger Daten“ für alle Arbeitsmappen verfügen, in denen sie Tableau Agent verwenden möchten.Die Berechtigung „Abfrage vollständiger Daten“ stellt sicher, dass der Agent Zugriff auf die zugrunde liegenden Daten hat, die er für seine Aktivitäten benötigt.Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#DashboardAgent).
    - Tableau Agent in Tableau Prep: Schlägt Schritte zum Aufbereiten und Transformieren Ihrer Daten vor: Ermöglicht Benutzern die Verwendung von Tableau Agent zum Aufbereiten ihrer Daten sowie zum Erstellen berechneter Felder und von Schemata.Diese Funktion ist in der Tableau Prep-Webdokumenterstellung, in Tableau Cloud und in Tableau Prep Builder (Version 2025.2 und höher) verfügbar.Weitere Informationen zu Tableau Agent in Tableau Prep finden Sie unter [Erstellen von Tableau Prep-Schemata mit Tableau Agent](https://help.tableau.com/current/prep/de-de/prep_einstein.htm).
5. Navigieren Sie zu einer Tableau Arbeitsmappe, einem Dashboard oder einem Tableau Prep-Schema und wählen Sie das Tableau Agent-Symbol ![Tableau Agent-Symbol.](/tableau/current/de-de/online/de-de/Img/tab_gai_desktop_agent_icon.png) aus, um den Tableau Agent-Bereich zu öffnen und eine Anfrage einzugeben.Damit das Symbol angezeigt wird, müssen Benutzer in Tableau Prep Builder bei der Cloud-Site mit aktivierter KI in Tableau angemeldet sein.

**Wichtig**: Um KI in Tableau nach Ablauf Ihrer Testversion auf Ihrer Produktions-Site zu verwenden, müssen Sie Tableau Cloud+ oder Tableau+ erwerben, eine Verbindung zu einer Salesforce-Organisation herstellen, in der die generative Einstein-KI eingerichtet ist, und die oben auf dieser Themenseite beschriebenen Konfigurationsschritte ausführen.

## Testen von Tableau Agent auf einer vorhandenen Site

Sie können Tableau Agent in Pulse auf Ihrer vorhandenen Tableau-Site mit der Site-Einstellung „KI ausprobieren“ testen.Diese kostenlose Testversion ist 60 Tage lang gültig und auf die Funktion „Tableau Agent in Pulse“ beschränkt.Weitere Informationen finden Sie unter [Ausprobieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/tableau_gai_trial.htm).Tableau Agent in Pulse hieß früher „Erweiterte Fragen und Antworten (Erkunden)“.

> [!TIP]
> 
> **Tipp:** Das Testen von KI auf bestehenden Tableau Sites bietet keinen Zugriff auf Tableau Agent für die Webdokumenterstellung oder Dashboards.Wenn Sie andere Features von KI in Tableau ausprobieren möchten, müssen Sie sich für eine Testversion für eine neue Site von Tableau Cloud anmelden.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau mithilfe einer neuen Test-Site in Tableau Cloud](#GenAI_trial).

Wenn Sie nicht über Tableau+, aber über eine vorhandene Tableau Cloud-Site verfügen, können Sie Tableau Agent mit der Site-Einstellung „KI ausprobieren“ testen.

Sie können die folgenden Funktionen von KI in Tableau ausprobieren:

- Tableau Agent in Pulse
- Tableau Agent in Tableau Prep (Version 2026.3.1 und höher)

Diese kostenlose Testversion ist 60 Tage lang gültig und nur auf diese Funktionen von Tableau Agent beschränkt.Tableau Agent in Pulse hieß früher „Erweiterte Fragen und Antworten (Erkunden)“.Weitere Informationen finden Sie unter [Ausprobieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/tableau_gai_trial.htm).Weitere Informationen zu Tableau Agent in Tableau Prep finden Sie unter [Kostenloses Ausprobieren von Tableau Agent in Prep](https://help.tableau.com/current/prep/de-de/prep_einstein.htm#try-tableau-agent-in-prep-for-free).

### Starten Ihrer Testversion

**Hinweis**: Bevor Sie die Testversion für Tableau Pulse starten, stellen Sie sicher, dass sie bereits auf Ihrer Site eingerichtet ist.Informationen zum Aktivieren von Tableau Pulse finden Sie unter [Einrichten Ihrer Site für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm).

Es gibt keine Möglichkeit, den Testzeitraum zu unterbrechen, nachdem er gestartet wurde.Beim Starten der Testversion werden Tableau Agent in Pulse und Tableau Agent in Tableau Prep für Ihre Site automatisch aktiviert.Sie können einzelne Funktionen deaktivieren, sobald Sie den Testzeitraum gestartet haben.Der Testzeitraum läuft jedoch über die gesamte Dauer von 60 Tagen weiter.

1. Wählen Sie im Navigationsbereich von Tableau Cloud die Option Einstellungen aus.
2. Wählen Sie unter KI in Tableau > KI ausprobieren den Punkt Kostenlose Testversion starten aus.
3. Wählen Sie oben auf der Seite Speichern aus.
    
    ![Site-Einstellung „KI in Tableau“ zum kostenlosen Ausprobieren von KI.](/tableau/current/de-de/online/de-de/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

Für die Testversion ist keine weitere Konfiguration erforderlich.KI in Tableau wird durch die generative Einstein-KI in Salesforce unterstützt, doch Sie müssen Ihre Tableau Site für die Dauer des Tests nicht mit Salesforce verbinden.Die Testversion stellt automatisch eine Verbindung zu einer freigegebenen Salesforce-Organisation her.

### Beschränken der Testversion auf bestimmte Benutzer

Standardmäßig ist Tableau Agent in Tableau Pulse und Tableau Prep für alle Benutzer auf Ihrer Site verfügbar.Wenn Sie möchten, dass nur eine Teilmenge Ihrer Benutzer Tableau Agent in Tableau Prep testen kann, können Sie den Zugriff auf bestimmte Benutzergruppen beschränken.

1. Wählen Sie im Navigationsbereich von Tableau Cloud die Option Einstellungen aus.
2. Wählen Sie unter KI in Tableau > KI-Einstellungen nach Feature das Menü „Aktionen (...)“ für die gewünschte Funktion aus.
3. Wählen Sie Benutzerzugriff aus.
4. Wählen Sie die Benutzergruppen aus, auf die der Zugriff beschränkt werden soll, und klicken Sie dann auf Übernehmen.
    
    ![Dialogfeld „Benutzergruppe auswählen“.](/tableau/current/de-de/online/de-de/Img/tab_gai_site_setting_select_user_groups.png)
5. Wählen Sie oben auf der Seite **Speichern** aus.