---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6ba52dbd9e9ea2414c8d462beffef228a60976a5a46913e2039b9c2649743b8
title: Link a Record Alert Data Source Expression Set Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_data_source_expression_set_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_data_source_expression_set_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1526d18647f5f64f043c149a515de0de022c81c18d3b6f63797d89866d8a5dbd
description: Link your expression set and the object in your expression set.
products:
  - Manufacturing
release: "264"
---
# Link a Record Alert Data Source Expression Set Definition

Link your expression set and the object in your expression set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1719e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1719e56 ">To create a Record Alert Data Source Expression Set Definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1719e56 ">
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

Before you create a record alert expression set definition, make sure you create an expression set that contains your record alert template.

1. From the App Launcher, enter and select **Record Alert Data Source Expression Set Definition**.
2. Click **New**.
3. For Label and Name, enter the expression set name and label that you created in the Create a Record Alert Expression Set topic.
4. In the Expression Set Definition field, search for the expression set definition that you created in the Create a Record Alert Expression Set topic.
5. For Expression Set Object, select the object that the expression set is associated with.
6. For Record Alert Data Source, select the record alert data source that you created in Create a Record Alert Data Source topic.
7. Select **Active**.
    
    ![New record alert data source expression set definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_data_source_expression.png)
8. Save your changes.

#### See Also

- [Create a Record Alert Data Source](https://help.salesforce.com/s/articleView?id=ind.record_alerts_business_rules_engine_data_source.htm&release=264.0.0&type=5 "Create a data source with record type Business Rules Engine. A Business Rules Engine data source allows a record alert to show in the Alert Flexcard when a record alert is created based on the Business Rules Engine logic.")
- [Create a Record Alert Expression Set](https://help.salesforce.com/s/articleView?id=ind.record_alerts_create_expression_set.htm&release=264.0.0&type=5 "Using Business Rules Engine, build an expression set that triggers the Record Alert Template to show when a record meets the conditions in the expression set. You can also limit showing the alert only to users with a certain profile or role using the Get User Data element.")