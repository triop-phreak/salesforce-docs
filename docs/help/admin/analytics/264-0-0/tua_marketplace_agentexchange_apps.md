---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 172ffc8abccef5565b37058961711b923fcfdfc4df333abb70fbc706767b43cc
title: Install App Packages from AgentExchange in Tableau Next Marketplace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_marketplace_agentexchange_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_marketplace_agentexchange_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b3afa61a96bd2ffadb75ede35bc8fad763100a82a0e8dca5ce8ae144e59732c
description: Install trusted Tableau Next analytics templates from AgentExchange directly in Tableau Next Marketplace. Only packages reviewed and approved by Salesforce are available. After you install the package, use the templated assets as a starting point to build custom solutions in your Tableau Next workspaces.
products:
  - Tableau Next
release: "264"
---
# Install App Packages from AgentExchange in Tableau Next Marketplace

Install trusted Tableau Next analytics templates from AgentExchange directly in Tableau Next Marketplace. Only packages reviewed and approved by Salesforce are available. After you install the package, use the templated assets as a starting point to build custom solutions in your Tableau Next workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41546e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41546e54 ">To install app packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41546e54 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41546e54 ">To create assets from templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41546e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. In Tableau Next, select **Marketplace**, and then select **App Packages**.
    
    ![The Tableau Next Marketplace with AgentExchange app packages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_agentexchange_mkplc.png)
    
    All available Tableau Next app packages appear.
2. Select a package and review the package details.
    
    ![The details page for the AgentExchange app package.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_agentexchange_app_details.png)
    
    The package details include licensing agreements, pricing, and the package contents.
3. To install the package, click **Get It Now**.
4. Select who to install the package for and then click **Install**.
    
    ![The Salesforce package installation page for the AgentExchange app package, with options to install for all users or admins only.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_agentexchange_install_package.png)
    
    For more information, see [Installing Packages](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/appexchange-install-installation.html).
5. To create assets from the installed templates, click **Create Assets from Template**.
    
    ![The app package page after successful installation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_agentexchange_create_assets.png)
    
    Templated assets can have different installation flows. Some assets install automatically, while others require a configuration flow for user input, such as selecting a data source or workspace.

Use the created Tableau Next assets to build custom solutions for dashboards and semantic models.

#### See Also

- [AgentExchange](https://agentexchange.salesforce.com)