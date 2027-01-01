---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adee0c6864f9a34f35fba83b2b4ff5d4500dd3d10eed3e8645633ccb28bf0422
title: Edit an Insight
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_a_calculated_insight_in_customer_data_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_calculated_insight_in_customer_data_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3fc85eb01ed8c0f79c34824ac5fed7efe05c07f580f750b85a2566634f73558
description: If you created an insight using SQL or Insight Builder, you can change its attributes or logic and reuse it.
products:
  - Data 360
release: "264"
---
# Edit an Insight

If you created an insight using SQL or Insight Builder, you can change its attributes or logic and reuse it.

Insight Editing Guidelines

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111911e36">Item</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111911e39">Guidelines and Limitations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d111911e36 ">Measures</td>

            <td data-label="Guidelines and Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d111911e39 ">
              <ul>
                <li>You can’t change the API name, data type, or rollup behavior.</li>

                <li>You can add only aggregatable measures to an aggregatable insight.</li>

                <li>You can add any measure to a non-aggregatable insight.</li>

                <li>You can’t remove existing measures.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d111911e36 ">Dimensions</td>

            <td data-label="Guidelines and Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d111911e39 ">
              <ul>
                <li>You can’t change the name or data type.</li>

                <li>You can only add dimensions to an insight if it’s a key qualifier dimension.
                  See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dlo_dmo_key_qualifiers.htm&amp;release=264.0.0&amp;type=5" title="Data 360 adds key qualifier fields to data lake objects (DLOs) and data model objects (DMOs). Key qualifier fields can also be added when you create object relationships and object mappings between DLOs and DMOs.">Key
                    Qualifiers</a>.</li>

                <li>You can’t update a non-transformed dimension. In this select statement, you
                  can’t update the <code>soldToCustomer__c</code> dimension, <code>SELECT
                      SalesOrder.soldToCustomer__c AS soldToCustomer__c</code>.</li>

                <li>You can’t remove existing dimensions.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Calculated Insights tab.
2. Open the calculated insight, and click **Edit**.
3. Make your changes, and click **Update**.
4. Click **Save**.