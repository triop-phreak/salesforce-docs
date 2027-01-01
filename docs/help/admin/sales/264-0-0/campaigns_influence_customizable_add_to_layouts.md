---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45393446dea3f4e3cca5d6a75fdf24678354029116226d9726188fa234d15184
title: Add Customizable Campaign Influence Related Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_influence_customizable_add_to_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_customizable_add_to_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40c9c4240597346cfd68ac3128e336370b0d9ed4f55791f3af51d137c3c69169
description: To view Customizable Campaign Influence records, add related lists to campaign, opportunity, and account page layouts. Data in related lists is limited to the model marked as the default model in Setup.
products:
  - Sales Cloud
release: "264"
---
# Add Customizable Campaign Influence Related Lists

To view Customizable Campaign Influence records, add related lists to campaign, opportunity, and account page layouts. Data in related lists is limited to the model marked as the default model in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To view and edit Campaign Influence related lists, users need the Campaign Influence permission and a Sales User, Service User, or CRM User permission set license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78848e78">Related List</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78848e81">Page Layout</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78848e84">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Related List" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e78 ">Campaign Influence</td>

          <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e81 ">Opportunity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e84 ">Shows campaigns that have touched the opportunity. Users can create Campaign Influence
            records from here.</td>

        </tr>
        <tr class="">
          <td data-label="Related List" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e78 ">Influenced Opportunities</td>

          <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e81 ">Campaign</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e84 ">Shows opportunities influenced by the campaign. Users can edit Campaign Influence
            records from here.</td>

        </tr>
        <tr class="">
          <td data-label="Related List" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e78 ">Campaign Influence</td>

          <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e81 ">Account</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78848e84 ">
            <p>Two charts show revenue share grouped by individual campaigns and by campaign type. Expand
              the list to see opportunities associated with the account alongside related campaign amount,
              revenue share, and contact name.</p>
            <p style="margin-bottom:0;">In the Salesforce mobile app, this related list doesn’t include charts.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note

- To add additional fields to a related list, such as Lead ID, edit the related list in Page Layouts and select from the Available Fields.[Customizing Related Lists](https://help.salesforce.com/articleView?id=customizing_related_lists.htm&language=en_US)
- Some fields from Campaign Influence version 1.0 related lists aren’t available in Customizable Campaign Influence related lists. [Switching to Customizable Campaign Influence](https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_customizable_switching.htm&release=264.0.0&type=5 "Look at the differences between the two Campaign Influence features and consider what steps are necessary to prepare for transition.")