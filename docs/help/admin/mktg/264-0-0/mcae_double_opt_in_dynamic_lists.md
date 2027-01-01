---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bcdbfaf24742ea5b98d3a13b68fa065cf40249b945b52d95eb496fafdc49774
title: Create Dynamic Lists to Manage Opt-Ins
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_double_opt_in_dynamic_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_double_opt_in_dynamic_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 525698957b4c141f5183637f3194ea90b1ab2fe47bbe8c0de545a3a77f0b9a8b
description: To manage your confirmed opt-in process, create two dynamic lists in Account Engagement. The first is for people who submitted your signup form but haven’t confirmed their subscription. The second dynamic list is for subscribers who have clicked the confirmation link in the autoresponder email.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Dynamic Lists to Manage Opt-Ins

To manage your confirmed opt-in process, create two dynamic lists in Account Engagement. The first is for people who submitted your signup form but haven’t confirmed their subscription. The second dynamic list is for subscribers who have clicked the confirmation link in the autoresponder email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76271e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76271e59 ">To create a dynamic list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76271e59 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Lists page.
    - In Account Engagement, select **Marketing** | **Segmentation** | **Lists**.
    - In the Lightning app, select **Prospects**, and then **Segmentation** | **Segmentation Lists**.
2. Click **\+ Add List**.
3. Name the list.
    1. For the not confirmed list, enter **Not Confirmed**.
    2. For the confirmed list, enter **Confirmed Opt-In**.
4. Select **Dynamic List**.
    
    Don’t make this list public. Public lists are visible to subscribers on email preference center pages.
5. Click **Set Rules**.
6. Select **Match all**, and then click **Add new rule**.
7. Use the dropdown menus to set the criteria.
    1. For the not confirmed list, use **Prospect custom field** | **Confirmed Opt-In** | **isn’t** | **True** AND **Prospect form** or **Prospect form handler** | Name of your signup form | **was completed successfully**.
    2. For the confirmed opt-in list, use **Prospect custom field** | **Confirmed Opt-In** | **is** | **True**.
8. To confirm that your dynamic list populates as expected, click **Preview**.
9. Click **Run Rules**.

After you create your two dynamic lists, only prospects who have confirmed their subscription are added to the confirmed opt-in list. Use only the confirmed opt-in list for marketing emails.