---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5ba4936621886203441a8c2bfe0f0316084fb070076a58fabf07115b4bcecc2
title: Other Managed Package Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_managed_package_functional_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_functional_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b50b5fab9de614641ae6c1c3f3a3788af88dfb26d4cdb5d693fbb922eca475b1
description: Health Cloud offers a set of managed package triggers that go beyond performing access checks and perform certain functionality.
products:
  - Health
release: "264"
---
# Other Managed Package Triggers

Health Cloud offers a set of managed package triggers that go beyond performing access checks and perform certain functionality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

These triggers are specific to ‌managed package objects and aren’t required or available on the core Salesforce platform. However, the functionality of a few of these triggers is carried over and is built-in on the core Salesforce platform as part of the equivalent platform features.

  
| Package Trigger | Purpose | Functionality Available On the Core Salesforce Platform? |
| --- | --- | --- |
| AccountAccountRelationTrigger.trigger | Creates an inverse relation for every account-account relation after an insert operation, before an update operation, and before a delete operation. | Yes, the functionality of this trigger is available on the platform as part of the Group Membership and Households feature. |
| AccountContactRelationTrigger.trigger | Validates and saves Account Contact Relation records before and after an insert or delete operation. | Yes, the functionality of this trigger is available on the platform as part of the Group Membership and Households feature. |
| AccountTrigger.trigger | Invokes the HCWaveRecalculate service that helps to calculate the patient's risk score when the patient's Account record is updated. | Yes, the functionality of this trigger is available on the platform as part of the patient program risk scoring logic. |
| CampaignMemberTrigger.trigger | Updates the Account field of the Campaign Member record with the account that's associated with the campaign member's contact. | No, this trigger is for the Campaign Member object in the package and the functionality isn’t required on the platform. |
| ContactContactRelationTrigger.trigger | Creates an inverse relation for every contact-contact relation after an insert operation, before an update operation, and before a delete operation. | Yes, the functionality of this trigger is available on the platform as part of the Group Membership and Households feature. |
| ContactTrigger.trigger | Invokes the HCWaveRecalculate service that helps to calculate the patient's risk score when the patient's Contact record is updated. | Yes, the functionality of this trigger is available on the platform as part of the patient program risk scoring logic. |
| FilterColumnTrigger.trigger | Evaluates whether the data on the Filter Column record is valid before an insert or update operation. | No, this trigger is for the Filter Column object in the package and the functionality isn’t required on the platform. |
| FilterConditionTrigger.trigger | Evaluates whether the data on the Filter Condition record is valid before an insert or update operation. | No, this trigger is for the Filter Condition object on the package and the functionality isn’t required on the platform. |
| FilterCriterionTrigger.trigger | Evaluates whether the data on the Filter Criterion record is valid before an insert or update operation. | No, this trigger is for the Filter Criterion object in the package and the functionality isn’t required on the platform. |
| HcCandidatePatientTrigger.trigger | Prevents the creation or update of a Candidate Patient record if the Health Cloud EOL Override org permission isn't enabled in the org. | No, this trigger is for the Candidate Patient object in the package and the functionality isn’t required on the platform. |
| LeadTrigger.trigger | Sets the contact of a converted Lead record as the primary contact on the patient's account. | No, this trigger is for the Lead object in the package and the functionality isn’t required on the platform. |
| ReciprocalRoleTrigger.trigger | Creates an inverse role for every relation before and after an insert or delete operation. | No, this trigger is for the Reciprocal Role object in the package and the functionality isn’t required on the platform. |