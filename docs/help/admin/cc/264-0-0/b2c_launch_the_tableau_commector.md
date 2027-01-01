---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21fd3884b4593032879e61433a94004d71154bfdeb1ed2860f439ced230396ee
title: Launch the Tableau Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_launch_the_tableau_commector.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_launch_the_tableau_commector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15abdbe47baff5d28ac69e6a94ef392f5771fd094edf33b7d3c06aeb18b7683d
description: From the Tableau desktop application, launch the connector as a web data connector to connect B2C Commerce data to Tableau.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Launch the Tableau Connector

From the Tableau desktop application, launch the connector as a web data connector to connect B2C Commerce data to Tableau.

1. Click **Web Data Connector**.
2. In the popup, enter the data connector URL https://ccac.analytics.commercecloud.salesforce.com/twdc/.
3. In the B2C Commerce Account Manager login, enter your Account Manager API Client ID and password.
4. Click **Log in**.
5. Select you data subject areas.
    1. Click the subject area tile for the data want to access in Tableau.
    2. If your B2C Commerce implementation has multiple realms, from the Realm dropdown, select the realm from where you want to analyze data.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note The connector pulls data from all sites assigned to the selected realm.
6. Select the attribute and metrics that you want to use. To select all attributes, select **Attributes**. To select all metrics, select **Metrics**. To select all attributes and all metrics, select **FIELDS**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note To minimize query time, select only the attributes and metrics that you need for your query.
7. Set the date range that you want to evaluate. The maximum is 3 months. View any past data for which you have data up to a 3-month range.
8. Click **Create Datasource**.
    
    Tableau imports your data. From this point you use Tableau to create your data visualizations.