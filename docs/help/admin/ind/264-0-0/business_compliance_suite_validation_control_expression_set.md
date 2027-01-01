---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb57a5deddfd4f0ab95ccbfbf9e540f9a4d326e49d1c9870f0912e7aebdf081c
title: Create an Expression Set for Compliance Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_validation_control_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1398f9d776ae0c44282fe7491bb32faa67e7aa55e5b304adeab41845c4384168
description: Expression sets consist of a series of steps connected in a logical flow built from variables, constants, conditions, calculations, lookups, and aggregations. Create an expression set with conditions to verify compliance, and add the compliance check element to indicate whether the control is compliant or not.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Expression Set for Compliance Controls

Expression sets consist of a series of steps connected in a logical flow built from variables, constants, conditions, calculations, lookups, and aggregations. Create an expression set with conditions to verify compliance, and add the compliance check element to indicate whether the control is compliant or not.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d10937e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10937e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10937e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you set up expression sets, learn more about the Business Rules Engine [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US).

Expression Set Elements:

- The Compliance Check element indicates whether the compliance control is compliant. Customize a compliance message to show to your users, such as loan officers and underwriters, when a record isn't compliant. Use merge fields to input dynamic information into the message. This element is required when an expression set usage type is compliant.
- The Compliance Control Log element adds business context to the compliance control log in the compliance audit trail. Use the compliance control log element to keep a log of the attributes in the context definition, such as the age of the person or their total net worth.

1. From the App Launcher, find and select **Business Rules Engine**.
2. From the navigation bar, select **Expression Sets**.
3. Click **New**.
4. Enter a name and an API name for the expression set.
5. Select **Compliance** as the usage type.
    
    To associate an expression set with a compliance control, the expression set usage type must be Compliance.
6. Select the context definition that you created.
    
    To associate an expression set to a compliance control, you must select a context definition.
7. Save your changes.
8. To open the version in Expression Set Builder, in the Expression Set Versions section, click the version name.
9. Customize the [expression set](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US).
10. Select the **Compliance Check** element.
    
    To associate an expression set to a compliance control, you must select and configure the compliance check element. Select whether the expression set calculation is compliant or not.
    
    1. When the expression set calculation is compliant, set Is Compliant to **True**.
    2. When the expression set calculation isn't compliant, set Is Compliant to **False**.
    3. Enter a compliance message.
    4. To dynamically add details, such as Account ID and Account Name, in your compliance message to be shown to a client, click **Add Merge Key**.
11. If needed, select the **Compliance Control Log**.
    1. Enter a parameter name.
    2. Select a resource that you created in the associated context definition.
    3. To include additional parameters and resources, click **Add Parameter**.
12. Save and activate the expression set.

The IT Admin adds the rule processor to a compliance control and update the compliance control's configuration details.