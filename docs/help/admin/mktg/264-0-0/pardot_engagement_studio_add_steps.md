---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f13418409730b07c68084e5056b615a4eb6a9c970e4750dd75ae5e48b64fdf8
title: Add Steps to an Engagement Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_engagement_studio_add_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_studio_add_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c88652dfe5cfb538ca2be7c16e5783920afdef96dbb189c58c0cf11b6862ea91
description: After you create an engagement program, add steps and branching paths. For best performance, add up to 300 steps.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Steps to an Engagement Program

After you create an engagement program, add steps and branching paths. For best performance, add up to 300 steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61680e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61680e56 ">To create an engagement program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61680e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open Engagement Studio.
    - In Account Engagement, select **Marketing** and then select **Engagement Studio**.
    - In the Lightning app, select **Automations** and then **Engagement Studio**.
2. Open the program that you want to work with. If you’re editing an existing program, click **Pause**.
3. Select the **Build** tab.
4. On the program canvas, use the **+** icon to add steps.
5. Select a step type, such as Action. Then, select an option for that step type, such as Assign to User.
6. Fill in the required fields, and then click **Save**.

To save time, copy and paste the steps you’ve created that you want to repeat. Click **Select**, choose the steps you want, and then click **Copy**. To add the steps, select **Copied Steps**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Only steps without branches can be copied. When you select steps to copy, don't include end nodes.

An engagement program can have up to 10 copied steps.