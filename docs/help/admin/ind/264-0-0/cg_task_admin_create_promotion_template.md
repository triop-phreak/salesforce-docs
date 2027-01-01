---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 547f7c522cee93f2c4b04f42d453c9460d330971633b5f9232d047b19bfe63bb
title: Create a Promotion Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_promotion_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_promotion_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc702a6f75c55517472299617b04f78cd4b63a9548fc8fd66dd5afec4f4d0739
description: Create promotions by using promotion templates. Create one promotion template and reuse the template with multiple promotions. Promotion templates determine the type of promotion a user creates.
products:
  - Consumer Goods
release: "264"
---
# Create a Promotion Template (Enhanced Model)

Create promotions by using promotion templates. Create one promotion template and reuse the template with multiple promotions. Promotion templates determine the type of promotion a user creates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53017e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e67 ">To create promotion templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e67 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Promotion Templates**, and then click **New**.
2. Provide these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53017e123">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53017e126">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d53017e123 d53017e126 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Promotion Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Name of the promotion template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Promotion Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">
                  <p>Type of promotion. The options are:</p>
                  <ul>
                    <li>Promotion: Promotions for trade promotion management. </li>
                    <li>Sellable Promotion: Promotions for retail execution.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Activates the template. You can use only active templates to create a promotion
                  template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Record Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Category that you choose for a promotion. This field is auto-populated.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Numeric sorting definition of the template. Used, for example, to sort the templates
                  in an ascending order during promotion creation.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Sales org of the promotion template.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d53017e123 d53017e126 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Description of a promotion template in the languages configured for the sales org.
                  The Description Language 1 field is mandatory.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d53017e123 d53017e126 ">General Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Anchor Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">
                  <p>Node at which a promotion is negotiated. The options are:</p>
                  <ul>
                    <li>None</li>
                    <li>Customer</li>
                    <li>Customer Set</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Active Policy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Indicates whether a promotion created using this template is initially
                  active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">UI Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">
                  <p>Specifies the user interface shown for the promotion. The options are:</p>
                  <ul>
                    <li>Standard UI: Shows the attributes of a selected promotion.</li>
                    <li>Smart UI: This option is applicable only for trade promotion management promotions.
                    </li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Timeframe Settings</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">This section is applicable only for trade promotion management promotions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Product Settings</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">This section is applicable only for trade promotion management promotions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">TPM Settings</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">This section is applicable only for trade promotion management promotions.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d53017e123 d53017e126 ">Retail Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Creation Platform</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">
                  <p>Specifies the platform on which the promotion template is available for use.
                    Possible values are:</p><a name="cg_task_admin_create_promotion_template__ul_gkd_vbx_ycc"><!-- --></a>
                  <ul id="cg_task_admin_create_promotion_template__ul_gkd_vbx_ycc">
                    <li>Laptop</li>
                    <li>Mobility</li>
                    <li>Both</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Selectable Promotion</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">
                  <p>Select this field to create a template that creates selectable promotions.
                  </p>
                  <p style="margin-bottom:0;">Selectable promotions support field sales activities such as orders and surveys. Such
                    field sales activities, including promotions, require the products to be at SKU level.
                    You can add SKUs only in the selectable promotions.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Mobility Color</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Color to highlight promotions in the calendar on mobile devices if the promotions
                  are created by using a specific promotion template in the calendar on mobile devices.
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Special Order Relevant</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">The flag indicates whether the promotion is for special orders.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Consider Listing</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Determines whether all products in active listings are considered as part of the
                  promoted cluster or product group according to the specified listing finding
                  template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Consider Promotion Rewards</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">Specifies if the promotion is considered for rewards.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Display In visit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">The promotion appears on a visit if, on the visit date, the promotion is valid for
                  the business partner of the visit.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Trade Calendar</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">This section is applicable only for trade promotion management promotions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Calculation Settings</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">This section is applicable only for trade promotion management promotions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e123 ">Promotion Scenario Settings</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53017e126 ">This section is applicable only for trade promotion management promotions.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.

- **[Assign a Tactic Template to a Promotion Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_tactic_templates_promotion_templates.htm&release=264.0.0&type=5)**  
    You can use only the tactic templates that are assigned to a promotion template to create tactics.
- **[Assign a Child Promotion Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_child_promotion_templates_promotion_templates.htm&release=264.0.0&type=5)**  
    Use child templates to derive promotions from promotions that are created using the parent promotion template.