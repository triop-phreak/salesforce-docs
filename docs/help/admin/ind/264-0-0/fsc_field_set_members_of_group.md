---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41ce169da4239780d338d1ce73c63719329a1e3e78072097566ceea992844d7d
title: Create a Field Set for the Who Are the Members of This Group? Section (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_field_set_members_of_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_field_set_members_of_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d4c44689b39720258bce9fe9050ab6970fd6e98466d2aa4342bc75d405bd8cd
description: Customize the fields that show in the Who are the members of this group? section of the Group Builder Edit window.
products:
  - Financial Services
release: "264"
---
# Create a Field Set for the Who Are the Members of This Group? Section (Managed Package)

Customize the fields that show in the Who are the members of this group? section of the Group Builder Edit window.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90825e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90825e72 ">To view the Group Builder Edit window</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90825e72 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions OR FSC Sales OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Group Members is the default field set for the ‘Who are the members of this group?’ section of the Group Builder Edit window. To view and update the default field set you must have the Unmanaged Extension Package installed in your Salesforce org. Refer to the Install the Unmanaged Extension Package document for more details.

You can create new field sets for the ‘Who are the members of this group?’ section of the Group Builder Edit window without the Unmanaged Extension Package.

1. From Setup, select **Object Manager**.
2. Click **Account Contact Relationship**.
3. Click **Field Sets**, and then **New**.
4. Enter a **Field Set Label**, **Field Set Name**, and add information in the **Where is this Used?** box.
    
    ![Field set members of this group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_group_members_new_field_set.PNG)
5. Click **Save**.
6. Drag the fields that you want listed in the field set from the palette to the list.
    
    ![Add field set members of this group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_group_members_field_set_pallet.PNG)
7. Save your changes.
8. Make a note of the Field Set API Name. You need the API name to add the field set to a section in the Group Builder Edit window.
    
    ![Custom members field set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_group_members_api_name.PNG)
    
    Field Set field limitations:
    
    - You can’t add the following fields in the Group Builder Edit window:
        - Account
        - Account Contact Relationship ID
        - Active
        - Created By
        - Created Date
        - Deleted
        - Direct
        - Last Modified By
        - Last Modified Date
        - Source System ID
        - System Modstamp
    - You can add fields only from Account Contact Relationship object.
    - You can’t add fields from other objects like Account and Contact.
    - Contact field must be added to the field set. If it is not added, it shows in the Group Builder Edit window as the last column.
    - You can’t add custom fields Time, Text (Encrypted), or Formula.

#### See Also

- [Install the Unmanaged Extension Packages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_install_unmanaged_package.htm&type=5&language=en_US)
- [_Salesforce Help_: About Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_sets.htm&type=5&language=en_US)