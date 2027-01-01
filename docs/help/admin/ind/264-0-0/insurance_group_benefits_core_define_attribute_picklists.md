---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5628dfbcbdfb57658224c2fefab975963a54968626647007a45fd9bf3583f173
title: Define Attribute Picklists for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_define_attribute_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_define_attribute_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f73b853b0fd40a6af51c24712e13856e8dc8fbc72a7ca58056b76f4aeb06e7ac
description: Start by defining picklists that hold reusable sets of values. You reference these picklists later when you create attributes. For example, a Deductible attribute can pull values like $50, $100, $250. To use picklists with your attributes, define the picklists first before creating the attributes.
products:
  - Insurance
release: "264"
---
# Define Attribute Picklists for Group Benefits

Start by defining picklists that hold reusable sets of values. You reference these picklists later when you create attributes. For example, a Deductible attribute can pull values like $50, $100, $250. To use picklists with your attributes, define the picklists first before creating the attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d317702e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d317702e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d317702e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Attribute Picklists**.
2. Click **New**.
3. Enter these field values:
    
    - Name: Limit
    - Data Type: Currency
    - Status: Active
    - Description: Available limit values for coverage
4. Click **Save**.
5. On the Related tab, in Attribute Picklist Values, click **New**.
6. Enter these field values:
    
    - Name: TwoThousand
    - Code: TwoThousand
    - Status: Active
    - Default: Selected
    - Display Value: $2,000
    - Value: $2,000
7. Save your changes.

Repeat the same procedure for the following picklists:

  
| picklist | data type | values |
| --- | --- | --- |
| Limit | Currency | 2000, 3000, 5000, 10000 |
| Deductible | Currency | 50, 100, 250, 500 |
| Copay | Percentage | 0%, 10%, 25% |
| Coinsurance | Percentage | 0%, 10%, 20%, 30%, 40% |
| Number of Days Covered | Number | 3, 5, 10, 15, 30, 60, 90 |
| Gender | Text | Male, Female, Other |
| Marital Status | Text | Single, Married, Divorced, Widowed, Other |
| Smoker Status | Text | Tobacco, Non-Tobacco |
| Association with Primary Member | Text | Self, Other, Child, Spouse, Parent, Parent-in-law |