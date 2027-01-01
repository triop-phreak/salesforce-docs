---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6868e21aede4adbafd81ae1003fc7baf59b1bee3b43c53a02caa121f98b89ffb
title: Define Group Class Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_benefit_eligibility_group_class_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_benefit_eligibility_group_class_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e46f5de0b5eb45b8a326d8fbce3455325883fa802beb64f9e49f0ec60d74f1d7
description: To provide more granular benefit options to your users when they use group classes, map the Insurance Benefits Eligibility definitions on an Insurance Policy or Insurance Policy Coverage record to the relevant group classes.
products:
  - Insurance
release: "264"
---
# Define Group Class Eligibility

To provide more granular benefit options to your users when they use group classes, map the Insurance Benefits Eligibility definitions on an Insurance Policy or Insurance Policy Coverage record to the relevant group classes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d410680e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d410680e69 ">To use benefit eligibility definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d410680e69 ">Insurance Policy Management User</td>

          </tr>
        </tbody>
      </table>

To define group class eligibility at the Insurance Policy or Insurance Policy Coverage level, [add a group class to an account](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_benefit_eligibility_group_class_account.htm&release=264.0.0&type=5 "Group classes define a group of employees. To associate a group class with a specific record, add the group class to the account related list.").

1. From an Insurance Policy or Insurance Policy Coverage record, on the Insurance Policy Benefit Eligibility related list, click **Define Group Class Eligibility**.
2. To create mappings between group classes and eligibility definitions, use the Group Class Name and Eligibility Definition dropdown menus.
    
    The available group classes and eligibility definitions are pulled from the account record.
3. To add additional mappings, click **Add**.
    
    You can associate a group class to only one eligibility definition.
4. Save your work.