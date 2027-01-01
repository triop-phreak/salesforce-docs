---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7aefcd7875d751589530481cb3abb800404588ac51d869595c5404259aa2d2
title: Audience Insights DMO Schema Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_audience_insights_dmo_schema_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_audience_insights_dmo_schema_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1000a2507d2fb57286d55401515d0dc1ad63935869a707dc747a2704bf4f4c1a
description: In Data Cloud, the Audience Insights DMO has these schema attributes.
products:
  - Data 360
release: "264"
---
# Audience Insights DMO Schema Attributes

In Data Cloud, the Audience Insights DMO has these schema attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220160e45">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220160e48">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220160e51">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220160e54">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220160e57">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Activation Id</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Activation_Id__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">ID of the activation</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“85RVF000000Ebyz2AC”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Activation Name</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Activation_Name__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Name of the activation</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“NTO - High Value Customers to Google Ads”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Audience Id</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Audience_Id__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Audience ID assigned in the partner platform</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“8825876366”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Category</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Category__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Name of the insights attribute</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“Travel to NYC”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Category Path</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Category_Path__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text/Nullable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Category path of the insights attribute (availability depends on insight type)</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“Travel &gt; Travel to US &gt;”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Created Date</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Created_Date__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">DateTime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Date and time when the insights report snapshot was added</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">2023-05-05T03.05.06.007</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Criterion Id</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Criterion_Id__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Partner assigned reference ID for a given insight category attribute</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“90700”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Index Value</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Index_Value__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Raw index value provided by the partner for each category</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">0.50, 20.0</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Insight Type</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Insight_Type__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Name of the insight type</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“AGE”, “GENDER”, “IN-MARKET”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Partner Account Id</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Partner_Account_Id__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Account ID in the partner platform that’s associated with the activation target</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“3487623876”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Partner Name</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Partner_Name__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Name of the platform partner</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“GOOGLE”, “META”, “SNAPCHAT”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Propensity Score</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Propensity_Score__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">
              <p>Propensity, or likelihood that members of the activated audience fall into this
                category versus the larger Google baseline user population</p>
              <p style="margin-bottom:0;">This value is derived from the
                index value using this formula: IIF(index_value &gt;= 1, index_value, (1/index_value) *
                -1)</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">
              <ul>
                <li>Propensity Score = -2.0 (Index Value = 0.50);</li>

                <li>Propensity Score = 20 (Index Value = 20.0)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">QK Criterion Id</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">QK_Criterion_Id__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Not populated</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Report Job Id</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Report_Job_Id__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Report Job Run ID that relates all category scores retrieved for a segment at a particular point in time (snapshot)</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">GUID</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Segment Id</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Segment_Id__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Record ID of the activated segment described by the insights report</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“1sgVF000000TzZZYA0”</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e45 ">Segment Name</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e48 ">Segment_Name__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e51 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e54 ">Name of the activated segment described by the insights report</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d220160e57 ">“NTO - High-Value Customers”</td>

          </tr>
        </tbody>
      </table>