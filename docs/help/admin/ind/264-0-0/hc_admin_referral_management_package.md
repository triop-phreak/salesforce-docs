---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff63b41db9bb18b48763ed029e2615dd43202faef363c2524ef7cc52a05de177
title: Referral Management with Leads and Opportunities (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69335a6b91a30612f0b5e5d493cf6df43d6f51a68449ef988026cef09b37e0ff
description: Prior to Winter ‘24, users can track and prioritize referrals by using Lead and Opportunity objects with custom fields included in Health Cloud packaged components.
products:
  - Health
release: "264"
---
# Referral Management with Leads and Opportunities (Managed Package Feature)

Prior to Winter ‘24, users can track and prioritize referrals by using Lead and Opportunity objects with custom fields included in Health Cloud packaged components.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Instead of using Lead and Opportunity objects to manage referrals, use the Clinical Service Request object and automation tools built for the FHIR R4-aligned Clinical Data Model. To benefit from new and enhanced referral management features in the future, you must use objects in the Clinical Data Model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To use Referral Management without the Health Cloud managed package, see [Referral Management in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_clinical_data_model.htm&release=264.0.0&type=5 "Referral Management in Health Cloud centralizes the referral lifecycle to reduce administrative burden and prevent patient leakage. By connecting providers, coordinators, and patients on one intelligent platform, it replaces fragmented, manual workflows with a single source of truth: the Clinical Service Request (CSR).").

- **[Configure Referral Management](https://help.salesforce.com/s/articleView?id=ind.admin_referral_management_checklist.htm&release=264.0.0&type=5)**  
    Set up the queues, objects, and access that your users must have to submit referrals.
- **[Create an Approval Process](https://help.salesforce.com/s/articleView?id=ind.admin_referral_management_config_approval_flow.htm&release=264.0.0&type=5)**  
    Use an approval process to automate the way referrals are approved.
- **[Schedule an Apex Job To Calculate Referral Scores](https://help.salesforce.com/s/articleView?id=ind.hc_schedule_apex_to_calculate_referral_scores.htm&release=264.0.0&type=5)**  
    Keep your referral scores for each practitioner up-to-date by scheduling an Apex job to calculate the number of converted referrals.
- **[Create a Trigger to Maintain Lead Visibility](https://help.salesforce.com/s/articleView?id=ind.admin_referral_management_sharing_trigger.htm&release=264.0.0&type=5)**  
    Add a trigger that grants sharing access to the person who created the lead even when they’re no longer the lead’s owner. Granting sharing access enables the lead’s creator to track the referral after it’s converted to an opportunity.

#### See Also

- [Referral Management in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_clinical_data_model.htm&release=264.0.0&type=5 "Referral Management in Health Cloud centralizes the referral lifecycle to reduce administrative burden and prevent patient leakage. By connecting providers, coordinators, and patients on one intelligent platform, it replaces fragmented, manual workflows with a single source of truth: the Clinical Service Request (CSR).")