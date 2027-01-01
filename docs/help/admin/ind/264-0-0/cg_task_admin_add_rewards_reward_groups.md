---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea82f7f3a5dfb6225f203ec660b6a522dfd59587275c9c0a1587a09e5bd98a6c
title: Add a Reward to a Reward Group (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_rewards_reward_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_rewards_reward_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36ba01593b9afd783cccb5953d8d2ba7d0edbea4d0cf9d802f1eb9669e090007
description: You can define rewards for a specific reward group of a selectable promotion.
products:
  - Consumer Goods
release: "264"
---
# Add a Reward to a Reward Group (Enhanced Model)

You can define rewards for a specific reward group of a selectable promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97372e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e64 ">To assign child promotion templates to promotion templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

You can assign only the hurdles to a reward that satisfy both the following conditions:

- Hurdles and the associated rewards must belong to the same reward group.
- Hurdles must have the record type as Reward.

Rewards are available for selection in the mobile app only if the assigned hurdles and the reward group-specific hurdles are fulfilled.

This related list is available only for the selectable promotions for which Consider Promotion Rewards is selected in promotion templates.

If you add a reward with Percentage Discount or Flat Rate reward type, then a new staging condition is created. If reward products are added to this type of reward later, then the staging condition and pricing condition generated at reward level isn’t valid and is deleted. If all products from the specified reward types are deleted, then the reward is applicable at reward level and not at product level, so a new staging condition and pricing condition is created and the related staging is deleted, along with related final conditions.

1. From the App Launcher, find and select **Promotions**.
2. Select a promotion.
3. From the Reward Groups related list, select a reward group.
4. In the Rewards related list, click **New**.
5. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97372e156">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97372e159">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d97372e156 d97372e159 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Default Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Default value of the reward, which is dependent on the reward type. This field can't
                  be a decimal value if the selected reward type is a free item.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Title</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Title of a promotion reward.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Brief description of a promotion reward.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Promotion Reward Group</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Reward group related to the selectable promotion.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Brief description about a reward.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Reward Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">
                  <p>Type of a reward. It's updated based on the:</p>
                  <ul>
                    <li>If Free Item is selected</li>
                    <li>User Exit field value</li>
                    <li>Meta type of the pricing condition template</li>
                  </ul>
                  <p>When saving a record: </p>
                  <ul>
                    <li>If Free Item is selected, then the reward type is updated as Free Item.</li>
                    <li>If the User Exit field value is defined, then the reward type is updated as
                      Special.</li>
                    <li>If the Pricing condition template is selected, then the reward type is updated as
                      Meta type of the pricing condition template.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Count Products</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Numeric value that determines the number of products that are added to the selected
                  reward.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Pricing Condition Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">
                  <p>Pricing condition template associated with a reward to be used for staging
                    conditions generation for promotion rewards. The sales org of this template must be the
                    same as that of the promotion reward group the reward is related to. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <ul>
                          <li>Only pricing condition templates whose record type is Rewards can be added to a
                            promotion reward.</li>
                          <li>This field is dependent on the selection of the Free Item check box and User Exit
                            field value. If the Free Item check box is deselected, and User Exit field value isn’t
                            defined, then a pricing condition template must be selected.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Classification</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">
                  <p>Classification of tactic products a reward is applied to. You can select only one
                    value from the options:</p>
                  <ul>
                    <li>C1</li>
                    <li>C2</li>
                    <li>C3</li>
                    <li>C4</li>
                    <li>C5</li>
                  </ul>
                  <p style="margin-bottom:0;">This classification is applicable only for free item and special rewards. An
                    existing reward can't be marked relevant for classification.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Unique numeric value that defines the sequence of display of promotion rewards
                  inside a promotion reward group on the mobile app. The value of this field must be unique
                  and greater than zero.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Free Item</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Determines whether a reward type of the selected reward is a free item.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">User Exit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">
                  <p>Indicates the condition value for a special reward. If this field value is defined, then:</p>
                  <ul>
                    <li>Reward type of the selected reward is set as Special.</li>
                    <li>Determines whether Pricing Condition Template and Free Item aren't selected for the
                      selected reward.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Automatically Granted</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Determines whether a selected reward must be automatically granted when the
                  associated conditions are fulfilled.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Included</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Indicates whether a reward must be considered in pricing calculations in the context
                  of selectable promotions. When you create a promotion reward group, this field is selected
                  by default.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d97372e156 d97372e159 ">Title</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Title Language 1]/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Title of a reward group in languages configured for the sales org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d97372e156 d97372e159 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Description Language 1]/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Description of a reward in languages configured for the sales org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d97372e156 d97372e159 ">Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">SubGroup</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Subgroup of a reward. Rewards of the same group are evaluated together.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Hurdle</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">Defines the hurdle condition resolution that must be used for the reward
                  values.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Numeric Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">
                  <p>Numeric value to compare with an expression result. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When the output of an
                        expression result is a numeric value, then the Boolean Value, Date Value, and Text Value
                        fields must be empty. If the output of an expression result is empty, then there's no
                        such restriction.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Boolean Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">
                  <p>Boolean value to compare with an expression result. The options are: True or
                    False.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When the output of an expression result is a boolean value, the Numeric
                        Value, Date Value, and Text Value fields must be empty. If the output of an expression
                        result is empty, then there's no such restriction.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Text Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">
                  <p>Text value to compare with an expression result.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When the output of an
                        expression result is a text value, then the Boolean Value, Date Value, and Numeric Value
                        fields must be empty. If the output of an expression result is empty, then there's no
                        such restriction.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e156 ">Date Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97372e159 ">
                  <p>Date value to compare with an expression result. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When the output of an
                        expression result is a date value, then the Boolean Value, Numeric Value, and Text Value
                        fields must be empty. If the output of the expression result is empty, then there's no
                        such restriction.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
6. Save your changes.