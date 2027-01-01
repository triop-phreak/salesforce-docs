---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aad1645627d429deda2689950499113b08fd37406686128f724973a8059061cf
title: Configure Search-Before-Create for Contact Point Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_address_configure_search_before_create_for_contact_point_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_search_before_create_for_contact_point_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efe493a08b0f9aa89b4418e5ee2bb7ee7013aa72c76bafdc831cd06ac27555db
description: To help users check for duplicate contact point addresses before creating new business or person accounts, configure Search-Before-Create (SBC) for the Account and Person Account page layouts.
products:
  - Life Sciences
release: "264"
---
# Configure Search-Before-Create for Contact Point Addresses

To help users check for duplicate contact point addresses before creating new business or person accounts, configure Search-Before-Create (SBC) for the Account and Person Account page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d258517e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d258517e68 ">To edit a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258517e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure you add the Contact Point Addresses related list onto the Account record page or the Person Account record page.

1. From the object management settings for Accounts, go to Page Layouts.
    
    Alternatively, to configure SBC for person accounts, go to the object management settings for Person Accounts.
2. To add the **New** button for a person account record page, find and select **Person Account**.
3. Select the appropriate page layout.
    
    The page layout must be active.
4. Select **Related Lists**.
5. In the Contact Point Addresses related list section, and click![settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_tool.png)
6. In the Buttons section, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_page_layout_related_list_plus.png), and make these changes.
    1. Under Standard Buttons, deselect **New**.
    2. Under Custom Buttons, move the New button from the Available Buttons column to the Selected Buttons column.
    3. To confirm your changes, select **OK**.
7. Save your changes.
    
    If prompted, select the overwrite checkbox.