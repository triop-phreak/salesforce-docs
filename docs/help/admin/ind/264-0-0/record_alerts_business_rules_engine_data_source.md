---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de1fbd08a71bd4ed402a67b79beadaa524f1ea3ac92b9d1044a32b67baae1a25
title: Create a Record Alert Data Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_business_rules_engine_data_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_business_rules_engine_data_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f768c955959b5e95e1549e1a099442bc114a12944c6b13ad595aee411196b13d
description: Create a data source with record type Business Rules Engine. A Business Rules Engine data source allows a record alert to show in the Alert Flexcard when a record alert is created based on the Business Rules Engine logic.
products:
  - Manufacturing
release: "264"
---
# Create a Record Alert Data Source

Create a data source with record type Business Rules Engine. A Business Rules Engine data source allows a record alert to show in the Alert Flexcard when a record alert is created based on the Business Rules Engine logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4008e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4008e65 ">To create a Record Alert data source:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4008e65 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>Access Record Alerts for Business Rules
                Engine</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industries Service Excellence</p>
            </td>

          </tr>
        </tbody>
      </table>

The Data Source let's the record alert created from the BRE logic display in the Record Alert FlexCard.

1. From Setup, in the Quick Find box, enter Record Alert, and then select **Record Alert Data Source**.
2. Click **New Record Alert Data Source**.
3. Enter a label and data source name.
4. For Apex Class, select the class that stores alerts external to Salesforce.
5. Select **Is Active**.
6. For Type, select **BRE**.
7. Save your changes.

#### See Also

- [Link a Record Alert Data Source Expression Set Definition](https://help.salesforce.com/s/articleView?id=ind.record_alerts_data_source_expression_set_definition.htm&release=264.0.0&type=5 "Link your expression set and the object in your expression set.")