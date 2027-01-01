---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 444bdd9f0c856bce326c9cfb60d5e6eddba4cd0e50726ffa9dbfce876e08e729
title: Using Currencies in Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_multi_currency_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_multi_currency_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45f7e0cae5483ecec0467fb4c9c70d39cb16994b13377e26e221e43d742ca628
description: Data Cloud uses the currencies and static exchange rates configured in your Salesforce CRM org and applies them to data transforms, calculated insights, segmentations, reports, and other processes.
products:
  - Data 360
release: "264"
---
# Using Currencies in Data Cloud

Data Cloud uses the currencies and static exchange rates configured in your Salesforce CRM org and applies them to data transforms, calculated insights, segmentations, reports, and other processes.

In a single-currency organization, Data Cloud syncs its currency data from your Salesforce org using this process.

- After the Salesforce CRM connector to Data Cloud is automatically set up, Salesforce creates a static rate data lake object (DLO) named `Static_Currency_Rates_<CRM orgID>` and a static rate conversion data model object (DMO) named `Static_Currency_Rates_<CRM orgID>` for the currency data. If the CRM connector has an alias, then the alias replaces `<CRM orgID>` in the name.
- The Salesforce CRM connector syncs active and inactive currencies and static conversion rates to the associated currencies connection in Data Cloud.
- When the Salesforce admin adds currencies or updates the conversion rate in a Salesforce CRM org, Data Cloud syncs these changes, and the static rate conversion DMO is updated within a few minutes.

In a multiple-currency organization, Data Cloud uses the same process to sync its currency data from each connected Salesforce org and follows a similar naming convention for the DLO and DMOs it creates. In addition to the DLO and DMOs, Salesforce creates a data stream named `Static_CurrencyType_<CRM orgID>`. Each CRM org manages its own currencies and conversion rates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note We recommend not adding formula fields to the data stream.

- If an org context is present for the Data Cloud query, Data Cloud uses the conversion rate from the org. For example, Data Cloud applies the currency conversion rates from a logged-in user’s org when:
    - The user’s actions trigger queries on Data Explorer or Data Cloud reports
    - The user executes SQL or SOQL queries using an API
- If an org context isn’t present for the Data Cloud query, Data Cloud applies the default conversion rates. Examples include background and service processes such as data pipelines running data transforms, segmentation, and activation.

- Data Cloud applies these conversion rates.
    
     
    | Data Cloud Process | Org Used for Conversion Rate |
    | --- | --- |
    | Data transforms, data actions, insights, segmentation, and activation | Default CRM org. The first CRM org connected to Data Cloud is the default org unless the admin changes it. |
    | Data Cloud query services | User’s logged-in org. A user can override these rates using SQL statements. |
    | SOQL queries on Data Cloud objects | User’s logged-in org. A user can’t override these rates using SOQL statements. |

- **[Considerations for Using Multiple Currencies in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_multi_currency_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using multiple currencies in Data Cloud.
- **[Billing Considerations for Multi-Currency Usage](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_multi_currency.htm&release=264.0.0&type=5)**  
    Use of multiple currencies in Data 360 impacts the consumption of credits in these usage types. Credits are consumed for setting up currencies and maintaining them over time.
- **[Review Currencies Connection Status in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_multi_currency_view_status.htm&release=264.0.0&type=5)**  
    If your Data Cloud org uses multiple currencies from your Salesforce CRM org, you can review the associated connection’s status.
- **[Disable a Currency Connection in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_multi_currency_disable.htm&release=264.0.0&type=5)**  
    While we recommend keeping the currency connection in Data Cloud enabled, if you plan to disconnect a standard Salesforce CRM connection from Data Cloud, disable the currency connection to Data Cloud first.