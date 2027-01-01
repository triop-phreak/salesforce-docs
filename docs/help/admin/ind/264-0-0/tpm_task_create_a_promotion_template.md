---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a970a50771491afa867d2473d4c9293eaf0eb982f2b0f8de583b7d9a7b475662
title: Create a Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_a_promotion_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_promotion_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3bd53874f837fbf795631ee05d24d3f09edac6caccb6b914bd67fb676670256
description: Create one promotion template and reuse the template with multiple promotions.
products:
  - Consumer Goods
release: "264"
---
# Create a Promotion Template

Create one promotion template and reuse the template with multiple promotions.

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

To use **Clear All** in the Manage Products page of a promotion, complete the [Set the ClearAllInPromotionManageProducts Custom Setting](https://help.salesforce.com/s/articleView?id=ind.tpm_custom_setting_mng_prds.htm&release=264.0.0&type=5 "To use Clear All in the Manage Products page of a promotion, create and enable this custom setting. By default, this setting is disabled.") task.

1. From the App Launcher, find and select **Promotion Templates**.
2. On the Promotion Templates page, click **New**.
3. Enter these details, and then save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96636e104">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96636e107">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Identification</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Promotion Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Name of the promotion template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Activates the template. You can use only active templates to create a promotion
                  template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Promotion Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Type of promotion. Select <strong class="uicontrol">Promotion</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Record Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Category that you choose for a promotion. This field is auto-populated.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Numeric sorting definition of the template. Used, for example, to sort promotions in
                  an ascending order in the Trade Calendar view.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Sales organization to which the promotion template belongs. After you
                  create the promotion template, you can't edit this field.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <strong>Description</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <p>Description Language 1</p>
                  <p>Description Language 2</p>
                  <p>Description Language 3</p>
                  <p style="margin-bottom:0;">Description Language 4</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Description of the promotion template in the languages that you configured for the
                  sales organization. The&nbsp;Description Language 1&nbsp;field is mandatory.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <strong>General Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Anchor Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Node at which a promotion is negotiated. The options are:</p>
                  <ul>
                    <li>None</li>

                    <li>Customer</li>

                    <li>Customer Set</li>

                  </ul>
                  <p style="margin-bottom:0;">For the mega event template, select the&nbsp;Anchor
                    Type&nbsp;as&nbsp;<strong class="uicontrol">None</strong> because mega events are typically not
                    anchored to any customer or customer set.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Active Policy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Specifies whether a promotion that you created by using this template is initially
                  active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">UI&nbsp;Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Specifies the user interface that the system shows for the promotion. The options are:</p>
                  <ul>
                    <li>Standard UI: Shows all attributes of the selected promotion. You can select the
                      associated tactics from the Tactics related list.</li>
                    <li>Smart UI: Shows an overview of the selected promotion, the Promotion P&amp;L view,
                      associated tactics, and products on a single page. The system shows this information in
                      two tab pages. For TPM, the UI Type must be Smart UI.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <strong>Timeframe Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Timeframe Determination Policy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Specifies the method of determining promotion dates.</p>
                  <p>The options are:</p>
                  <ul>
                    <li>Manual: Users define the promotion dates manually.</li>

                    <li>Automatic Simple: The system determines the promotion shipment dates
                      automatically from the&nbsp;In-Store&nbsp;dates that you define during promotion
                      creation and the corresponding offset values that you define in the
                      promotion template. The system calculates the commit date of the promotion
                      and the overall period of the promotion and tactics in real time. The system
                      determines the promotion dates in this sequence:<ul>
                        <li>Determines the tactic timeframe.</li>

                        <li>Determines the promotion timeframe.</li>

                        <li>Determines the commit date of the promotion.</li>

                      </ul>
                    </li>

                  </ul>
                  <p>The default value is&nbsp;Manual.</p>
                  <p style="margin-bottom:0;">You can select the value of this
                    field as&nbsp;Automatic Simple&nbsp;only if the&nbsp;UI type&nbsp;is&nbsp;Smart UI&nbsp;and you disable
                    the&nbsp;Synchronize Promotion Timeframes&nbsp;option for the promotion
                    template.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Synchronize Promotion Timeframes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Enable this option to specify that when you edit the promotion that uses this
                    template. </p>
                  <p>If you change the Promotion Date From, the system sets the Shipment Date From
                    and the In-store Date From dates to the Promotion Date From date.</p>
                  <p style="margin-bottom:0;">If you change the
                    Promotion Date Thru, the system sets the Shipment Date Thru and the In-store Date Thru
                    dates to the Promotion Date Thru date.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Shipment Date From Offset</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Defines the offset days used to calculate the Shipment Date From of the promotions
                    created using this template from the defined In-Store Date From. This field is applicable
                    only if Timeframe Determination Policy is set to Automatic Simple.</p>
                  <p>You can enter only
                    numeric values ranging from -90 through 90.</p>
                  <p style="margin-bottom:0;">The default value is 0.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Shipment Date Thru Offset</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Defines the offset days used to calculate the Shipment Date Thru of the promotions
                    created using this template from the defined In-Store Date Thru. This field is applicable
                    only if Timeframe Determination Policy is set to Automatic Simple.</p>
                  <p>You can enter only
                    numeric values ranging from -90 through 90.</p>
                  <p style="margin-bottom:0;">The default value is 0.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Commit Date Offset</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Defines the offset days used to calculate the Commit Date of the promotions created
                    using this template from the Date From of the promotion. This field is applicable only if
                    Timeframe Determination Policy is set to Automatic Simple.</p>
                  <p>You can enter only numeric
                    values ranging from -90 through 90.</p>
                  <p style="margin-bottom:0;">The default value is 0.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <strong>Product Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Product Definition Policy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Specifies whether the promotion products change according to the changes in product
                    master data. The options are: </p>
                  <ul>
                    <li>Dynamic: The system determines the promotion products by using filters and changes
                      the promotion products according to changes in the product master data.</li>
                    <li>Static: The promotion products are manually added and remain unaffected by changes in
                      the product master data.<p>Select one or more options from the Available list, and then
                        click to move them to the Chosen list. By default, both Dynamic and Static options are
                        selected.</p>
                    </li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Product Definition Level</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Specifies whether promotion products are defined at the promotion level or tactic
                  level. Select an option from the dropdown list.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Consider Account Product List</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Determines whether the system uses&nbsp;Account Product List&nbsp;to restrict the products
                  that you consider for promotion planning.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Consider Product KAM Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Specifies the promotion date or date range that you can use to determine the valid
                    products for a promotion based on the KAM status time frame.</p>
                  <p>The options are:</p>
                  <ul>
                    <li>Promotion Commit Date: Ensure that the product has the commit date of the promotion
                      within the time frame of the KAM status.</li>
                    <li>Promotion Timeframe: Ensure that the product has at least one day of the promotion
                      time frame (Date From&nbsp;–&nbsp;Date Thru) within the time frame of the KAM Status.</li>
                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The default value is&nbsp;Promotion Commit Date.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Auto Close On Filter Apply</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Indicates whether the Manage Products window of the promotions created using this
                    template can be closed automatically on clicking the Apply button in the filter. While
                    adding products to the promotion dynamically, that is, on applying the filters, the
                    products matching the filter criteria are added to the promotion automatically. The user
                    can’t exclude any product during this process.</p>
                  <p style="margin-bottom:0;">This option is deselected by default, and
                    you can select it only if you select Product Definition Level as Promotion and Product
                    Definition Policy as Dynamic.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <p style="margin-bottom:0;">BOM Handling</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines whether&nbsp;BOM&nbsp;products&nbsp;are considered in promotions created using this
                    template. The options are: </p>
                  <ul>
                    <li>None: Indicates that the system considers BOM products as standard products for
                      promotions</li>
                    <li>Exclude BOMs: Indicates that the system doesn't consider BOM products for
                      promotions</li>
                    <li>Consider BOMs: Indicates that the system considers BOM products for promotions</li>
                  </ul>
                  <p>The default value is None.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png" alt="Important"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> BOM&nbsp;handling exists only in
                        promotion calculations. For all other calculations (Account Plan, CBP, Fund, RBF, RTR,
                        and Claims),&nbsp;BOM&nbsp;products&nbsp;are treated as standard products. </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <strong>TPM Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Use UI&nbsp;Contract</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines whether UI Contracts are used in the promotion Smart UI. If you
                    select this option, projects can use UI Contracts to control the layout of the
                    promotion or tactic UI. If you deselect this option, projects can use the
                    default configuration or use customization to control the layout of the
                    promotion or tactic UI.</p>
                  <p style="margin-bottom:0;">This field isn’t applicable any longer. To customize
                    Trade Promotion Management, configure smart UI Lightning Web Components
                    (LWCs).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Pushable</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Indicates whether the promotions that you created using this template can
                    be used for the push process. You can push promotions only if this option is
                    selected.</p>
                  <p>You can select this option only if you added at least one
                    non-pushable and active child promotion template to the template and selected
                    Usage as Push. </p>
                  <p>If you select this option, ensure that you select:</p>
                  <ul>
                    <li>Anchor type of the template as Customer or Customer Set.</li>

                    <li>UI type of the template as Smart UI.</li>

                    <li>Promotion type of the template as Promotion.</li>

                  </ul>
                  <p style="margin-bottom:0;">For pushable promotion templates, ensure that you don't select the
                    Enable Scenario Planning attribute.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Copyable</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Indicates whether the promotions that you created using this template can be copied.
                    You can select this option only if you added the same promotion template as a child and
                    selected Usage as Copy.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can't make a copiable promotion template
                        inactive.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Display VPC</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Shows the&nbsp;Volume Planning card&nbsp;in the promotion. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Sub Accounts Enabled</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines whether you enabled&nbsp;sub account planning&nbsp;for the promotions that you
                    created by using this template. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Select this option only if you select the&nbsp;anchor
                        type&nbsp;of the template as&nbsp;Customer.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Display KPI&nbsp;Validations Only on Save</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines whether the system shows KPI validations only when you save the promotion
                    in this manner:</p>
                  <ul>
                    <li>If you introduce a change in the KPI that results in validations and you select the
                      value of this field as True, the system shows the&nbsp;stop ￼icon. But, the system shows the
                      popup message (including details about KPI validations) only when you click&nbsp;Save &amp;
                      Refresh&nbsp;or&nbsp;Done. You can hover over the icon at any time to review the errors.</li>
                    <li>If you introduce a change in the KPI that results in validations and you select the
                      value of this field as False, the system shows the stop icon and popup message
                      (including details about KPI validations) immediately after the edit. In this scenario,
                      the popup message shown is independent of the click of any button.</li>
                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The default value is&nbsp;False.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">UI&nbsp;Contract</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>UI Contract&nbsp;that's mapped to the promotion template. The system shows the
                    layout of the promotion according to the UI Contract that you selected in the
                    promotion template.</p>
                  <div>
                    <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                      <div class="slds-media slds-media_responsive">
                        <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                        <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="tpm_task_create_a_promotion_template__note_fxs_55b_rdc"><a name="tpm_task_create_a_promotion_template__note_fxs_55b_rdc"><!-- --></a><span class="slds-text-title_caps">Note</span> This field isn’t applicable any longer. To
                          customize Trade Promotion Management, configure smart UI Lightning Web
                          Components (LWCs).</div>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Derivable</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Indicates whether the promotions that you created using this template can be
                    derived. You can select this option only if you added at least one active child promotion
                    template as a child and selected Usage as Derive.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <ul>
                          <li>You can't derive a child promotion template that's related to a pushable promotion
                            template.</li>
                          <li>For derivable promotion templates, ensure that you don't select the Enable Scenario
                            Planning attribute.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Push Process Flow</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines the type of push process for the promotion. The options are:</p>
                  <ul>
                    <li>None: Not applicable.</li>
                    <li>Calculate: Allows the push process to calculate child and parent promotions. When you
                      select this process, the push process calculates child promotions and parent promotion,
                      and updates the Promotion P&amp;L view of both child and parent promotions.</li>
                    <li>Distribute And Calculate: Allows the push process to additionally distribute manual
                      inputs (from VPC and SPC) of the parent promotion across the account hierarchy. When you
                      select this option, the push process calculates child promotions, distributes the parent
                      promotion's manual edits to the child promotions, calculates child promotions (after
                      distribution of manual edits), calculates parent promotion, and updates the Promotion
                      P&amp;L view of both child and parent promotions.</li>
                  </ul>
                  <p>The default value is&nbsp;None.</p>
                  <p style="margin-bottom:0;">If the promotion template is&nbsp;pushable, you can't
                    select the value of this field as&nbsp;None. If you select the value of this field
                    as&nbsp;Distribute And Calculate&nbsp;for a parent promotion template and you select the&nbsp;usage&nbsp;of
                    the child promotion template that's assigned to that parent promotion template as&nbsp;Push,
                    ensure that the&nbsp;Available Product Levels&nbsp;value that you selected in the promotion
                    template of the parent promotion and the child promotion are the same.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Display SPC</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Shows the&nbsp;Spend Planning card&nbsp;in the tactics of the promotion.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Enable Fund Card in Promotion</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines whether the system shows the Tactic Funds card for promotions that you
                    created by using this template.</p>
                  <p style="margin-bottom:0;">The default value is True.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Mass Copy Start Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Controls how the system determines the dates of new promotions when you copy
                    promotions by using the mass-copy process. The options are:</p>
                  <ul>
                    <li>None: Indicates that this field is empty. If you select this option, then the system
                      automatically uses Weekday as the fallback value.</li>
                    <li>Date: Selects the dates of target promotions as the same day and month as that of the
                      corresponding dates of the source promotion, with the year value incremented by
                      one.</li>
                    <li>Weekday: Increments the dates of the source promotion by 364 days and selects the
                      incremented values as the corresponding dates of target promotions.</li>
                  </ul>
                  <p style="margin-bottom:0;">The default value is Weekday.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Enable Condition Creation</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines whether a tactic anchored to the promotion template can generate tactic
                    product conditions.</p>
                  <p>If you’ve enabled condition creation, configure product-level
                    mapping. If product-level mapping isn’t configured, promotions that are created using the
                    promotion template won’t show in the Advanced Promotions page.</p>
                  <p style="margin-bottom:0;">The default value is
                    False.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Time intervals for KPIs</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Specify the time intervals you can view and edit in a promotion. The options are: </p>
                  <ul>
                    <li>Quarter</li>
                    <li>Month</li>
                    <li>Week</li>
                  </ul>
                  <p>View and edit different promotion types in different time levels. For example, you
                    can select weekly or monthly views for short-term promotions, and monthly or quarterly
                    views for long-term agreements.</p>
                  <p style="margin-bottom:0;">To view intervals in months and quarters, enable View and Edit for Months and Quarters
                    in your sales organization.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Show Clear All in Manage Products</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Controls the visibility of Clear All in Manage Products for Promotions.
                  Enabled by default.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <strong>Trade Calendar</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Trade Calendar Relevant</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines whether the promotions created using this template are shown in the Trade
                    Calendar view.</p>
                  <p>The options are:</p>
                  <ul>
                    <li>Yes</li>
                    <li>No</li>
                    <li>Default</li>
                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> While you create a&nbsp;Promotion Type&nbsp;filter, only the active promotion templates
                        for which you select the option as either&nbsp;Yes&nbsp;or&nbsp;Default&nbsp;are available for selection.
                        Users can select one or more templates from the list.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Trade Calendar Color</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Determines the color that the system uses to represent the promotion in the&nbsp;Trade
                  Calendar view.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <strong>Calculation Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Calculation Configuration</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>KPI set that's associated with the promotion template. The file controls the
                    display, calculation, and aggregation of the Key Promotion Indicators (KPI) of the
                    promotions that you created by using the template.</p>
                  <p style="margin-bottom:0;">You can associate only the KPI sets
                    of the usage Promotion to a promotion template. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Available Product Level</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Product levels are available in the: </p>
                  <ul>
                    <li>Volume Planning card</li>
                    <li>Spend Planning card</li>
                    <li>Product level&nbsp;filter of the Promotion P&amp;L view</li>
                    <li>Spend Planning tab&nbsp;of the claim tactic grid</li>
                  </ul>
                  <p>From the&nbsp;Available&nbsp; list, select a level, and then click&nbsp;to move it to
                    the&nbsp;Chosen&nbsp;list. The options are:</p>
                  <ul>
                    <li>Category</li>
                    <li>Sub Category</li>
                    <li>Brand</li>
                    <li>Sub Brand</li>
                    <li>Product Price Group</li>
                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <ul>
                          <li>You can select up to four product levels for each promotion template.</li>
                          <li>You can determine and store the Effective Brands attribute of a promotion or tactic
                            only when you include the product-level brand in Available Product Levels of the
                            promotion template.</li>
                          <li>Include Brand or Category to ensure that brand and category level funds are
                            available for selection in the Fund Template of a tactic.</li>
                          <li>Include Category to ensure that Account Category Fund Template is available for a
                            tactic.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Calculation Mode</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Specifies the values for the calculation mode of the promotions that you created
                    using this template. The options are:</p>
                  <ul>
                    <li>No: The system doesn't calculate the promotions that you created using this
                      template.</li>
                    <li>Ad hoc: The system calculates the promotions that you created using this template
                      when they’re opened.</li>
                    <li>Writeback: The system calculates the promotions that you created using this template
                      and writes them back.</li>
                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the&nbsp;Anchor Type&nbsp;of a promotion template is&nbsp;Customer Set, ensure that you
                        select the calculation mode as either&nbsp;No&nbsp;or&nbsp;Ad hoc.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Displayed Product Level</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Specifies the product levels that the system shows in the Volume Planning and Spend
                    Planning cards.</p>
                  <p>The options are:</p>
                  <ul>
                    <li>Category</li>
                    <li>Sub Category</li>
                    <li>Brand</li>
                    <li>Sub Brand </li>
                    <li>Product Price Group</li>
                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <ul>
                          <li>You can select only the options that you selected in the&nbsp;Available Product
                            Level&nbsp;field.</li>
                          <li>You can select up to four product levels for each promotion template.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Additional Custom Main KPI Subsets</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines the additional KPI subsets that the system loads when you open the
                    promotion, if you selected the Subset Load Optimization option for the sales
                    organization.</p>
                  <p>The options are:</p>
                  <ul>
                    <li>Planning</li>
                    <li>Monitoring</li>
                    <li>Finance</li>
                    <li>Retailer</li>
                    <li>Broker</li>
                    <li>VPC</li>
                    <li>SPC</li>
                    <li>Promotion Scenarios</li>
                    <li>SPC Lump sum </li>
                    <li>SPC PR </li>
                    <li>Adjustment (Adjustment KPIs in scenario planning)</li>
                  </ul>
                  <p style="margin-bottom:0;">For improved performance while loading KPI subsets, select up to two options at a
                    time from the list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Used Reference Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Defines the date that the system uses as reference to resolve the product hierarchy
                    for the product condition search and to determine the aggregation levels in the Promotion
                    P&amp;L view. The options are: </p>
                  <ul>
                    <li>Commit Date: The system uses the commit date of the promotion to resolve the product
                      hierarchy for promotion calculation.</li>
                    <li>Today: The system uses the current date to resolve the product hierarchy for
                      promotion calculation.</li>
                  </ul>
                  <p style="margin-bottom:0;">The default value is&nbsp;Commit Date.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <strong>Promotion Scenario Settings</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Enable Scenario Planning</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Enables&nbsp;scenario planning&nbsp;for the promotion.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can enable Scenario Planning
                        only if you haven't selected the&nbsp;Pushable&nbsp;and&nbsp;Derivable&nbsp;options.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">Promo Phases Cleaning</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Determines whether to delete the tactics that you didn't include in a promotion
                    based on the promotion phase. The options are:</p>
                  <ul>
                    <li>Preparation</li>
                    <li>Planning</li>
                    <li>Modeling</li>
                    <li>Committed</li>
                    <li>For Approval</li>
                    <li>Canceled</li>
                  </ul>
                  <p>You can select one or more options from the picklist. The default values are
                    Committed and Canceled.</p>
                  <p style="margin-bottom:0;">After a promotion reaches any of the specified phases, the
                    system disables scenario planning and deletes all inactive scenarios.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <p>Adjustment KPI 1</p>
                  <p>Adjustment KPI 2</p>
                  <p style="margin-bottom:0;">Adjustment KPI 3</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">
                  <p>Used to select the adjustment KPI that's shown in the Scenario Planning card. A KPI
                    definition is available for selection if it satisfies all these criteria. Ensure that the
                    KPI definition is:</p>
                  <ul>
                    <li>Included in the KPI set that's associated with the promotion template.</li>
                    <li>Either of the record type:&nbsp;Editable&nbsp;or&nbsp;Editable Calculated.</li>
                    <li>Of the&nbsp;object scope&nbsp;that's tactic-independent.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e104 ">
                  <p>Adjustment KPI 1 Description</p>
                  <p>Adjustment KPI 2 Description</p>
                  <p style="margin-bottom:0;">Adjustment KPI 3 Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96636e107 ">Shows the description of the KPI definition (Adjustment KPI&nbsp;1/2/3) that you specify
                  while adding the KPI&nbsp;definition to the KPI&nbsp;set. This field is auto-populated and can’t be
                  edited.</td>

              </tr>
            </tbody>
          </table>
4. From the App Launcher, find and select **SF Data Sync**.
5. Sync the promotion template object with the Consumer Goods Cloud Processing Services.