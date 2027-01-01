---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b7f3c940a2028a8f791a91d61c280d6911ffd382af8e998a2070b175b7c61bc
title: Convert a Referral
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_convert_referral.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_convert_referral.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea94c29dc3ffa3ac51ac99d68fb6d044e86b12b88be38f4fb4f7361210391c0b
description: Move a qualified referral into your sales pipeline by converting it into an account, contact, opportunity, or lead. Carry prospect details and referrer context forward automatically to eliminate manual data re-entry and prepare downstream teams for immediate client outreach.
products:
  - Financial Services
release: "264"
---
# Convert a Referral

Move a qualified referral into your sales pipeline by converting it into an account, contact, opportunity, or lead. Carry prospect details and referrer context forward automatically to eliminate manual data re-entry and prepare downstream teams for immediate client outreach.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d97559e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97559e68 ">To convert a referral: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97559e68 ">
              <p>Referral Management User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Referrals**, and then open the referral record.
2. From the action menu on the record page, click **Convert**.
3. For each target object, such as Account, Contact, Opportunity, or Lead, select whether to create a record or link to an existing record.
4. Review the pre-filled fields mapped from the original referral.
5. Click **Convert**.
    
    A summary dialog appears the newly created or linked records. The original referral record status updates to Converted status, maintaining an auditable link to the resulting records.