---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e47197cbd097f6ca9a8a05b22352784e3568a769e5f4c0c5601fb406911d710c
title: Create a Static List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_segmentation_create_a_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_segmentation_create_a_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e2eff2d9fff67f99dce579ba7567db2a50f4fe9ac491d4dd5286ec508a34702
description: A list is a group of prospects that you can use to send list emails or to feed engagement programs. To add prospects to a static list, you can add them manually or use automations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Static List

A list is a group of prospects that you can use to send list emails or to feed engagement programs. To add prospects to a static list, you can add them manually or use automations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32763e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32763e56 ">To create a list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32763e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If you want to create a dynamic list, see [Create a Dynamic List](https://help.salesforce.com/s/articleView?id=mktg.pardot_segmentation_create_dynamic_list.htm&release=264.0.0&type=5 "A rule-based dynamic list automatically adds prospects when they match the criteria and removes them when they don’t.").

1. Open the Lists page.
    - In Account Engagement, select **Marketing** | **Segmentation** | **Lists**.
    - In the Lightning app, select **Prospects**, and then **Segmentation** | **Segmentation Lists**.
2. Click **\+ Add List**.
3. Name the list.
4. Leave **Dynamic List** unselected.
5. Select other options as needed.
    
    - To use the list for internal testing, select **Email Test List**.
    - To remove the list from tables and picklists but continue using it for automation, pick an Archive Date.
    - To make the list available in the Email Preference Center, select **Public List**.
    - To allow users to make list edits from Salesforce, select **CRM Visible**.
6. When finished, click **Create List**.

After you’ve created a list, you can add prospects to it.

#### See Also

- [Prospect Table Actions](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospects_table_actions.htm&release=264.0.0&type=5 "Apply mass actions to the prospect table without having to use an automation rule. You can select the entire table or individual prospects.")