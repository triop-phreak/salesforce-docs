---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 890da818e45c93577d73db4f6ff0bd799dc337cdf576e5fec9d0efc136199bba
title: Create Referrals with the Create Referral Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_referrals_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_referrals_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c36176ddee9dbb5a4d611eb56ea0ceab13f90cdbb0e08155ec678fecd9f63e34
description: The Create Referral flow gathers patient and provider information and creates related clinical service requests, clinical service request details, and document links for you. The flow also creates or updates the associated patient account record.
products:
  - Health
release: "264"
---
# Create Referrals with the Create Referral Flow

The Create Referral flow gathers patient and provider information and creates related clinical service requests, clinical service request details, and document links for you. The flow also creates or updates the associated patient account record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

To create referrals, the Create Referral flow gathers:

- An existing patient record or one you create as part of the flow
- Referring and referred to provider information
- Patient member plans, existing health conditions, a diagnostic summary, and medical information
- Conditions, care facility beds, and document links associated with the referral

1. On the Provider Search page or the Patient Account page, click **Create Referral**.
    
    If you use the Crisis Support Center Management app, you can also create a referral from the Bed Search component.
    
    When you create a referral from a page with patient or provider information, the flow prepopulates with that information.
2. Follow the onscreen steps in the flow.
3. Click **Finish**.