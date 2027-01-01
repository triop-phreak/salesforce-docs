---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f0745ab090dac554053d4d3f637f24735cc53fe954ffe60cbfeb9626fb6bf74
title: Configure Product Discovery for the Multilocation Feature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_multilocation_prod_disc_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_multilocation_prod_disc_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c41f93063d31956cc752e844fe4a1460f12b769dcefc24b6f97935d85c2da11e
description: Update the Product Discovery settings to define the context definition and pricing procedures used during product selection.
products:
  - Media
release: "264"
---
# Configure Product Discovery for the Multilocation Feature

Update the Product Discovery settings to define the context definition and pricing procedures used during product selection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14565e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14565e62 ">To configure product discovery:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14565e62 ">Allow access to Product Discovery</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note To make the MultiRecipientProductDiscovery context definition visible in your org, enable Enhanced Commerce Orders by going to the Order Settings page through Setup.

1. From Setup, in the Quick Find box, enter Product Discovery Settings, and then select **Product Discovery Settings**.
2. Under the Select Context Definition section, from the dropdown list, select the MultiRecipientProductDiscovery context definition.
3. Under the Select Pricing Procedure section, from the dropdown list, select the pricing procedure that you created.
4. Under the Select Qualification Procedure section, from the dropdown list, select the qualification procedure that you created.
5. Under the Select a Custom Flow for Browsing and Adding Products in Revenue Cloud section, from the dropdown list, select the flow that you created.