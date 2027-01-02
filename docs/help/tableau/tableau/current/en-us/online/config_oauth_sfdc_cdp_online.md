---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fb199678e7b9b0cebf7cc850dca1466942393a693bfc6b4d142ea75bfe8345d
title: Connect Tableau Cloud Web Authoring to Salesforce Data Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/en-us/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: adaf5d18c0e3099761af69d09a9179600d0e26dbd5937383bd5ec96b1149b6b4
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Skip to main content](#main-content)

# Connect Tableau Cloud Web Authoring to Salesforce Data Cloud

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

The Salesforce Data Cloud connector was released in Tableau Cloud October 2023. This connector seamlessly connects Tableau to Data Cloud, and is available for Tableau Desktop, Tableau Cloud, Tableau Server, and Tableau Prep. Compared to the older CDP connector, the Salesforce Data Cloud connector is easier to connect with, shows object labels instead of API names, and is powered by accelerated queries.

**Note**: Data Cloud was previously called Customer Data Platform (CDP). The Customer Data Platform connector was deprecated in October 2023, was made unavailable for new connections in Tableau Cloud June 2024, and is removed entirely from Tableau Cloud October 2024 and later. Existing assets that use the CDP connector must be recreated using the Salesforce Data Cloud connector.

Connect Tableau Cloud Web Authoring to the Customer Data Platform by completing the following steps.

1. From an Explore page, select New, then Workbook. Or select the Data menu, then New Data Source.
2. In the Connect to Data window, select the Connectors tab.
3. Select Salesforce Data Cloud.
4. Log in and allow access when prompted.
5. Select the Data space. Data spaces represent a logical segregation of the data in Data Cloud. Data spaces didn't exist before the Salesforce June' 23 release.
6. Use Object to filter by the type of Data Cloud object, or select All Objects.