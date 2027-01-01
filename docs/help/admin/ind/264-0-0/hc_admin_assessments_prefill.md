---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1b23b540963063c9c1a2d6d67aa8ea5ca335e5992939cc6b4e275334d5395e2
title: Prefill Health Cloud Assessment Questions with Previously Submitted Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_prefill.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_prefill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f33d0d12203bdf8696c43f7fdddaf118f072cd44416fb30f1384735e1daf30a8
description: Save the effort of entering or requesting the same information multiple times. Improve patient interactions by verifying auto-populated data from previous assessment responses and focusing more energy on the patient’s current concerns.
products:
  - Health
release: "264"
---
# Prefill Health Cloud Assessment Questions with Previously Submitted Responses

Save the effort of entering or requesting the same information multiple times. Improve patient interactions by verifying auto-populated data from previous assessment responses and focusing more energy on the patient’s current concerns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Be selective when you set up questions to prefill. For example, prefill questions with answers that aren't likely to change (1), (2). Don't prefill questions about current symptoms. Questions that you don’t set up to prefill appear blank (3).

![Sample intake assessment with specific questions prefilled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_assessments_prefill_intake.png)

Enable and configure prefilled questions by using the Discovery Framework data model. To designate specific questions to prefill, use the prefill assessment question decision table and the prefill with decision table integration procedure.

Keep in mind that:

- On Experience Cloud sites, assessments show prefilled questions only for authenticated users, not for guest users.
- To use prefilled questions, community users must have Read access to the Account, Case, Contact, Saved for Later, Omni Process, and Response Context fields on the Assessment object. If you don’t want community users to have Read access to these fields, remove the corresponding filters from the GetAssessmentIdForContext Omnistudio Data Mapper.
- Questions are prefilled only on newly opened assessments. If an assessment is saved as a draft, its questions aren’t evaluated or prefilled when the user opens it again to complete it.
- To prefill a question, the prefill with decision table integration procedure (DiscoveryFramework\_PrefillWithDecisionTable) uses the responses from the most recently completed assessment. The integration procedure doesn’t use responses from assessments saved as drafts.

#### See Also

- [_Discovery Framework and Assessments_: Designate Questions to Prefill with Previously Submitted Responses](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prefill_questions.htm&type=5&language=en_US)