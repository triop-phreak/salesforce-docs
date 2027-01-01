---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0666a842ee2d273d791ef505518c8f36c0c59caaf2164a4a6dfb8c553320a775
title: Configure Custom Formulas for License Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_license_management_configure_custom_formulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_configure_custom_formulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 832f3974a6aedc9c3617bf348125ac65361bd7d1609e2b7ac2f608e3f948dcf2
description: Prepare your org for License Management by configuring custom validation rules for evaluating the status of HCP licenses.
products:
  - Life Sciences
release: "264"
---
# Configure Custom Formulas for License Validations

Prepare your org for License Management by configuring custom validation rules for evaluating the status of HCP licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90899e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90899e68 ">To create custom formulas:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90899e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Create a custom formula field by using a checkbox as the formula return type. This checkbox serves as an automated check to indicate whether the license validation is successful or not.

1. From the object management settings for Business License, go to Fields & Relationships.
2. Select **New**.
3. In Data Type, select **Formula**, and then click **Next**.
4. Add a field label.
    
    The field name is automatically populated.
5. In Formula Return Type, select **Checkbox** and click **Next**.
6. Add a formula for the validation evaluation.
    
    For example, to check if a license is active, select Advanced Formula and then insert isActive.
7. To make sure your formula is valid, select **Check Syntax**, and then click **Next**.
8. Select the profiles the formula is visible to, and click **Next**.
    
    The page layout is automatically selected. Keep it as is.
9. Save your changes.

#### See Also

- [Build a Formula Field](https://help.salesforce.com/s/articleView?id=platform.customize_formulas.htm&type=5&language=en_US)