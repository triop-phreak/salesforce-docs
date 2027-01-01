---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a1628fccab9d13dd80b900d367cafc384a3b0ae0e83c36d4c01858dc6ae6200
title: Updating a Salesforce Connector in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_connector_salesforce_maintain.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_connector_salesforce_maintain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fedd8ed70bd16e979a1404df8e7261f5ba666f57e21cc1fe6c8b7dd4df0dcc22
description: After you connect a Salesforce environment to Salesforce spiff, you can swap the connected environment for a different one, such as switching between production or sandbox. Or if you're a new Spiff admin who inherited a Salesforce connector that a different admin previously authenticated, reauthenticate the connector with the same credentials.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Updating a Salesforce Connector in Salesforce Spiff

After you connect a Salesforce environment to Salesforce spiff, you can swap the connected environment for a different one, such as switching between production or sandbox. Or if you're a new Spiff admin who inherited a Salesforce connector that a different admin previously authenticated, reauthenticate the connector with the same credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Swapping Orgs

To sign in to a different org, click the three dots on the connector and select **Sign In To New Org**.

![A Salesforce connector, showing the option to sign in to a new org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_connector_new_org.png)

In the window that appears, click **New Sign in**, select a sandbox or production environment, and continue with authenticating to the new org. See [Add a Salesforce Connector](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_add.htm&release=264.0.0&type=5 "To sync data from Salesforce with Salesforce Spiff, add a connector. You can set up connectors for up to five Salesforce orgs.").

Plan for these changes when you connect to a different org.

- To avoid accidentally connecting Spiff to the wrong Salesforce org, log out of all Salesforce orgs that you’ve been using in your browser.
- When you change the connected org, Spiff doesn't delete any mappings, fields, or data. If the new connected environment uses the same object schema as the previous connected environment, Spiff reuses the previous data mapping. If you plan to swap between sandbox and production, make sure that the object schema of the sandbox environment matches the object schema of the production environment. See [Create or Edit Sandbox Templates](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_templates.htm&type=5&language=en_US).
- Only one Salesforce connector can map to the Spiff user object. If you set up another Salesforce connector and try to map to the Spiff user object again, Spiff prevents you from proceeding.

## Reauthenticating a Connector

If a different admin previously authenticated the connector, the new admin must reauthenticate with the same credentials.

To see which user previously authenticated the connector, click the three dots on the connector card and select **More Info**.

To reauthenticate the connector, click the three dots on the connector card and select **Reauthenticate**. After establishing the connection, click the **Global Sync Actions** icon.

![After reauthentication, click the Global Sync Actions icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_sync_reauthenticate_resync.png)