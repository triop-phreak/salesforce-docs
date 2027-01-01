---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6668cb13411303992da7a451ad18bd512e10237e180bd2942187a48a9f6c8e32
title: Use Vlocity Cards to Display Metadata for Plan Items in the Orchestration Plan View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_using_vlocity_cards_to_display_metadata_for_plan_items_in_the_orchestrationplan_view_237380.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_using_vlocity_cards_to_display_metadata_for_plan_items_in_the_orchestrationplan_view_237380.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c63c2043fa1f15ce2b1235e23ab4900886c6befc40e5ccfbd587444c713b811
description: Industries Order Management provides a set of Vlocity Cards-based layouts to display fields with metadata for each Orchestration item in the Orchestration Plan View page. The metadata that you can display may differ for each item type.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Vlocity Cards to Display Metadata for Plan Items in the Orchestration Plan View

Industries Order Management provides a set of Vlocity Cards-based layouts to display fields with metadata for each Orchestration item in the **Orchestration Plan View** page. The metadata that you can display may differ for each item type.

![An autotask orchestration item showing the View More link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/xom_orch_metadata_plan_items.png)

Out of the box, Salesforce provides a set of the following predefined card-based layouts for the **Orchestration Plan** view that displays metadata for Autotask, Callout, Milestone, and Manual Task item types:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8413e44">
              <p style="margin-bottom:0;">Card/Layout Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8413e47">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8413e50">
              <p style="margin-bottom:0;">Version</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8413e53">
              <p style="margin-bottom:0;">Template</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8413e56">
              <p style="margin-bottom:0;">Contains Cards/Layout</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Card/Layout Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e44 ">
              <p style="margin-bottom:0;">xom-opv-attribute-config</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e47 ">
              <p style="margin-bottom:0;">Layout</p>
            </td>
            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e50 ">
              <p style="margin-bottom:0;">1</p>
            </td>
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e53 ">
              <p style="margin-bottom:0;">xom-opv-attribute-config-container</p>
            </td>
            <td data-label="Contains Cards/Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e56 ">
              <p style="margin-bottom:0;">xom-opv-max-size-attribute</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Card/Layout Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e44 ">
              <p style="margin-bottom:0;">xom-opv-container</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e47 ">
              <p style="margin-bottom:0;">Layout</p>
            </td>
            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e50 ">
              <p style="margin-bottom:0;">1</p>
            </td>
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e53 ">
              <p style="margin-bottom:0;">xom-opv-container</p>
            </td>
            <td data-label="Contains Cards/Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e56 ">
              <p>xom-opv-card-items-container</p>
              <p style="margin-bottom:0;">xom-opv-card-name-link</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Card/Layout Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e44 ">
              <p style="margin-bottom:0;">xom-opv-item-modal</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e47 ">
              <p style="margin-bottom:0;">Flyout</p>
            </td>
            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e50 ">
              <p style="margin-bottom:0;">1</p>
            </td>
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e53 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>
            <td data-label="Contains Cards/Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d8413e56 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>
          </tr>
        </tbody>
      </table>

You can customize the default layouts to meet your business requirements.

The new layouts are not installed as part of the managed package. You can install the new layouts in the **Vlocity Cards** page using the **Install XomCards** datapack.

![The Layouts and Cards window, with Install XOMCards highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_import_vcard_decomp_page.png)

To install the layouts:

1. In the top menu, click the **Vlocity Cards** tab. If the tab is not displayed, click the plus icon and click the **Vlocity Cards** link in the **All Tabs** page.
2. In the **Layouts & Cards** page, in the top right corner, click the **Additional Actions** down-caret icon.
3. Click the **Install XOMCards** menu option. The Select Items to Import screen appears.
4. Click the check boxes to select or deselect the items you want to import, then click **Next**.
5. Review the items you want to import, then click **Next**. The import process starts.
6. Once the import is complete, click **Activate Now**.
7. In the **Activation Complete** dialog window, click **Done**.

- **[Modify a List of Fields Displayed for Plan Items in the Orchestration Plan View](https://help.salesforce.com/s/articleView?id=ind.comms_t_modifying_a_list_of_fields_displayed_for_plan_items_in_the_orchestration_planview_237515.htm&release=264.0.0&type=5)**  
    After layouts are installed, you can customize JSON in the xom-opv-attribute-confi layout.