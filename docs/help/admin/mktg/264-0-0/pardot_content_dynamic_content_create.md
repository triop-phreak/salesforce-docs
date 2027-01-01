---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82ddc8000ef9134cdcfcd5cdf0fcba8be197bf0e318b42c999edf86594bdf4ec
title: Create Dynamic Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_content_dynamic_content_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_content_dynamic_content_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fb4f4ed0feee1f176f429edac8e8768c4838f289d75ba54cd2a345adbd6d9cf
description: Use dynamic content to display variations to prospects based on criteria you select.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Dynamic Content

Use dynamic content to display variations to prospects based on criteria you select.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an additional cost in: Account Engagement <strong>Growth</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16037e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16037e78 ">To create dynamic content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16037e78 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Dynamic Content page.
    - In Account Engagement, select **Marketing** | **Content** | **Dynamic Content**.
    - In the Lightning app, select **Content** and then **Dynamic Content**.
2. Click **\+ Add Dynamic Content**.
3. Enter a name for internal use.
4. Set the default content that prospects see when they don’t match a variation.
    1. Click ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/resources-global/_corporate/images/pencil.png).
    2. Create content in the editor.
    3. Save.
5. Add a variation.
    1. Select a field on which to base the variation.
    2. Enter the criteria for the variation.
    3. Hover over the box, and click **Edit** to add content.
    4. Create content in the editor.
    5. Save.
6. Add up to 25 variations by clicking **\+ Add Variation**.
7. Save the dynamic content when finished.

You can now embed the dynamic content in emails and web pages.