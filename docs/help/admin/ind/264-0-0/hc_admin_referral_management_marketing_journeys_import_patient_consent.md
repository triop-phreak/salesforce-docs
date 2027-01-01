---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e51bed47e3180832575adc25fbb80884d4df3e26997e5b3b01d9d10ddbf86b8c
title: Import Patient Communication Consent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_marketing_journeys_import_patient_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_import_patient_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c78602d95f99089e46bb01308bb4d051da3188689d60ac6ff7cd5b090525bf4f
description: To turn on email and SMS sends to your patient list, import each patient's consent state as a CSV.
products:
  - Health
release: "264"
---
# Import Patient Communication Consent

To turn on email and SMS sends to your patient list, import each patient's consent state as a CSV.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
              with the Agentforce for Health and Marketing Cloud add-on licenses.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table>

1. [Import Consent Data to Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_create.htm&type=5&language=en_US).
2. Populate each patient's consent state for Email and for SMS. If a patient's consent date is unknown, use your org's default value.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip
    
    Before you schedule any live sends, confirm that you selected the email and SMS channels for each patient.

#### See Also

- [_Salesforce Help_: Formatting Marketing Consent Import Files](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_format.htm&language=en_US)