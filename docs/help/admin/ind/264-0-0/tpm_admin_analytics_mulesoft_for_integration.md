---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1a493a62a24841c8acba5f4511ca30c6d515b171577e22c40317a06e4e2c065
title: Leverage Mulesoft for Data Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_mulesoft_for_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_mulesoft_for_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc0482b7510af6534b290cb636f076c69e9f3616d8f89da689754682b48acd4c
description: Use Mulesoft as a middleware to integrate data for TPE analytics.
products:
  - Consumer Goods
release: "264"
---
# Leverage Mulesoft for Data Integration

Use Mulesoft as a middleware to integrate data for TPE analytics.

To set up data integration using Mulesoft:

- Understand Data Source: Ensure that the data (Promotions, Promotion Tactics, and Account Plan Data) exported from TPM is in CSV format. The CSV file export for a configured integration metadata report is initiated with endpoints provided by the RTR gateway.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note To avoid errors when creating dashboards and widgets, do not use the same labels for multiple KPIs when configuring the KPI definitions.
- Download and configure MuleSoft Accelerator for Consumer Goods (TPE APIs)
    - RCG Data Normalization Process API
        
        - Exports Data from Hyperforce
            - Configure a scheduled job that triggers APIs to export data from Hyperforce
            - Configure business objects for Promotion, Promotion tactic, Account plan, and Exported measure codes including datasetPrefix, objectPrefix, metaName, businessYear, salesOrg, datasetName, and recipeDatasetPathway
        - Converts data into the required format for CRM Analytics
        - Export Data to CRM Analytics: Leverages Salesforce CRM Analytics Connector to import data to CRM Analytics
            - MuleSoft converts the CSV data as per CRM Analytics requirements. The External Data API uploads .csv files, and you can optionally specify the structure of your data by defining metadata in JSON format.
                
                ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
                
                Note The data and metadata files are used to populate a dataset with the external data. For more information on formatting CSV data and JSON metadata, see the Analytics Extended Metadata (XMD) Developer Guide.
        
        - Triggers the Recipe API on the dataset pathway
        - Retrieves the File: After the CSV file is successfully downloaded by MuleSoft, it sends the Commit API to Hyperforce.
    - RCG Hyperforce System API
        - Configure host, credentials, client ID, and client secret for Hyperforce RTR classes
        - Checks the status of the job for Ready status in the Hyperforce System API at a configured frequency

- When the status of the job is Ready, the Data Normalization Process API invokes the Hyperforce System API to get the file in .csv.gz format.
- For more information on integrating Industries Cloud apps with external systems, see [Industry Integration Solutions](https://help.salesforce.com/s/articleView?id=ind.industry_integration_solutions.htm&type=5&language=en_US) and [MuleSoft Accelerator for Consumer Goods](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-consumergoods/minor/5.3/pages/phi-ime/Use%20case%203%20-%20Trade%20promotion%20effectiveness/).

- **[MuleSoft Accelerator for Consumer Goods](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_mulesoft_accelerator_cg.htm&release=264.0.0&type=5)**  
    MuleSoft Accelerator for Consumer Goods provides pre-built technical assets and blueprints to help customers solve critical integration for TPE.
- **[Salesforce CRM Analytics Connector](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_salesforce_connector.htm&release=264.0.0&type=5)**  
    The Salesforce CRM Analytics Connector by Mulesoft establishes a connection to the External Data API for TPE.