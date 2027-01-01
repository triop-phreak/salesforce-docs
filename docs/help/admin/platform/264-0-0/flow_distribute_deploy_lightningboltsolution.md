---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b27d7914c2a1e4118c496609ba4fe6c73c693ffa854206f87ef2cbf87323e798
title: Distribute Flows via Lightning Bolt Solutions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_distribute_deploy_lightningboltsolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_distribute_deploy_lightningboltsolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc2e3058c8ccf3860720a967192912038ae3dfc43c06301d54cf5be6bac271a5
description: To distribute automated business processes or bootstrap an Experience Builder site with a complete solution or new look, create a Lightning Bolt Solution. A Lightning Bolt Solution can include flows, custom Lightning apps, or Experience Builder templates or pages. Before you create a solution, group flows that you want to include in a flow category.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Distribute Flows via Lightning Bolt Solutions

To distribute automated business processes or bootstrap an Experience Builder site with a complete solution or new look, create a Lightning Bolt Solution. A Lightning Bolt Solution can include flows, custom Lightning apps, or Experience Builder templates or pages. Before you create a solution, group flows that you want to include in a flow category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d145359e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145359e60 ">To create a flow category:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145359e60 ">Customize Application </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145359e60 ">To create a Lightning Bolt Solution without an Experience Builder
              template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145359e60 ">Customize Application AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145359e60 ">To create a Lightning Bolt Solution with an Experience Builder
              template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145359e60 ">Customize Application AND AND </td>

          </tr>
        </tbody>
      </table>

1. Add your flows to a flow category. You can only add active flows.
2. Create your Lightning Bolt Solution. Add one or more flow categories, custom Lightning apps, and Lightning Community templates or pages.
3. Package the solution to distribute it to your own orgs, or share or sell it on AppExchange.

#### See Also

- [Add Flows to a Lightning Bolt Solution](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_flow_category.htm&language=en_US)
- [Lightning Bolt for Salesforce: Build Once, Then Distribute and Reuse](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_overview.htm&language=en_US)