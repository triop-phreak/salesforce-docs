---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a98ff6ec4a2f7bcad508626c479eeaf3ad25e64a9762b406b083ea9f510cd22
title: Konfigurieren von CORS in Salesforce.com für die Einstein Discover-Integration in Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/server/de-de/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aab6350f29093259ceac7ae049e90a406e26c8e1991fd18420d777b98ab66723
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von CORS in Salesforce.com für die Einstein Discover-Integration in Tableau Server

In Version 2021.1.0 wurde die Möglichkeit hinzugefügt, Einstein Discovery-Vorhersagen in Tableau-Dashboards zu integrieren. Sie können dies mithilfe der Einstein Discovery-Dashboarderweiterung tun. Eine Voraussetzung dafür ist die Konfiguration von Cross-Origin Resource Sharing (CORS) in der Salesforce-Organisation, die das Tableau-CRM hostet und das Modell und die Vorhersagen enthält, die verwendet werden sollen.

Diese Vorgehensweise erklärt, wie ein Administrator in einer Salesforce.com-Organisation diese Konfiguration durchführen würde. Weitere Informationen zu CORS finden Sie in der Salesforce-Dokumentation [Konfigurieren der Salesforce CORS-Zulassungsliste](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Konfigurieren von CORS für Einstein Discovery.

**Hinweis:** Diese Vorgehensweise dokumentiert den Prozess in Salesforce Lightning. Wenn Sie die übliche Schnittstelle verwenden, kann sich die Navigation unterscheiden, aber die Konfiguration ist identisch.

1. Melden Sie sich bei Ihrem Salesforce.com-Entwicklerkonto an, klicken Sie oben rechts auf Ihren Benutzernamen, und wählen Sie anschließend Setup aus.
    
    ![Ein Zahnradsymbol mit einem Tooltip mit der Aufschrift „Setup“.](/tableau/current/de-de/server/de-de/Img/config_oauth_einstein_cxapp_setup.png)
2. Suchen Sie in der linken Navigationsspalte nach "cors" und wählen Sie CORS aus.
    
    ![Suchfeld mit eingegebenem CORS als Suchbegriff und Anzeige des CORS-Suchergebnisses.](/tableau/current/de-de/server/de-de/Img/config_cors_einstein_search.png)
3. Klicken Sie unter CORS im Abschnitt Zulässige Ursprungsliste auf Neu.
    
    ![Fenster für das CORS-Setup mit der angezeigten Liste der zulässigen Ursprünge und einem Cursor über der Schaltfläche „Neu“.](/tableau/current/de-de/server/de-de/Img/config_cors_einstein_new.png)
4. Geben Sie in Bearbeiten der zulässigen CORS-Ursprungsliste die URL Ihres Tableau Servers ein, beginnend mit "https://".
    
    ![Fenster für das CORS-Setup mit einem eingegebenen Original-URL-Muster und einem Cursor über der Schaltfläche „Speichern“.](/tableau/current/de-de/server/de-de/Img/config_cors_einstein_allow_list.png)
    
    Weitere Informationen zum URL-Muster finden Sie in der Salesforce-Entwicklerdokumentation: [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Klicken Sie auf Speichern.