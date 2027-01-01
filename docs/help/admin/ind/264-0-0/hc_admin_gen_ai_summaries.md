---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9b0895ffdcc290cc628a8562c8ff9bfc3a126cb740d0a4e5d3228556d2e0804
title: Health Cloud Generative AI Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95647c91a626c2ee65cc2760401d0af3f7fec98698c85484cfdaccaf486b572f
description: By using generative AI summaries, healthcare users get a unified, AI-generated summary of a member, patient, individual provider or facility. This gives users quick and relevant context at the start of every interaction. Instead of navigating multiple tabs and systems, healthcare users see one unified summary that surfaces the most relevant information for the interaction, pulled in parallel from Health Cloud and Data 360.
products:
  - Health
release: "264"
---
# Health Cloud Generative AI Summaries

By using generative AI summaries, healthcare users get a unified, AI-generated summary of a member, patient, individual provider or facility. This gives users quick and relevant context at the start of every interaction. Instead of navigating multiple tabs and systems, healthcare users see one unified summary that surfaces the most relevant information for the interaction, pulled in parallel from Health Cloud and Data 360.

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

Health Cloud generates a summary by using a large language model (LLM) when a healthcare user opens a member, patient, or provider record. The LLM pulls data from configured sources, synthesizes it into a structured summary, and shows it on the Persona-Based Summary Lightning web component.

These summaries help healthcare users:

- Engage in context: Healthcare users view recent activity, open cases, and active care at a glance, which helps them engage with relevant context rather than asking members, patients, or providers to re-explain their situation.
- Reduce lookup time: Healthcare users no longer click through multiple tabs or query separate systems to understand why a member, patient, or provider is engaging.

## Persona-Based Summaries

The system offers three summary personas and tunes each summary to the data most relevant to the healthcare user's role.

The Member Summary supports contact center reps and other healthcare users who often work with members. It focuses on the member plan, claims, prior authorization status, benefits and coverage, and appeals. Members commonly reach out for these reasons:

- Claim status or denial
- Prior authorization status
- Benefits and coverage questions
- Appeals and grievances
- ID card, plan, or eligibility issues

The Patient Summary supports care managers, clinical users, and other healthcare users who often work with patients. It focuses on clinical details, including medications, referrals, appointments, and post-visit follow-up. Patients commonly reach out for these reasons:

- Appointments
- Prescription and refill help
- Referrals and prior authorization
- Post-visit follow-up
- Documents

The Provider Summary supports contact center reps, provider relations users, and other healthcare users who often work with providers. It covers individual providers and facilities. It surfaces open cases, pending license requests, and network participation, as well as claims and prior authorization details.

Each summary includes:

- 4–5 structured sections
- Timestamp showing when the summary was last refreshed
- Option to manually refresh
- Date and channel of the member's or patient's last contact
- Collapse and expand controls for each section
- Links to source records for full context

Each summary is organized into a few sections. The specific sections depend on the persona.

Member and Patient Summary sections:

- Quick Summary: Snapshot of the member's or patient's recent activity, including the last interaction, enrollment status, and most recent healthcare encounter.
- Key Insights: The most important clinical, coverage, and service-related events that may require attention, such as denials, urgent conditions, allergies, or care gaps.
- Open Requests and Issues: For members, recent open or pending requests, cases, claims, and care requests (authorizations, appeals, and grievances). For patients, authorizations, appointments, and other unresolved service issues.
- Active Conditions and Medications: Current health conditions, active medications, and recent lab results that show the person's ongoing clinical status.
- Care Journey: Recent care history, including encounters, diagnoses, procedures, and any open care gaps or barriers affecting care progression.
- Recommendations: AI insights that connect with pre-configured Quick Actions in the org, so users can act on the most important matters within their workflow. This section requires opt-in during setup. Users accept or reject each recommendation before acting on the AI insight.

Provider and Facility Summary sections:

- Quick Summary: Snapshot of the provider's or facility's profile and overall credentialing status, including key licenses, certifications, accreditations, and adverse actions.
- Key Insights: The most important credentialing and compliance issues requiring attention, such as expired or expiring credentials, active malpractice or adverse-action records, network contracts, or services practiced without the required certification.
- Recent Requests (Last 30 Days): Recent claims, prior authorizations, appeals, and grievances, including request volumes, denials, top denial reasons, and appeal or grievance outcomes.
- Network Participation and Facilities: The provider's network participation, associated facilities, contracts, specialties, and services practiced. For individual providers, this section also shows the facilities where they practice. For facility providers, it shows associated payer networks and services.
- Recommendations: AI insights that connect with pre-configured Quick Actions in the org, so users can act on the most important matters within their workflow. This section requires opt-in during setup. Users accept or reject each recommendation before acting on the AI insight.

By default, the most recent cached summary shows. A 24-hour automatic refresh is configurable if needed.

Summaries pull data in parallel from multiple sources to minimize latency. The sources available depend on your configuration.

## Summary Reference by Persona

The Persona-Based Summary Lightning web component renders a summary by calling a flow. The flow passes persona context and grounding data to the LLM via a context definition and one or more data graphs. Each persona has its own flow, prompt template, context definition, and data graph.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The Persona-Based Summary Lightning web component works only on Account pages, because all summary context definitions use Account as the root node.

    
| Summary | Flow | Prompt Template | Context Definition | Data Graph |
| --- | --- | --- | --- | --- |
| Member | Generate Member Summary | Generative AI Member Summary | Member Summary | Member & Patient Summary |
| Patient | Generate Patient Summary | Generative AI Patient Summary | Patient Summary | Member & Patient Summary |
| Provider (individual) | Generate Provider Summary | Generative AI Provider Summary | Provider Summary | Provider & Facility Summary |
| Facility | Generate Provider Summary | Generative AI Facility Provider Summary | Facility Summary | Provider & Facility Summary |

- **[Get Started with Generative AI Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_get_started.htm&release=264.0.0&type=5)**  
    Customize Generative AI Summaries to give users quick access to the exact information they need. Learn the core prompt structure, date-handling logic, and recommended AI models. Discover how the system evaluates providers' credentialing status, handles duplicate records, and constructs URLs. Use prompt nuances and setup configurations to deliver precise, tailored summaries for members, patients, and providers.
- **[Set Up Generative AI Summaries for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_setup.htm&release=264.0.0&type=5)**  
    To help healthcare users engage each member, patient, or provider with context, turn on the required settings and set up generative AI summaries for Health Cloud.