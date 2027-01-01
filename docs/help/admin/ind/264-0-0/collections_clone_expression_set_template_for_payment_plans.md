---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0c126ccaa3c74f85b7fe1b6923c53c7d40e95958e0020f570934034dce885ef
title: Create an Expression Set from a Prebuilt Expression Set Template for Payment Plan Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_clone_expression_set_template_for_payment_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_clone_expression_set_template_for_payment_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed501e298cf1abc0be04e534ee12023f84eb63b2ba19e81deb6772f2206cbe77
description: Collections and Recovery includes a prebuilt expression set template, Payment Plan Mapping Expression Set. Create an expression set from this template.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Expression Set from a Prebuilt Expression Set Template for Payment Plan Mapping

Collections and Recovery includes a prebuilt expression set template, Payment Plan Mapping Expression Set. Create an expression set from this template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11732e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11732e68 ">To view an expression set template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11732e68 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11732e68 ">To save an expression set template as an expression set or an expression set
              version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11732e68 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

The prebuilt expression set template references the decision table that contains the financial account type to payment plan mapping details. When you create an expression set from this template, make sure that you retain the same name. The prebuilt Omniscript, CollectionsCreatePaymentPlansForCustomers references this expression set template.

1. [Create an expression set](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set_using_templates.htm&language=en_US) from the prebuilt, read-only expression set template, Payment Plans for Collections.
    
    Make sure that you retain the name of the expression set as is.
2. Activate the expression set.
3. If you have renamed the decision table from its default name, FAPaymentPlanMapping, to something else, follow these steps to update the lookup table reference in the expression set that you created earlier.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. From the app navigation menu, select **Expression Set Templates**.
    3. Open the expression set that you created earlier.
    4. Expand the FAPaymentPlanMapping lookup table.
    5. Specify the changed lookup table name.
    6. Save your changes and activate the expression set.