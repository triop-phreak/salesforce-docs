---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40916af2b9ba8d65c19ead5939fae83946e509a500df285891c35a616a727bf4
title: Sync Out for Snowflake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_sync_out_snowflake.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_sync_out_snowflake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e6096283a88ead08d563fe5fdc970821e8576e8e696347df5ae9db718a7dfe1
description: Sync Out for Snowflake exports your raw local Salesforce data via CRM Analytics to Snowflake using the CRM Analytics output connector for Snowflake. With Sync Out for Snowflake, keep your Salesforce data in Snowflake up to date using scheduled Data Sync without the need for a third-party ETL tool. Fresh Salesforce data is vital if you maintain a central Snowflake data lake for processing, analysis, business automation, or storage. For example, give your shipping logistics team the freshest data by merging your account data from your system of record, Salesforce, with your ERP’s shipping data in your data lake.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sync Out for Snowflake

Sync Out for Snowflake exports your raw local Salesforce data via CRM Analytics to Snowflake using the CRM Analytics output connector for Snowflake. With Sync Out for Snowflake, keep your Salesforce data in Snowflake up to date using scheduled Data Sync without the need for a third-party ETL tool. Fresh Salesforce data is vital if you maintain a central Snowflake data lake for processing, analysis, business automation, or storage. For example, give your shipping logistics team the freshest data by merging your account data from your system of record, Salesforce, with your ERP’s shipping data in your data lake.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Use the [Snowflake Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_snowflake.htm&release=264.0.0&type=5 "Create a remote connection using the Snowflake output connector to write data from CRM Analytics to a Snowflake table. Then, use Sync Out to push raw data from CRM Analytics to Snowflake, or a Data Prep recipe output node to push transformed data.") to push transformed data from CRM Analytics to Snowflake using a Data Prep output node. If you want to sync data from Snowflake to CRM Analytics, use the [Snowflake Input Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_snowflake_settings.htm&release=264.0.0&type=5 "Create a remote connection using the Snowflake connector to sync data from Snowflake to CRM Analytics. This connector supports private key or OAuth 2.0 for authentication. Using OAuth 2.0 requires additional setup steps in Snowflake and the Salesforce credentials.") instead.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)

Warning The full Salesforce object data synced to CRM Analytics is pushed to Snowflake with Sync Out. Update your Snowflake access controls to manage data access.

## Enable Sync Out

1. From Setup, enter Analytics in the Quick Find box.
2. Select **Settings** under **Analytics**.
3. Select **Enable Snowflake output Connection** and **Save**.
4. Turn on and configure the Snowflake output connector as described in **Snowflake Output Connection**. The output connection is used to linkCRM Analytics to Snowflake. You don’t add or update a Data Prep recipe output node to use Sync Out, as the push happens during Data Sync.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The Snowflake account used for the output connection needs privileges to create and own tables; insert, update, truncate, and merge data; and create temporary stages.

## Configure Sync Out for a Salesforce Local Connection

1. On the Connections tab of the Data Manager, select the down arrow next to the Salesforce Local Connection you want to use with Sync Out.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)
    
    Tip Do you want to sync out only some of this connection’s objects? Add another local connection, then reassign the objects for sync out objects to the new local connection. Each object can only exist in one local connection.
2. Click **Sync Out**.
3. Click the slider to enable Sync Out.
4. Choose the target connection.
5. Select **Save**.

With Sync Out enabled, data writes to Snowflake with each manual or scheduled run of Data Sync. You don’t set up or modify a Data Prep recipe.

To view the Sync Out source and status, open your target connection on the Output tab.

![The connection details for a target output connection with the Sync Out source column highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_snowflake_sync_out_details.png)

## Connect to Snowflake with OAuth

To use the CRM Analytics Snowflake connector with an OAuth connection, you must configure Snowflake, Salesforce, CRM Analytics, and an external OAuth authorization server.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note You can’t use a custom authorization provider.

These high-level instructions help you navigate the steps involved. Remember to contact your Network Security or IT department for help with configuration consistent with your organization’s security requirements.

1. Configure Snowflake and your selected external authorization server. Here’s [Snowflake's help](https://docs.snowflake.com/en/user-guide/oauth-intro.html), with detailed instructions for connecting to services like Okta and Microsoft Azure AD.
2. With the authorization server is configured, follow the steps under _Define an Authentication Provider in Salesforce_ from [Configure an Authentication Provider Using OpenID](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_openid_connect.htm&language=en_US).
    - If you’re using Okta, here are [Okta's instructions](https://support.okta.com/help/s/article/How-to-connect-Salesforce-with-Okta-using-OpenID-Connect?language=en_US) for adding their service to Salesforce.
3. With the authentication provider added to Salesforce, [define a named credential](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&language=en_US) in Salesforce. Select the OAuth 2.0 authentication protocol and Named Principal identity type. Use of External Credentials isn't supported.
4. Add the Snowflake connection. For **Authentication Type** setting, enter OAuth.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note OAuth 2.0 is the industry-standard protocol for authorization, however we’re unable to test every possible combination of services. Log a case with Salesforce Customer Support if your service can’t connect with the Authentication Provider system.

## Turn Off Sync Out for a Salesforce Local Connection

1. On the Connect tab of the Data Manager, select the down arrow next to the Salesforce Local Connection you want to turn off Sync Out.
2. Select to disable Sync Out.
3. Select **Save**.

Keep these behaviors in mind when working with the Snowflake output connector and using a Data Prep recipe output node.

- Sync Out is only available for your local Salesforce objects. To sync data from other objects, use the Snowflake output connection and a Data Prep recipe.
- Sync Out for Snowflake extends Data Sync runs. Evaluate your Data Sync run times, then update scheduled recipes to begin after Data Sync completes.
- Datasets created during the Sync Out workflow are found on the Connected tab of the Data Assets page.
- When the prior run’s data is deleted in preparation for the current run, the earlier version of the data becomes inaccessible. Set up a process to copy or use the output after each run.
- Don’t modify or delete the Snowflake schema. Sync Out creates and manages the tables in Snowflake. Tables are recreated with each full sync.
- Use periodic full sync to avoid data drift.
- Object data pushed in Sync Out uses Salesforce’s field attributes, like precision and scale, instead of the attributes defined in Data Sync.
- To investigate Sync Out run status, expand the Data Sync nodes on the Monitor page.
- To receive updates about Sync Out, change your Data Sync Notifications to All instead of Warning.
- A Sync Out failure doesn’t always cause the Data Sync run to fail. View the Sync Out status and message on the Monitor page by expanding the Data Sync job.
- To remove a field from Sync Out, remove it from Data Sync.
- When you access your Snowflake table, reserved keywords are shown in uppercase and double quotes. This presentation includes all [Snowflake reserved keywords](https://docs.snowflake.com/en/sql-reference/reserved-keywords.html) except those described as “Can’t be used as an identifier in a SHOW command (for example, ‘SHOW … IN <identifier>’).”
- When you use Sync Out for an incrementally updated object, there could be a discrepancy in the pushed rows between CRM Analytics (viewed in the Monitor tab) and Snowflake (viewed in the Snowflake History interface in the \[ROWS\] column). Depending on your Snowflake setup, inserting one row could impact a partition with thousands of rows, so reporting doesn’t show a direct one-to-one relationship. To verify the rows sent and processed in Snowflake, examine the Profile off of the Query ID.