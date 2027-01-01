---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 268d792d747cadb5c19d219b3fd6bd5a4d289a983e0e8e43ecbaf7a9b92c8ea2
title: Create Object Field Aliases for Collection Plan Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_create_object_field_aliases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_create_object_field_aliases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0247939cc325b360123e2b40125eb73d4c66eeef3a364ca397231b6e4f7586f
description: Create aliases for the CurrentDueAmount, Status, and DaysPastDue fields of the Collection Plan object. These fields are used in the prebuilt expression set, Determine Case Eligibility for Legal Proceedings, to verify if the case is eligible for legal proceedings. To use object fields as variables in expression sets, the fields must have field aliases defined.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Object Field Aliases for Collection Plan Fields

Create aliases for the CurrentDueAmount, Status, and DaysPastDue fields of the Collection Plan object. These fields are used in the prebuilt expression set, Determine Case Eligibility for Legal Proceedings, to verify if the case is eligible for legal proceedings. To use object fields as variables in expression sets, the fields must have field aliases defined.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15759e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15759e68 ">To configure an object field alias:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15759e68 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Collections and Recovery Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Object and Field Aliases**.
2. Click **New**.
3. Select **Default** as the user type.
4. In Create Field Aliases, select **New Object Aliases**.
5. Enter CollectionPlanToTest as the object alias name.
    
    Make sure that you don't change the object alias name. The prebuilt expression set, Determine Case Eligibility for Legal Proceedings, uses this object and field aliases to determine if the case is eligible for legal proceedings. If you change the object alias name, make sure that you update the same in the expression set.
6. To create field aliases:
    
    1. In Source Field Name, enter Collection Plan >.
    2. Select **CurrentDueAmount**.
    3. Enter a corresponding field alias name, and save the changes.
    
    Repeat these steps to create aliases for the Status, and DaysPastDue fields.