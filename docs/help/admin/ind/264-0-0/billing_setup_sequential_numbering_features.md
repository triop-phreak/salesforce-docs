---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d51bf9d8cf40c66374329976b0e22fc9b4b104eb6bda3fb9e881550aae853d7
title: Turn On Sequential Numbering Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_sequential_numbering_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_sequential_numbering_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac0fb27238b7ed30a48ced614cc7dc064a7339c675ccd204dd0aef7d336c17f9
description: Apply unique, gapless sequence numbers to transaction records to ensure financial compliance and a clear audit trail. You can also mandate assigning an invoice number to every posted invoice.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Sequential Numbering Features

Apply unique, gapless sequence numbers to transaction records to ensure financial compliance and a clear audit trail. You can also mandate assigning an invoice number to every posted invoice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d227292e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227292e75 ">To enable Billing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227292e75 ">Billing Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Billing, and then select **Billing Settings**.
2. In the Configure Gapless Sequential Numbering for Billing section, click **Sequential Numbering Settings**.
3. Turn on Sequential Numbering.
4. Return to the Billing Settings page.
5. To make sure that every posted invoice is assigned an invoice number, turn on Mandate Sequence Policy for Posted Invoices.
6. To make sure that every posted credit memo is assigned a credit memo number, turn on Mandate Sequence Policy for Posted Credit Memos.

After you turn on sequential numbering features, you or your Billing Operations Users can [configure sequential numbering for invoices](https://help.salesforce.com/s/articleView?id=ind.billing_sequential_numbering_for_invoices_configure.htm&release=264.0.0&type=5 "Use a sequence policy to configure automated sequential numbering for your invoices and credit memos. Generate unique, gapless numbers to create fully traceable records for financial audits.").