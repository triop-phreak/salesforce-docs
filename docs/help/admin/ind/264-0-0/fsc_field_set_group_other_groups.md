---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d38622d715a5f655a1ded003c6d87a406d6c9b71c6e1a2683a4292877f2fa1
title: Create a Field Set for the How Is This Group Related to Other Groups? Section (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_field_set_group_other_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_field_set_group_other_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a08d1006b0f60620295558b5f4e13cae14484e5d18fd50d1b6a185536c1748b8
description: Customize the fields that show in How is this group related to other groups?section of the Group Builder Edit window.
products:
  - Financial Services
release: "264"
---
# Create a Field Set for the How Is This Group Related to Other Groups? Section (Managed Package)

Customize the fields that show in How is this group related to other groups?section of the Group Builder Edit window.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237569e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237569e72 ">To view the Group Builder Edit window</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237569e72 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions OR FSC Sales OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Relationships with other Groups is the default field set for the How is this group related to other groups? section of the Group Builder Edit window. To view and customize the default field set you must have the Unmanaged Extension Package installed in your Salesforce org. For more information, see Install the Unmanaged Extension Package..

To create new field sets for the How is this group related to other groups? section of the Group Builder Edit window you don’t need the Unmanaged Extension Package.

1. From Setup, select **Object Manager**.
2. Click **Account Account Relationship**.
3. Click **Field Sets**, and then **New**.
4. Enter a Field Set Label, Field Set Name, and Where is this Used?
    
    ![Field set group related to other groups](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_other_groups_new_field_set.PNG)
5. Click **Save**.
6. Drag the fields that you want listed in the field set from the palette to the list. .
    
    ![Add field set group related to other groups.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_other_groups_field_set_pallet.PNG)
7. Save your changes.
8. Make a note of the Field Set API Name. You need the API name to add the field set to a section in the Group Builder Edit window.
    
    ![Custom rel other groups field set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_other_groups_api_name.PNG)
    
    Field Set field limitations:
    
    - You can’t add the following fields in the Group Builder Edit window:
        - Account
        - Account Contact Relationship ID
        - Account Relation Name
        - Active
        - Created By
        - Created Date
        - Deleted
        - External ID
        - InverseRelationship
        - Last Modified By
        - Last Modified Date
        - Owner
        - Record ID
        - Source System ID
        - System Modstamp
    - You can add fields only from Account Account Relationship object.
    - You can’t add fields from other objects like Account and Contact.
    - Contact field must be added to the field set. If it is not added, it shows in the Group Builder Edit window as the last column.
    - You can’t add custom fields Time, Text (Encrypted), or Formula.

#### See Also

- [Install the Unmanaged Extension Packages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_install_unmanaged_package.htm&type=5&language=en_US)
- [_Salesforce Help_: About Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_sets.htm&type=5&language=en_US)