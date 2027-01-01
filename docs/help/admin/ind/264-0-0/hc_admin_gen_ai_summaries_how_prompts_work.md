---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05d10f2a59307e11a30478168c0c1ef7214b7e84d92042af169f6d6558ff6670
title: How the Generative AI Summary Prompts Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_how_prompts_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_how_prompts_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea275ac9367cd78cf9a21e76a70b9b46a612ebe54a0cd54c84f602554f23c3e3
description: Each of the four separate prompt templates uses a deterministic, structured instruction set to direct the LLM.
products:
  - Health
release: "264"
---
# How the Generative AI Summary Prompts Work

Each of the four separate prompt templates uses a deterministic, structured instruction set to direct the LLM.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

The fundamental prompt logic guides the AI through these essential steps:

1. **Persona Assignment:** Establishes the designated persona and target audience.
2. **Data Interpretation:** Directs the AI on how to parse the incoming structured JSON.
3. **Date Resolution:** Specifies the exact date to use as the baseline for calculations.
4. **Ownership Verification:** Identifies and filters records that belong strictly to the subject.
5. **URL and Duplicate Management:** Instructs the AI on link creation and duplicate record suppression.
6. **Section Categorization:** Classifies and groups records into their designated UI blocks.
7. **Credentialing Status Calculation:** Computes compliance status for Provider and Facility templates.
8. **Object Routing or Object Allow List for Each Section:** Contains list of objects used for each summary section.
9. **Output Structuring:** Defines the final schema and JSON structure.
10. **Missing Data Handling:** Sets fallback rules for incomplete or unavailable data points.
11. **Validation:** Instructs the AI to perform a self-validation check on its final payload before returning it.

## Input and Output Schemas

Each template processes exactly **one PDF input** containing a structured JSON document and returns a standardized, multi-field JSON output.

## Input Fields

- `payload`: The current data regarding the member, patient, provider, or facility.
- `diff_summary`: System-generated record of what changed since the last summary. No setup required.

## Output Fields (Top-Level)

Regardless of the persona, the AI always generates and returns a JSON object with the exact same four top-level fields:

- `summary`: A concise, high-level narrative summary of the person, provider, or facility.
- `keyInsights`: A prioritized list of up to 5 critical bullet points explaining why a user views the record.
- `sections`: Detailed, categorized lists of records grouped into relevant UI sections. For example, Provider and Facility summaries include sections such as Recent Requests and Network Participation & Facilities. Member and Patient summaries include sections such as Open Requests & Issues, Active Conditions & Medications, and Care Journey.
- `recommendations`: A list of up to 5 actionable next steps. The AI generates these steps based on the quick actions configured in your org. To get recommendations, turn on this optional output during setup. If your org has no configured quick actions, the summary doesn't include recommendations.

## Object Allow List

Each summary section draws data only from an approved list of objects. The allow list routes objects to the summary sections that use them.

  
| Template | Summary Section | Objects Used |
| --- | --- | --- |
| Member | Quick Summary | Account or Person Account, Engagement Interaction, Member Plan, Coverage Benefit, and the most recent Clinical Encounter and Clinical Encounter Reason |
| Member | Key Insights | Allergy Intolerance (always). Only when urgent: Claim, Care Request (Prior Auth, Appeals, Grievances), Health Condition (Severe), Diagnostic Summary (abnormal or worsening), Care Barrier (High priority), and Care Gap (overdue) |
| Member | Open Requests & Issues | Case, Claim, and Care Request |
| Member | Active Conditions & Medications | Medication Statement, Health Condition, and Diagnostic Summary |
| Member | Care Journey | Clinical Encounter, Clinical Encounter Reason, Care Gap, and Care Barrier |
| Patient | Quick Summary | Account or Person Account, Engagement Interaction, Member Plan, Coverage Benefit, and the most recent Clinical Encounter, Clinical Encounter Diagnosis, Clinical Encounter Reason, and Patient Medical Procedure. Also Medication Statement if newly prescribed at that visit |
| Patient | Key Insights | Allergy Intolerance and Patient Immunization (always). Only when urgent: Clinical Service Request, Care Request (Prior Auth), Health Condition (Severe), Diagnostic Summary, Care Barrier (High priority), and Care Gap (overdue) |
| Patient | Open Requests & Issues | Case, Service Appointment, Medication Statement (pending refill), Clinical Service Request, and Care Request |
| Patient | Active Conditions & Medications | Medication Statement, Health Condition, and Diagnostic Summary |
| Patient | Care Journey | Clinical Encounter, Clinical Encounter Diagnosis, Clinical Encounter Reason, Patient Medical Procedure, Patient Health Reaction, Care Gap, and Care Barrier |
| Provider | Quick Summary | Account (Person Account), Healthcare Provider, and Healthcare Provider NPI. Business License, Board Certification, and Care Provider Adverse Action feed the credentialing status shown here |
| Provider | Key Insights | Business License, Board Certification, Care Provider Adverse Action, Provider Network Contract, and Case (renewal requests) |
| Provider | Recent Requests | Claim and Care Request |
| Provider | Network Participation & Facilities | Healthcare Payer Network, Healthcare Facility Network, Healthcare Practitioner Facility, Healthcare Provider Specialty, and Provider Network Contract |
| Facility | Quick Summary | Account (Business Account), Healthcare Provider, and Healthcare Provider NPI. Business License, Accreditation, and Care Provider Adverse Action feed the credentialing status shown here |
| Facility | Key Insights | Business License, Board Certification, Accreditation, Care Provider Adverse Action, Provider Network Contract, Case, and Healthcare Provider Specialty (uncertified services) |
| Facility | Recent Requests | Claim and Care Request |
| Facility | Network Participation & Facilities | Healthcare Payer Network, Healthcare Facility Network, Healthcare Practitioner Facility, Healthcare Provider Specialty, and Provider Network Contract |