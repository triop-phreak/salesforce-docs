---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfb70629714a61388cc4d859f5c0ce92af5b2133fe9b73813010e4c04e71c45b
title: Tableau Next Exploratory Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_personal_prod_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_personal_prod_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 797e6929fc13cd8c359d9cb69d277e98a9018d3e6ffc7788185af1b9c2c7c0ad
description: Tableau Next includes the Exploratory Org, an isolated environment designed to provide analysts with self-service capabilities.
products:
  - Tableau Next
release: "264"
---
# Tableau Next Exploratory Org

Tableau Next includes the Exploratory Org, an isolated environment designed to provide analysts with self-service capabilities.

### Required Editions

The Exploratory Org gives you a dedicated space for self-service analysis, allowing you to combine corporate data with your own datasets and discover unique insights. Within the Exploratory Org, analysts can incorporate their own data, utilize assets from other areas, and conduct analysis autonomously.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

An Exploratory Org is distinct from the Tableau Next production environment (also referred to as the production org), which is a managed and governed environment. The Tableau Next production environment is the space where finalized and approved content is deployed. The production environment is controlled by administrators and is designed to maintain administrative control and governance over the data and analysis. It serves as the source of trusted data for various operations across Tableau Next and trusted spaces within your Salesforce org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Exploratory Orgs were previously called Personal Orgs. The feature is the same; only the name changed. You might still see “Personal Org” in some URLs, permission set names, and API names.

## Considerations and Limitations

For a general list of considerations and limitations of Exploratory Org in the Tableau Next platform, see [Tableau Next Considerations, Guidelines, and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_limits_and_guidelines.htm&release=264.0.0&type=5 "Considerations are factors to understand before working with Tableau Next. Guidelines define best-practice recommendations to improve your use of Tableau Next for optimal performance. Limits are boundaries beyond which features are unavailable or usage billing charges are applied."). The list here describes considerations and limitations that are specific to this version of Exploratory Org:

- Access to assets in an Exploratory Org is controlled by Sharing and Attribute-Based Access Control (ABAC) that is set in the production environment. See [Data Governance and Sharing in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_governance.htm&release=264.0.0&type=5 "Tableau Next has a multi-layered access control structure powered by flexible Salesforce permission sets, Data 360 governance policies, and sharing settings on each Tableau Next asset.").
- You can give access to Exploratory Orgs to users with the Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst or Tableau Unmetered Self-Service Analyst or Tableau Next Self-Service Analyst permission sets. However, users with the Tableau Unmetered Consumer or Tableau Next Consumer permission set can’t access or own Exploratory Orgs.
- The total number of Exploratory Orgs allowed in an organization is limited to the lower of: 100 or the total number of Creator licenses in the organization.
- Only users who possess a Creator license can be provisioned an Exploratory Org and have access to it.
- You can reuse assets from multiple data spaces in an Exploratory Org. Reused DMOs are read-only. Reused semantic models, visualizations, and dashboards can be edited. Any new assets you create within your Exploratory Org can only be stored in the default data space.
- To move content from an Exploratory Org into a production environment, promote the assets in one of these ways:
    
    - Promote the assets using the Salesforce CLI. See [Promote Tableau Next Assets to Production Using the Salesforce CLI](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_promote_assets_cli.htm&release=264.0.0&type=5 "Download a manifest from Task Manager, retrieve asset metadata from the source org, and deploy it to your production org using the Salesforce CLI and VS Code.").
    - An analyst starts a promotion request, and an approver reviews and completes the promotion in Tableau Next. See [Review and Complete Asset Promotions from Exploratory Orgs to Production](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_review_complete_promotions.htm&release=264.0.0&type=5 "Analyst promotion requests from Exploratory Orgs appear in Task Manager in Tableau Next. Review the requested assets, choose a promotion flow, and complete the deployment.").

- **[Exploratory Org Capabilities in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_po_capabilites.htm&release=264.0.0&type=5)**  
    In Tableau Next, all of an analyst's data and resources reside within their Exploratory Org. This topic details the feature and function capabilities related to Exploratory Orgs when an analyst shares a workspace within their Exploratory Org with other analysts.
- **[Enable Tableau Next Exploratory Orgs](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_personal_org.htm&release=264.0.0&type=5)**  
    Tableau Next Exploratory Orgs allow your analysts to experiment with data and create content in a dedicated environment. As an admin, use this process to activate the Exploratory Org feature for your organization.
- **[Create a Tableau Next Exploratory Org for One or More Analysts](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_create_personal_org.htm&release=264.0.0&type=5)**  
    An Exploratory Org is an isolated environment designed to provide analysts with self-service capabilities, reuse assets from other places, perform their work independently, and not affect other environments. Each Exploratory Org can have one or more owners, so a group of analysts can build and refine analytics assets together.
- **[Delete Tableau Next Exploratory Org](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_delete_personal_org.htm&release=264.0.0&type=5)**  
    To remove an Exploratory Org when a user is offboarded or no longer requires access to Tableau Next, follow these steps. Deleting an Exploratory Org is permanent: it will delete all associated content and cannot be restored after the action is confirmed.
- **[Grant Salesforce Support System Admin Access to Exploratory Orgs](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_support_access_orgs.htm&release=264.0.0&type=5)**  
    Grant Salesforce Support temporary system administrator access to an Exploratory Org so that support staff can investigate and resolve issues. Control which Exploratory Orgs a support user can access and set an expiration date for that access.
- **[Review and Complete Asset Promotions from Exploratory Orgs to Production](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_review_complete_promotions.htm&release=264.0.0&type=5)**  
    Analyst promotion requests from Exploratory Orgs appear in Task Manager in Tableau Next. Review the requested assets, choose a promotion flow, and complete the deployment.
- **[Promote Tableau Next Assets to Production Using the Salesforce CLI](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_promote_assets_cli.htm&release=264.0.0&type=5)**  
    Download a manifest from Task Manager, retrieve asset metadata from the source org, and deploy it to your production org using the Salesforce CLI and VS Code.