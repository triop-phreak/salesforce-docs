---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94d4fad0ef3924fa11b3e5d4861d4bf986a532bdc33b3300fb98e86ea320cacb
title: Change the Data Type of a Field to Currency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_currency_change_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_currency_change_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 795c4be15cfe7e9a27ef7748b5f7e9b1ce8edf4cbdf422c133d61ae6c50be488
description: Change a numeric field, such as a measure, to a currency field. For example, you need to report account revenues in multiple currencies to accommodate international operations, but the account revenue is stored in a Number field. To get accurate reporting and enable conversions between currencies, you must use a currency field that’s linked to a Currency ISO Code field.
products:
  - Data 360
release: "264"
---
# Change the Data Type of a Field to Currency

Change a numeric field, such as a measure, to a currency field. For example, you need to report account revenues in multiple currencies to accommodate international operations, but the account revenue is stored in a Number field. To get accurate reporting and enable conversions between currencies, you must use a currency field that’s linked to a Currency ISO Code field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5896e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5896e63 ">To change the data type of a field to currency:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5896e63 ">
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

1. In Data Cloud, on the Semantic Layer tab, edit an existing model.
2. In the Semantic Model Builder, select the data object that includes the field that you want to modify.
3. Click the field you want to modify to open the properties panel.
4. From the Data Type dropdown menu, select **Currency** and click **Apply**.
5. In the Select Currency ISO Code window, select the data object field that specifies the Currency ISO Code.
6. Click **Save**.
7. Open the properties panel of the currency field, and verify that the data type is Currency and that the ISO Code field is linked.

After you change a field’s type to Currency, the record currency (Currency ISO Code field) is added to the model. When you convert another field to Currency, it will be automatically associated with the existing Currency ISO Code field.