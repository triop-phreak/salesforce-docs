---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16605b88e703daaef99f4ef4d84a3cf01b1e7964e0b1a8a810916ad7f5e9a4d9
title: Create a Condition Search Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_condition_search_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_condition_search_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccae3a4e7a552d0ddc58f94d7ce4039614aeca30e82a397c32f0d4c967ce43f9
description: Use condition search rules to define the parameters for a condition type and defines the logic of condition search.
products:
  - Consumer Goods
release: "264"
---
# Create a Condition Search Rule

Use condition search rules to define the parameters for a condition type and defines the logic of condition search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Condition Search Groups**, and then select a record.
2. In the Condition Search Rules related list, select **New**.
3. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80777e94">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80777e97">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d80777e94 d80777e97 ">
                  <strong>Identification</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">The name of the condition search rule.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">A brief description about the condition search rule.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Condition Search Group</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">The condition search group of the condition search rule.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d80777e94 d80777e97 ">
                  <strong>Description</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Description Language 1//2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">A description of the condition search rule in languages configured for the
                  sales org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d80777e94 d80777e97 ">
                  <strong>Search Settings</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Measure Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">Measure code for the condition type of the condition records to be
                  retrieved.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Condition Anchor</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">
                  <p>The source table of the conditions. The options are:</p>
                  <ul>
                    <li>Account Product: Conditions are searched from the Account Product Measure
                      table.</li>
                    <li>Account: Conditions are searched from the Account Measure table.</li>
                    <li>Product: Conditions are searched from the Product Measure table.</li>
                  </ul>
                  <p style="margin-bottom:0;">Account Product is the default value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Search Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">
                  <p>The search strategy to look for conditions across account and product
                    hierarchies. The options are:</p>
                  <ul>
                    <li>First Hit: The valid condition that has the best rating on that day is
                      returned.</li>
                    <li>Collection: Values of all the valid conditions are added and the final
                      value is returned for that day.</li>
                  </ul>
                  <p style="margin-bottom:0;">First Hit is the default value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Account Dimension</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">
                  <p>The account hierarchical node from where the condition search is initiated.
                    The options are:</p>
                  <ul>
                    <li>Not Relevant: Account Dimension isn’t applicable.</li>
                    <li>Exact: The condition is anchored to the planning account.</li>
                    <li>Bottom Up: The condition is anchored either to the planning account or an
                      account that’s higher in the account hierarchy.</li>
                  </ul>
                  <p>Exact is the default value.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If you’ve set the condition anchor
                        to Account or Account Product, then the Not Relevant option isn’t
                        available.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Product Dimension</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">
                  <p>Defines the product hierarchical node from where condition search must be
                    initiated. The available options are:</p>
                  <ul>
                    <li>Not Relevant: Product Dimension isn’t applicable.</li>
                    <li>Exact: The condition is anchored to the product.</li>
                    <li>Bottom Up: The condition is anchored to the product or a product group
                      that’s higher in the product hierarchy.</li>
                  </ul>
                  <p>Exact is the default value.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If you’ve set Condition Anchor to
                        Product or Account product, then the Not Relevant option isn’t
                        available.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e94 ">Dimension Priority</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80777e97 ">
                  <p>Order of search across dimensions (customer and product hierarchy). The
                    options are:</p>
                  <ul>
                    <li>None</li>
                    <li>Account &gt; Product: For each account in the customer hierarchy, the
                      complete product hierarchy is checked before switching to the next
                      customer.</li>
                    <li>Product &gt; Account: For each product or product group in the product
                      hierarchy, the complete customer hierarchy is checked before switching to
                      the next product or product group.</li>
                  </ul>
                  <p>None is the default value.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The Dimension Priority must be
                        defined if both the account and product dimensions are set to Bottom
                        Up.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your changes.