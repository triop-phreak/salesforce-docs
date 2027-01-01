---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5ac49bdc9a153a0fbef8ffdb1f763d8b8816d5fa73e734f3ff7299d23d6e45b
title: Map Risks to Policy Clauses and Controls for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_map_risks.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_map_risks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5f45334a003c1fae568abfd7e21d6311e9a0ac65cfb913ef28f510214dae4db
description: Link risks to the policy clauses they could violate and the controls that mitigate them. Mapping policy clauses to risks helps teams track which corporate rules are threatened by each risk, while mapping controls to risks helps teams track how effective your safeguards are.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Map Risks to Policy Clauses and Controls for IT Compliance

Link risks to the policy clauses they could violate and the controls that mitigate them. Mapping policy clauses to risks helps teams track which corporate rules are threatened by each risk, while mapping controls to risks helps teams track how effective your safeguards are.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112166e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112166e74 ">To map risks to policy clauses and controls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112166e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

Mapping is how a risk gets connected to the rest of your compliance program. Map policy clauses to show which corporate rules a risk could violate, and map controls to identify the safeguards working against it. Once at least one control is mapped, the active scoring expression set calculates the residual risk score, the threat level that remains after your safeguards take effect.

## Map a Risk to Policy Clauses

Link a risk to the policy clauses it could violate so your team has clear governance context for the threat.

1. From a Risk record details page, go to the **Related** tab and click **Map Policy Clauses**.
2. Select the policy clauses that apply to the risk and save your changes.
    
    Only active policy clauses are available to map.

![Example: mapping the phishing risk to policy clauses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example: mapping the phishing risk to policy clauses

Suppose your compliance team has registered a Phishing Attack risk for the North America Sales business unit and wants to make clear which corporate rules a breach could violate. They map the risk to clauses from three relevant policies — Access Control, Email Security, and Security Awareness:

- Access Control Policy Clause 3.1, Authentication Standards. Mandates MFA on Sales Cloud tenant access.
- Email Security Policy Clause 5.2, Anti-Phishing Controls. Mandates inbound email filtering with anti-phishing analysis.
- Security Awareness Policy Clause 2.4, Phishing Training. Mandates quarterly phishing awareness training for all employees.

Together these clauses tell your team exactly why the risk matters: any phishing breach in the North America Sales tenant could violate three corporate security mandates.

## Map a Risk to Controls

Link a risk to the controls that mitigate it so the residual risk score reflects the safeguards in place.

1. From a Risk record details page, go to the **Controls** tab and click **Map Controls**.
2. Select the controls that mitigate the risk and save your changes.

![Example: mapping controls to the phishing risk](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example: mapping controls to the phishing risk

Suppose your compliance team has registered a Phishing Attack risk for the North America Sales business unit. The risk has a high inherent risk score, and evaluations suggest both high impact and high likelihood, so the team wants the residual risk score to reflect the safeguards already in place. They map the mitigating controls to the risk:

- Multi-Factor Authentication v2.0. Hardware-key MFA enforced on all Sales Cloud tenant logins.
- Email Security Gateway v3.1. Inbound email filtering with anti-phishing analysis and quarantine.
- Phishing Awareness Training Program. Quarterly phishing simulation campaigns for North America Sales staff.

With these controls in place, the active scoring expression set recalculates the residual risk score on the next evaluation, showing the threat level that remains after these safeguards take effect.