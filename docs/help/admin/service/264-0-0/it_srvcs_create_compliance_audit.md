---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f21f80550f69ac160eb26cbcca661dc848797163dc51a561238f8d92a79bdba7
title: Create a Compliance Audit for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_create_compliance_audit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_compliance_audit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03c55a9dff0aa386cda28de210c51298de5ff3c460dcd5e6da42aca0f9333ab6
description: Create a Compliance Audit record to define the scope, type, and timeline for an audit engagement. The audit captures who requested the audit, what framework or regulation it covers (such as ISO 27001 or internal governance), and the observation and execution windows. It serves as the parent for all evidence requests and tracks the overall audit lifecycle.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create a Compliance Audit for IT Compliance

Create a Compliance Audit record to define the scope, type, and timeline for an audit engagement. The audit captures who requested the audit, what framework or regulation it covers (such as ISO 27001 or internal governance), and the observation and execution windows. It serves as the parent for all evidence requests and tracks the overall audit lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92143e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92143e74 ">To create compliance audits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92143e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

All evidence requests created under the audit roll up to the audit's Evidence tab, giving you a complete view of the evidence collected for the engagement.

You can clone one of the predefined audits available as samples with Evidence Management, or create a new audit when no sample fits your needs.

1. From the App Launcher, open the **Evidence Hub** app.
2. Go to the **Compliance Audits** tab.
3. Create the audit.
    
    - To start from scratch, click **New**.
    - To start from a sample, open a **\[SAMPLE\]** audit that fits your engagement, click **Clone**, and edit the cloned record.
4. Fill in the compliance audit details:
    
    - Audit Name. A descriptive name that identifies the audit engagement and period, like **GMRI-2026 Resilience & Storage Compliance Audit - Q3**.
    - Description. A summary of the audit scope and objectives, such as the regulatory clauses being reviewed and the systems in scope.
    - Type. The nature of the audit engagement. Select the type that matches your audit:
        - **Internal Audit**. Audits conducted by your organization's internal audit team to assess compliance with internal policies and controls.
        - **External Audit**. Audits performed by third-party auditors to verify compliance with external standards or regulations.
        - **Compliance Certification**. Audits aimed at achieving or renewing certifications such as ISO 27001 or PCI-DSS.
        - **Regulatory Assessment**. Audits mandated by regulatory bodies to ensure adherence to industry-specific regulations.
        - **Vendor Assessment**. Audits of third-party vendors to evaluate their compliance and security posture.
        - **Observation Dry-Run**. Practice audits conducted to prepare for an official audit without formal reporting requirements.
    - Requested By. The person or team who initiated the audit. This is typically the audit program manager, compliance officer, or the business unit sponsoring the audit.
    - Audit Observation Start Date. The date when the audit observation period begins. This is the start of the time window during which the auditor observes or collects evidence about the organization's compliance posture.
    - Audit Observation End Date. The date when the audit observation period ends.
    - Audit Execution Start Date. The date when the audit work itself begins. This is when the audit team starts actively reviewing evidence, conducting interviews, and performing tests.
    - Audit Execution End Date. The date by which all audit work must be complete, including evidence review, findings documentation, and report preparation.
    - Parent. Optional. If this audit is part of a multi-year audit program or a parent audit engagement, link it to the parent audit record. This creates a hierarchy that helps you track related audits over time.
5. Save the record.
    
    The audit is created in **Draft** status with an auto-generated audit number (for example, **AUD-00027**). The audit appears on the **Compliance Audits** tab in the Evidence Hub.

![Example: creating a quarterly resilience and storage audit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example: creating a quarterly resilience and storage audit

Cumulus Bank's Risk Managers team is preparing for the Q3 2026 internal audit of resilience and storage compliance for their Green Municipal Resilience Initiative (GMRI). The audit program manager creates a new Compliance Audit:

- Audit Name: GMRI-2026 Resilience & Storage Compliance Audit - Q3
- Description: Verification of mandatory 20% battery storage capacity for all new solar/wind installations greater than 50MW. Reviewing technical telemetry logs for frequency response compliance (Clause 4) and cybersecurity protocol adherence (Clause A).
- Type: Internal Audit
- Requested By: Risk Managers
- Audit Observation Start Date: 7/1/2026
- Audit Observation End Date: 9/30/2026
- Audit Execution Start Date: 10/5/2026
- Audit Execution End Date: 10/15/2026

After saving, the audit is created with audit number AUD-00027. The audit program manager then creates evidence requests under this audit to collect the required proof for each compliance clause.

Now create evidence requests under this audit. As evidence requests are fulfilled and verified, you can track the overall audit progress from the Compliance Audit record.