---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b08044ae228f06d2082d49f86e906e9f5e500e9bbfea5520618a5bef2af17194
title: Create Key-Value Based Referral Assignment Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_create_assignment_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_assignment_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36f2e600f0fcffd1524f8261e99871a4cc58903551fbd2cbf34aa8587b7385fa
description: Create referral assignment rules by defining logical conditions that are built from direct field-level comparisons. Define rule entries and set their evaluation order so that the assignment engine assigns each referral to the first matching entry and stops evaluating.
products:
  - Financial Services
release: "264"
---
# Create Key-Value Based Referral Assignment Rules

Create referral assignment rules by defining logical conditions that are built from direct field-level comparisons. Define rule entries and set their evaluation order so that the assignment engine assigns each referral to the first matching entry and stops evaluating.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d41174e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41174e68 ">To create key-value based referral assignment rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41174e68 ">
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
3. Select **Key-Value-Based Assignment**.
4. Click **New Assignment Rule**.
5. Enter a rule name, description, and the sort order.
    
    The sort order is the sequence in which the assignment rules are evaluated. Referrals are assigned by using the first matching entry, at which point evaluation stops.
6. Configure the rule criteria, and select who to assign the referral to.
7. Activate the rule.
8. To reorder rules, click **Reorder Rules**.
9. To update the context definition with your new or updated rule changes, click **Update** next to the Context Definition field.