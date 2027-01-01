---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 274965593ad497d0a467988d1ccb17360269f8bf9f4d725a39234f0c59dec70f
title: Create a Semantic Model with a Currency Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_currency_field_in_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_currency_field_in_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0777d6885ebb638a219d22d22c1cc8f9b0095be828b4eba51f22e49b2eaf4fa8
description: Create a semantic model with a currency field to convert the values into the corporate currency. To preserve the original value of the measure before conversion, clone the Currency field as a Number data type field.
products:
  - Data 360
release: "264"
---
# Create a Semantic Model with a Currency Field

Create a semantic model with a currency field to convert the values into the corporate currency. To preserve the original value of the measure before conversion, clone the Currency field as a Number data type field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18406e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18406e63 ">To create a semantic model with a currency field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18406e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Semantic Layer tab, create a semantic model.
2. In the Select Data Objects for Semantic Model window, select the data model object that contains a field of type Currency.
3. Under **Field Name**, select the currency field that you want to add.
    
    A Currency ISO Code field that matches the currency is selected automatically.
4. Click **Create**.
5. To view the field's original value (unconverted currency), select the currency field, then from the options menu, select **Clone as Original Value**.
    
    A new field appears with the suffix "(Original)", showing the unconverted value as a Number data type.