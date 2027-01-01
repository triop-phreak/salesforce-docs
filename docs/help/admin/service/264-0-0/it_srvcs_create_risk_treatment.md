---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63314d515dfa2e74d2e2a07464716cc61e01eaea7dfc4d2b4663244752cd485f
title: Create a Risk Treatment Plan for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_create_risk_treatment.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_risk_treatment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b55fe27e9a430fcbaa5c7343a05733cee3e8413804973a1222f927d13569a78
description: Decide how your team will respond to a risk and put a plan in motion. Create a treatment plan to attach an Action Plan Template, kicking off the tasks your team needs to mitigate, accept, transfer, or avoid the risk.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create a Risk Treatment Plan for IT Compliance

Decide how your team will respond to a risk and put a plan in motion. Create a treatment plan to attach an Action Plan Template, kicking off the tasks your team needs to mitigate, accept, transfer, or avoid the risk.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48519e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48519e74 ">To create a risk treatment plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48519e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

A risk treatment plan records the strategy your organization is taking on a specific risk and attaches the Action Plan Template that drives the work. The template you choose determines whether the plan generates tasks focused on implementing controls (Mitigate), formalizing acceptance (Accept), shifting the burden to a vendor or insurer (Transfer), or eliminating the activity altogether (Avoid).

Create a treatment plan from a Risk record when you want a long-running strategy for the risk overall, or from a Risk Evaluation when you want a remediation plan tied to a specific evaluation cycle. When Continuous Evaluation is turned on, the AI agent also attaches the published mitigate action plan template to evaluations it suggests as Mitigate, so your team can review and confirm the generated tasks instead of building the plan from scratch.

1. From App Launcher, go to the IT Compliance app and select **Risks**. Open the record you want to attach the plan to:
    - From a Risk record, go to the **Tasks** tab and click **New Plan**.
    - From a Risk Evaluation record, go to the **Treatment Plan** tab and click **Add Treatment Plan**.
2. Fill in the treatment plan details:
    
    - Action Plan Template. Select one of the out-of-the-box Compliance templates (Mitigate, Accept, Transfer, or Avoid), or a custom template your admin has published.
    - Plan Name. A short label that identifies the plan, including the strategy and what it covers.
    - Owner. The person or team accountable for executing the plan.
    - Start Date. The date when work on the plan begins.
3. Save your changes.
    
    The plan attaches to the record and the template's tasks are created automatically. Each task can be assigned, tracked, and closed from the plan record. As tasks are completed and controls get implemented, the residual risk score updates on the next evaluation to reflect the new posture.

![Example: mitigate plan for the North America Sales phishing risk](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example: mitigate plan for the North America Sales phishing risk

Suppose your compliance team has registered a Phishing Attack risk for the North America Sales business unit, mapped the mitigating controls, and run an evaluation. The residual risk score still indicates further action is needed, so they create a treatment plan to drive the remediation work:

- Action Plan Template: Mitigate.
- Plan Name: Mitigate Phishing — North America Sales (Q1 2026).
- Owner: Jordan Kim, CISO for North America.
- Start Date: Apr 1, 2026.

As tasks are completed, the residual risk score on the parent evaluation reflects the new posture.