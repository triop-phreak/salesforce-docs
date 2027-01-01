---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74c1236e2d73ca91b139a524b557c29b170cceae5d168501d984f14ea93ef4b0
title: Configure Loyalty Program Process Aliases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/configure_loyalty_program_process_aliases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.configure_loyalty_program_process_aliases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59e42c6b211c43f824ba7d65779e468e2bbe8300a63ebb62876f4c9555dca1d6
description: Use aliases to quickly and easily specify object fields as resources. You can also use aliases for loyalty objects and fields instead of providing object-field relationships. To make loyalty aliases available as formula resources, define the formula in a rule condition.
products:
  - Loyalty Management
release: "264"
---
# Configure Loyalty Program Process Aliases

Use aliases to quickly and easily specify object fields as resources. You can also use aliases for loyalty objects and fields instead of providing object-field relationships. To make loyalty aliases available as formula resources, define the formula in a rule condition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21969e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e70 ">To create a loyalty program process alias:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21969e70 ">Expression Set Object Aliases</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important You can’t create an alias for a field that has a polymorphic lookup relationship to two or more objects. For example, you can’t create an alias for the Member field in the Transaction Journal object.

1. From Setup, in the Quick Find box, enter Loyalty Program Process Aliases, and then select **Loyalty Program Process Aliases**.
2. On the Object and Field Aliases page, click **New**.
3. From Usage Type, select **TransactionJournal**.
4. For Create Field Alias For, select either an existing object alias or create an object alias.
5. Select the object for which you want to create a field alias.
6. Select the field for which you want to create the alias.
    
    For example, you can create an alias for the quantity purchased: Transaction Journal > Quantity.
7. Enter the alias name.
8. Save the object alias.
    
    When a loyalty alias is in use, you can’t modify or delete the alias. When the loyalty program process rule is inactive, you can change the source fields of the same data type.