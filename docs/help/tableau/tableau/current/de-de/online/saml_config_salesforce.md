---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0b3c53b0aca621ba2b4adedb3d049e54b9e7dae5d328a8bda52912b474c4b45
title: Konfigurieren von SAML mit Salesforce
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/de-de/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab50fd392dfcfe5898d16a5a546a7f7693b108a505888f2fd935906ece5e131a
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von SAML mit Salesforce

Wenn Sie Salesforce als Ihren SAML-Identitätsanbieter (IdP) konfiguriert haben, verwenden Sie die Informationen in diesem Thema zusätzlich zu der Salesforce-Dokumentation, um Tableau Cloud oder Tableau Cloud Manager (TCM) zu Ihren Single Sign-On-Anwendungen hinzuzufügen.

**Hinweise:** 

- Diese Schritte beziehen sich auf die Salesforce-Anwendung und können ohne unser Wissen geändert werden. Wenn die hier beschriebenen Schritte nicht mit Ihren Bildschirmanzeigen in Salesforce übereinstimmen, können Sie die allgemeinen [SAML-Konfigurationsschritte](https://help.tableau.com/current/online/de-de/saml_config_site.htm#SAML) zusammen mit der Salesforce-Dokumentation verwenden.
- Ab Februar 2022 ist MFA (Multi-Faktor-Authentifizierung) mit Salesforce für Tableau Cloud und Salesforce erforderlich.
- Die Konfigurationsschritte im IdP können in einer anderen Reihenfolge erfolgen als in Tableau Cloud oder TCM.

## Schritt 1: Konfigurieren von SAML in Tableau Cloud oder TCM

Zum Konfigurieren der Salesforce-Anwendung benötigen Sie Informationen aus den Tableau Cloud oder TCM-SAML-Einstellungen.

1. Melden Sie sich bei Tableau Cloud als Site-Administrator an, und wählen Sie Einstellungen > Authentifizierung.
2. Klicken Sie auf der Registerkarte Authentifizierung auf die Schaltfläche Neue Konfiguration, wählen Sie in der Dropdown-Liste „Authentifizierung“ den Eintrag SAML aus, und geben Sie dann einen Namen für die Konfiguration ein.
    
    ![Screenshot der Seite „Neue Konfiguration“ aus den Authentifizierungseinstellungen einer Tableau Cloud-Site](/tableau/current/de-de/online/de-de/Img/saml_config_site3.png)
    
    **Hinweis:** Konfigurationen, die vor Januar 2025 (Tableau 2024.3) erstellt wurden, können nicht umbenannt werden.

Gehen Sie alternativ in TCM wie folgt vor:

1. Melden Sie sich in TCM als Site-Administrator an und wählen Sie Einstellungen > Authentifizierung.
2. Wählen Sie die Aktivieren einer zusätzlichen Authentifizierungsmethode und dann SAML aus der Dropdown-Liste „Authentifizierung“.
3. Klicken Sie auf den Dropdown-Pfeil Konfiguration (erforderlich).

## Schritt 2: Konfigurieren der „Tableau Cloud\-Anwendung“ in Ihrem IdP

Um einen Dienstanbieter in Ihre Salesforce-Organisation zu integrieren, verwenden Sie eine externe Client-Anwendung, die SAML 2.0 implementiert. Weitere Informationen finden Sie unter [Konfigurieren der SAML 2.0-Einstellungen und -Richtlinien der externen Client-Anwendung](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5) in der Salesforce-Hilfe.

Alternativ dazu können Sie auch die unter [Konfigurieren von SSO von Salesforce zu Tableau Cloud](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5) (veraltet) beschriebenen Schritte ausführen, wenn mit Salesforce verbundene Apps noch für Sie verfügbar sind.

## Schritt 3: Hinzufügen von Benutzern zur SAML-fähigen Tableau Cloud\-Site oder TCM

1. Wechseln Sie nach Abschluss der Salesforce-Konfigurationsschritte zu Ihrer Tableau Cloud\-Site oder TCM zurück.
2. Schließen Sie die SAML-Konfiguration ab, indem Sie die Benutzer hinzufügen, die Sie auf der Seite „Salesforce-Anwendungsprofilzuweisung“ zu Tableau Cloud oder TCM zugewiesen haben, und vorhandene Tableau Cloud\- bzw. TCM-Benutzer auswählen, oder fügen Sie neue Benutzer hinzu, die Sie für SAML zulassen möchten.
    
    Wenn Sie Benutzer hinzufügen oder importieren, legen Sie auch deren Authentifizierungstyp fest. Auf der Benutzerseite können Sie den Authentifizierungstyp der Benutzer jederzeit ändern, nachdem Sie sie hinzugefügt haben. Weitere Informationen finden Sie unter einem der folgenden Themen:
    
    - [Hinzufügen von Benutzern zu einer Site](https://help.tableau.com/current/online/de-de/sites_addusers.htm) oder [Importieren von Benutzern](https://help.tableau.com/current/online/de-de/users_import.htm) für Tableau Cloud
    - [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm) für TCM