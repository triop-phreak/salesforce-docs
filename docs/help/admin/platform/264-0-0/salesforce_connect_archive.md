---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b0a369ddf9233c9b7178933072da392f5d2bb5221a84525c965f5445ade0dc0
title: Access External Data with the Salesforce Connect Adaptor for Salesforce Archive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/salesforce_connect_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.salesforce_connect_archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e806c3cf326581bdb82afcc70f733cd1f1bb8c768932fae766e78f814256973e
description: Connect your users to data that’s stored in a Salesforce Archive data store.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Access External Data with the Salesforce Connect Adaptor for Salesforce Archive

Connect your users to data that’s stored in a Salesforce Archive data store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Archive license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note This content relates to Salesforce Archive. Read about Archive in the [Own from Salesforce Knowledge Base](https://support.owndata.com/s/salesforce-subtopics).

Before you begin:

Make sure that your archive store contains data. If your archive store is empty or not yet provisioned for your org, errors can occur with the Salesforce Connect setup process.

To set up Salesforce Connect with the Salesforce Archive adaptor, complete these high-level steps.

1. [Set up your Salesforce Archive data store as an external data source](https://help.salesforce.com/s/articleView?id=platform.archive_external_data_define.htm&release=264.0.0&type=5 "Give users access to the data in your Salesforce Archive data store.").
2. Activate the objects that you want to access in your data store.
    1. From the Salesforce Archive app, click the **Data Stores** tab.
    2. In the dropdown menu for your data store, click **Configure Objects**.
    3. In the Activated column, select the objects that you want to access.
    4. Click **Save Settings**.
3. Create external objects in Salesforce to represent the data in your data store. Complete this step using one of two methods.
    - [Validate and sync](https://help.salesforce.com/s/articleView?id=platform.ext_data_sync_database.htm&type=5&language=en_US) your external data source (recommended). This method automatically creates external objects and maps them to the data in your archive data store.
    - [Define external objects manually](https://help.salesforce.com/s/articleView?id=platform.external_object_define.htm&type=5&language=en_US). Use this method only if you want to customize the object names and manually create the object fields.
4. View the external objects.
    
    To view records on the external objects, you can:
    
    - [Create custom tabs](https://help.salesforce.com/s/articleView?id=platform.archive_view_custom_tabs.htm&release=264.0.0&type=5 "To view the external objects that you synced with your Salesforce Archive data store, you can create custom object tabs."). This method displays records directly within the Salesforce UI.
    - [Query the external objects](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql.htm) using Salesforce Object Query Language (SOQL).

- **[Define an External Data Source for Salesforce Connect–Salesforce Archive](https://help.salesforce.com/s/articleView?id=platform.archive_external_data_define.htm&release=264.0.0&type=5)**  
    Give users access to the data in your Salesforce Archive data store.
- **[Use Custom Tabs to View Data in a Salesforce Archive Data Store](https://help.salesforce.com/s/articleView?id=platform.archive_view_custom_tabs.htm&release=264.0.0&type=5)**  
    To view the external objects that you synced with your Salesforce Archive data store, you can create custom object tabs.