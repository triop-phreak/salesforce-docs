---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75bd54f3cbb621bd169fad3c0b42a8d0fbbfaa3f5c1fa32e87798d8e138ae80c
title: Set Up Intelligence Reports on Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_hyper.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_hyper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c871963ac6dfa5e260e2e11b1811bd482e55aef9552d7c598aa86e8e59c2b3
description: Create a connection between Data 360 and Marketing Cloud Engagement to use Intelligence reports on Data 360. Intelligence Reports provisioned for Marketing Cloud Engagement based on Salesforce Tableau Semantic Layer and the standard MCE data streams bundles. Intelligence Reports use Data 360 credits.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up Intelligence Reports on Hyperforce

Create a connection between Data 360 and Marketing Cloud Engagement to use Intelligence reports on Data 360. Intelligence Reports provisioned for Marketing Cloud Engagement based on Salesforce Tableau Semantic Layer and the standard MCE data streams bundles. Intelligence Reports use Data 360 credits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note You can't use Hyperforce to access intelligence Reports on Marketing Cloud Engagement. Instead, log in to Data 360 and create an intelligence report in Data 360 Reports.

Data 360 stores and processes your engagement data for Intelligence Reports. Using Data 360 features for Intelligence Reports can result in additional costs. See [https://help.salesforce.com/s/articleView?id=mktg.mc\_dat\_hyper\_billing.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_hyper_billing.htm&type=5&language=en_US).

To set up Intelligence Reports on Hyperforce, complete these steps.

1. Set up a Marketing Cloud Connection in Data 360. See [https://help.salesforce.com/s/articleView?id=data.c360\_a\_set\_up\_marketing\_cloud\_connection.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_marketing_cloud_connection.htm&type=5&language=en_US)
2. Install the Email Studio and MobilePush data bundles for the new connection. See [https://help.salesforce.com/s/articleView?id=data.c360\_a\_starter\_data\_bundles.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=data.c360_a_starter_data_bundles.htm&type=5&language=en_US) and [https://help.salesforce.com/s/articleView?id=data.c360\_a\_create\_marketing\_cloud\_data\_stream.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_data_stream.htm&type=5&language=en_US)
3. - Intelligence Reports on Data 360 supports only the Email Studio & MobilePush bundle.
    - If you don't use Mobile Push in Marketing Cloud Engagement, don't deploy the Mobile Push data streams.
    - If you add new business units to Marketing Cloud in the future, return to this step and add them so that they can be included in your Intelligence Reports.
    - Data provisioning can take up to 24 hours from the time the bundles are configured.
    - If you have a **pre** **existing** Email and/or Mobile Push bundle already deployed, either delete them and redeploy or use the following Connect-API to Self Service deploy the Intelligence Reports SDM:
        - New Connect API - McrLightWeightMigration - ad hoc deploys the SDM for a specific Org.
        - API: /cdp/lightweight-migration
        - METHOD: POST
        - Args:
            - deploySdmOnly : boolean - if true deploys the SDM objects only - does not effect any existing DLOs, DMOs, DMO mappings. - recommended value = true
            - bundle: String (EMAIL / MOBILE / ALL ) - ALL deploys both bundles if applicable.
4. To access Intelligence Reports, log in to Data 360 and set up an intelligence report in Data 360 Reports. See [https://help.salesforce.com/s/articleView?id=data.datacloud\_reports\_dashboards\_overview.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&type=5&language=en_US)
5. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note When you use Intelligence Reports, your engagement data is stored and processed in Data 360. Using Data 360 features for Intelligence Reports has billing implications. Data 360 services and usage impacts the consumption of credits used for billing.

- **[Billing Considerations for Intelligence Reports on Hyperforce](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_hyper_billing.htm&release=264.0.0&type=5)**  
    When you use Intelligence Reports on Hyperforce, your engagement data is stored and processed in Data 360, which has billing implications. Data 360 services and usage impacts the consumption of credits used for billing.