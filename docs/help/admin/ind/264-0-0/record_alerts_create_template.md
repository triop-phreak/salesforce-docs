---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55803981bd5940bcab951ec03b4f85d17dedef1f936c1063297bc82ec9da332b
title: Create a Record Alert Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_create_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_create_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3950faccc1f24c9a9095d55f1f8321957338d0e03d559a76870c1d1436866b5e
description: Create a record alert template that shows in the Alerts FlexCard when a record meets the conditions in the record alert expression set.
products:
  - Manufacturing
release: "264"
---
# Create a Record Alert Template

Create a record alert template that shows in the Alerts FlexCard when a record meets the conditions in the record alert expression set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4187e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4187e65 ">To create a Record Alert Template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4187e65 ">Industries Service Excellence</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, enter and select **Business Rules Engine**.
2. Select **Record Alert Template**.
3. Click **New**.
4. Enter a label and a name for the template.
    
    Make note of the Record Alert Template Name, you’ll use it later in the Record Alert element to configure the expression set.
5. Enter a subject and description that shows on the Alerts FlexCard.
6. Select a RecordAlertCategory.
    
    Use categories to organize Record Alerts by priority, severity, or type when they show for the user.
7. Click **Save**.
    
    ![New record alert template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_new_template.png)

#### See Also

- [Set Up Record Alerts Categories](https://help.salesforce.com/s/articleView?id=ind.record_alerts_categories.htm&type=5&language=en_US)