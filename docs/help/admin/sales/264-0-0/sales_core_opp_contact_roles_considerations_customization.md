---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ccf3c933ae9c3bb1590d80ba42a9ebc3876248bd993d3296be59c7048a23534
title: Considerations for Customizing Opportunity Contact Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_core_opp_contact_roles_considerations_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_core_opp_contact_roles_considerations_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11e09d6f8a52a614e00996123f3b16cec23d8d37f9e056a9af32a6fa5dcd81d7
description: Review considerations for customizing opportunity contact roles in Lightning Experience, and understand the differences from Salesforce Classic.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Customizing Opportunity Contact Roles

Review considerations for customizing opportunity contact roles in Lightning Experience, and understand the differences from Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51192e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51192e61 ">To set up and configure opportunity contact roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51192e61 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note This information applies to opportunity contact roles, a type of [contact roles](https://help.salesforce.com/articleView?id=sales_core_contact_roles.htm&type=5&language=en_US).

## Lightning Experience

- You can create a maximum of 100 custom fields for an opportunity contact role.
- When you make customizations in Lightning Experience, your users don’t see them in the Contact Roles related list on an opportunity in Salesforce Classic.
- Custom fields, buttons, and page layouts, along with validation rules and Apex triggers, are only available in Lightning Experience.
- Contacts marked as primary appear first in the contact roles related list on opportunities, with the (![Primary icon for primary opportunity contact](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/contactroles/sales_ocr_primary_icon.png)) icon. When you remove the Primary field from the contact roles related list on the opportunity page layout, the (![Primary icon for primary opportunity contact](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/contactroles/sales_ocr_primary_icon.png)) icon no longer appears next to the primary contact. You can’t remove the Primary field from the opportunity contact role page layout.

## Salesforce Classic

- You can add and edit opportunity contact role picklist values in Setup. Customization options such as custom fields, buttons, and page layouts, along with validation rules and Apex triggers, aren't available in Salesforce Classic.
- The Add and Edit pages show only the contact, role, and primary contact for the opportunity.