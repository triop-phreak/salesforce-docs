---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a35c59bd96936a8953a5d76dd85da8cf15ecda38d586f787fb35d02e4eeb2138
title: Create Referral Assignment Rules with Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_create_assignment_rules_with_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_assignment_rules_with_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79e8dce43e063f0930c3b5ef512bb307e16ad4495533dc189c2df728821e223e
description: Create a referral assignment rule by using a Business Rules Engine expression set to evaluate complex, multi-condition routing logic. Use expression sets when your assignment criteria depend on decision matrices, calculated thresholds, or multi-tiered rules.
products:
  - Financial Services
release: "264"
---
# Create Referral Assignment Rules with Expression Sets

Create a referral assignment rule by using a Business Rules Engine expression set to evaluate complex, multi-condition routing logic. Use expression sets when your assignment criteria depend on decision matrices, calculated thresholds, or multi-tiered rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d318875e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318875e68 ">To create referral assignment rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318875e68 ">
              <p>Referral Management Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Intelligent Referral Management, and then select **Intelligent Referral Management**.
2. Click **Referral Assignment Rules**.
3. Select **Business Rule Engine-Based Assignment**.
4. Search and select an expression set.
    
    You can select only one expression at a time. The list only shows active expression sets created with the Referral Management usage tag. [Refer to this example use case to learn how to create an expression set for referral assignments](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_expression_set_referral_assignments.htm&language=en_US).
5. Save the changes.

- **[Example Usecase to Create an Expression Set for Referral Assignments](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_expression_set_for_referral_assignment_rules.htm&release=264.0.0&type=5)**  
    Learn how to create Business Rules Engine expression sets and decision tables. This example walks you through creating a decision table, building expression set logic, simulating outcomes, and mapping outputs to route high-net-worth referrals to sales specialists.