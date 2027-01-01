---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d8f3aa6c3214d108861545099df3c666c28cd168b31271a689d1ecfff0a29b1
title: Third-Party Data Integration in Salesforce Spiff with Workato Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_workato.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_workato.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9350b7860eac7b4e23d2123b2d3c61a2a9147e3d4e30826fcecd55eb80fbc773
description: All third-party data integrations in Salesforce Spiff, other than the default Spiff import option and default Salesforce connector, are managed through Workato, an iPaaS tool. With Workato, you can export, transform, and load data from one system to another.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Third-Party Data Integration in Salesforce Spiff with Workato Recipes

All third-party data integrations in Salesforce Spiff, other than the default Spiff import option and default Salesforce connector, are managed through Workato, an iPaaS tool. With Workato, you can export, transform, and load data from one system to another.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Workato helps you automate business workflows across cloud and on-premises apps. For example, automate quote-to-cash business processes, which can involve transferring data between apps.

Workato recipes are user-created automated workflows that can span multiple apps. Every recipe consists of a trigger and one or more actions. Triggers are events that start recipe actions, either in real time or at scheduled intervals. Recipe steps, such as actions, conditional actions, and list actions, execute every time a trigger event occurs.

Connections authorize recipes to interact with apps, and a job represents the flow of each trigger event through a recipe.

- **[Considerations for Setting Up Workato Integrations with Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_workato_considerations.htm&release=264.0.0&type=5)**  
    Review important considerations before you set up third-party data integrations with Workato for Salesforce Spiff.
- **[Set Up a Third-Party Connector in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_third_party_setup.htm&release=264.0.0&type=5)**  
    Salesforce Spiff REST API or a webhook processes all automated third-party data imported into Spiff. Send data to Spiff REST API or webhook endpoints directly or use an Integration Platform as a Service (iPaaS) tool, such as Workato. Workato provides a default Spiff connector that uses webhook endpoints for integrating third-party data with Spiff more easily. To purchase the Workato connector, contact your Salesforce account executive or sales partner. You can also use another iPaaS tool or design a custom solution.
- **[Configure Workato in a Salesforce Spiff Sandbox](https://help.salesforce.com/s/articleView?id=sales.spiff_workato_sandboxes.htm&release=264.0.0&type=5)**  
    Configure Workato in a Salesforce Spiff sandbox to test data integrations before deploying changes to production. The sandbox uses your production company's Workato account, so you can copy and reuse existing recipes and connections without re-creating them from scratch.
- **[Update Spiff Object Mappings in a Copied Workato Recipe](https://help.salesforce.com/s/articleView?id=sales.spiff_workato_recipe_connections.htm&release=264.0.0&type=5)**  
    Object mapping IDs are unique to each Salesforce Spiff environment, even when the mapping names match. When you edit a Spiff action in a Workato recipe, the Spiff connector shows the mapping name and sends the mapping ID to the Spiff webhook. A copied recipe keeps the mapping ID from the source environment, so any Spiff connector step that uses the target connection returns an HTTP 401 error. To fix the error, select the mapping again in each of those steps.
- **[Manage Third-Party Connectors in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_third_party.htm&release=264.0.0&type=5)**  
    You can sync Salesforce Spiff data with connectors other than the default Salesforce connector. However, management options for other connectors are limited.
- **[Refresh Webhook Tokens in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_refresh_webhook_token.htm&release=264.0.0&type=5)**  
    If you didn’t make note of the connector ID and secret for a webhook that you created in Salesforce Spiff, those credentials are permanently lost when you close the new webhook window. These credentials are required when you set up a Spiff connection in Workato. You can’t restore these credentials, but you can generate different values.
- **[Delete Webhook Mappings and Connector Fields in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_workato_delete.htm&release=264.0.0&type=5)**  
    You can delete webhook mappings, mapping records, and connector fields for third-party connectors in Salesforce Spiff. Delete webhook mappings individually.

#### See Also

- [_Knowledge Article_: Spiff: Back Syncing Data for Workato](https://help.salesforce.com/s/articleView?id=005228885&type=1&language=en_US)