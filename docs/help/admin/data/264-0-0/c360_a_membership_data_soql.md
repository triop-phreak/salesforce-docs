---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5179eab9df2110ca55fa58b5e0fd6c089155058d80e2ad9e6f3232a1fe31cf3
title: Query Data using SOQL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_membership_data_soql.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_membership_data_soql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f0478d736ff1f0d4b1b68f8a0ce15e0bc5e3f2a60ba6c044b7ff37b7c7ce8ff
description: In Data 360, you can analyze segment membership data using SOQL in Data Explorer.
products:
  - Data 360
release: "264"
---
# Query Data using SOQL

In Data 360, you can analyze segment membership data using SOQL in Data Explorer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d163063e67">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163063e67 ">To view data in Data Explorer and to run a query:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163063e67 ">
              <p>One of these permission sets:</p><a name="c360_a_membership_data_soql__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_membership_data_soql__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, click **Data Explorer**.
2. From the Object dropdown list, select **Data Model Object**.
3. Select your DMO table name (for example: Individual - Latest).
4. Click **Copy SOQL**, and click **Copy**.

To run a query, paste the SOQL statement into the Developer Console.

#### See Also

- [_Salesforce Help_: Open the Developer Console](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_opening.htm&type=5&language=en_US)