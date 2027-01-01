---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cec0e1b674bfed40cc46be8926f931b47f37a032f4a3d64c6150801ea07253c
title: Add a Reward Group to a Sellable Promotion (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_reward_group_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_reward_group_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68cdd5769c281d1ae2ca95a6e600ea7de7cbbdb51f8a077d4fbd7bf7e8062f22
description: The Reward Groups related list displays the list of reward groups associated with a promotion. The rewards to be included in the different reward groups are dependent on the evaluation of operators and threshold value defined using hurdles and promotion expressions.
products:
  - Consumer Goods
release: "264"
---
# Add a Reward Group to a Sellable Promotion (Enhanced Model)

The Reward Groups related list displays the list of reward groups associated with a promotion. The rewards to be included in the different reward groups are dependent on the evaluation of operators and threshold value defined using hurdles and promotion expressions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7371e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e64 ">To assign child promotion templates to promotion templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

You can edit or delete reward group information if a promotion is in Running state. You can edit the reward multiplicity, sort option, and title or description language dependent for a reward group.

1. From the App Launcher, find and select **Promotions**.
2. Select a promotion.
3. In the Rewards Group related list, click **New**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7371e135">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7371e138">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7371e135 d7371e138 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Reward Multiplicity</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">
                  <p>Number of rewards that can be selected from the mobile app when all the associated
                    conditions are fulfilled. The available options are: </p>
                  <ul>
                    <li>Up to One</li>
                    <li>Zero or More</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Promotion</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">Name of the selectable promotion.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">Unique numeric value that defines the sequence of display of reward groups inside a
                  selectable promotion on the mobile app. The value of this field must be unique and greater
                  than zero.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">
                  <p>Sales org of the reward group.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The sales org of a reward group and a selectable
                        promotion must be the same.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Count Rewards</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">Numeric value that determines the number of rewards that are added to the selected
                  reward group.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Count Hurdles</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">Numeric value that determines only the number of Reward Group-Specific hurdles added
                  to the selected reward group.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Included</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">Indicates whether a reward group must be considered in pricing calculations in the
                  context of selectable promotions.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7371e135 d7371e138 ">Title</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Title Language 1]/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">Title of a reward group in languages configured for the sales org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7371e135 d7371e138 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e135 ">Description Language 1]/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7371e138 ">Description of a reward group in languages configured for the sales org. </td>

              </tr>
            </tbody>
          </table>
5. Save your changes.