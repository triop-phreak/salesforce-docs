---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eb63c9a3eca67830acbea3ac8f5aa19fc40d77572f43299db84a4704309b096
title: Unlock Self-Service Analysis and Data Exploration in Your Tableau Next Exploratory Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_workspace_personal_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_personal_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 928c8dba20a7cee5bf14109be23bca13e81ec57f68957af8fedf9144e985aff3
description: An Exploratory org is your own dedicated space designed primarily for self-service analysis and exploration. You’re able to freely combine production data with your datasets and create content without affecting the production environment.
products:
  - Tableau Next
release: "264"
---
# Unlock Self-Service Analysis and Data Exploration in Your Tableau Next Exploratory Org

An Exploratory org is your own dedicated space designed primarily for self-service analysis and exploration. You’re able to freely combine production data with your datasets and create content without affecting the production environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

## Build Your Analysis in the Exploratory Org

Your Exploratory org gives you the autonomy to build and refine your work on your own terms. After your analysis is complete and ready for review, you can share it with analysts for feedback before it’s considered for broader consumption.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Exploratory Orgs were previously called Personal Orgs. You might still see “Personal Org” in some URLs, permission set names, and API names.

 
| Feature | Details |
| --- | --- |
| Combine Data | Connect production data with data, such as a local spreadsheet or a specialized dataset, to create models and visualizations. This process enables you to work with both governed and individual data sources in a safe, contained space. |
| Build and Explore | All of your work remains local in your Exploratory org. This isolation enables you to freely test new ideas and make revisions without affecting the governed content used by others. You can develop your analysis iteratively, knowing that your progress is secure and separate from production data, models, and dashboards. |
| Work Autonomously | Working in an Exploratory org keeps in-progress work from disrupting the production environment. This separation preserves system integrity until changes undergo promotion and approval. |

## Review Your Exploratory Org

Use the org picker (1) to confirm your current environment. Use search (2) to locate assets, and recommendation cards (3) are available to guide your first steps. For quick access, recently opened and modified assets (4) are at the bottom of the page.

![Tableau Next Exploratory Org home page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_home_workspace_personal_org.png)

## Request an Exploratory Org

To begin your independent data exploration and analysis, contact your Tableau Next admin to request an Exploratory org. Look for an email with access instructions after your org is ready.

- **[Access Your Exploratory Org](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_personal_org_open.htm&release=264.0.0&type=5)**  
    You can easily switch from your production environment to your Exploratory org, even though it's a separate environment, without needing to log in again.
- **[Reuse Production Org Assets](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_personal_org_reuse.htm&release=264.0.0&type=5)**  
    Your exploratory org provides the flexibility to integrate and experiment with data sources, visualizations, and semantic models to create comprehensive views for analysis. You can also reuse dashboards that include assets from multiple data spaces.
- **[Share Assets from an Exploratory Org](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_personal_org_share.htm&release=264.0.0&type=5)**  
    Foster a collaborative environment for data exploration and analysis by sharing assets organized in workspaces. Sharing enables colleagues to view, interact with, and contribute to the content you create.
- **[Promote Exploratory Org Workspace Assets to Production](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_exploratory_org_promo.htm&release=264.0.0&type=5)**  
    Promote work to the production org without manual handoffs. Built-in dependency checks and contextual notes help approvers review requests. Real-time Task Manager updates keep promotion workflows transparent and trackable from start to finish.
- **[Exploratory Org Considerations](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_personal_org_considerations.htm&release=264.0.0&type=5)**  
    You have complete control over all assets that you create in your Exploratory org. However, access to reused assets is governed by existing access policies and settings.