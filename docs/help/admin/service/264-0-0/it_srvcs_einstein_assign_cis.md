---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98d6b6ad5b38cbf5440e7194562a0282350524fd6914472ffbf3b716f80c531b
title: Identify Affected Configuration Items for IT Service Records with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_einstein_assign_cis.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_einstein_assign_cis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d1ecf658460ca3dbc96112fb65e568a24fe0b55c800069f80187f9fefb96ddb
description: Einstein uses Data Cloud to identify configuration items (CIs) for incident, problem, and change request records. Use the Find Affected CIs action to analyze record descriptions, and get the ranked suggestions for affected CIs. These insights help find root cause of an issue, which reduces manual effort and accelerates resolution.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Identify Affected Configuration Items for IT Service Records with Einstein

Einstein uses Data Cloud to identify configuration items (CIs) for incident, problem, and change request records. Use the Find Affected CIs action to analyze record descriptions, and get the ranked suggestions for affected CIs. These insights help find root cause of an issue, which reduces manual effort and accelerates resolution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101543e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101543e68 ">To assign configuration items using Einstein:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101543e68 ">Prompt Template User permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Incidents** or **Problems** or **Change Requests**.
2. Open a record.
3. On the Related tab, click **Find Affected CIs (Einstein)** on the Affected CIs related list.
    
    Einstein generates a list of suggested CIs based on real-time text analysis and historical linkage patterns.
4. Review the suggestions and confidence scores.
5. Select the relevant CIs and click **Save**.
    
    The CI is successfully populated in the Affected CIs list, ensuring accurate impact analysis.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Sarah is a senior system administrator at Cumulus Bank. John, an IT analyst, is investigating a service disruption reported by several regional offices.

- Incident Number: INC-0542
- Subject: High latency and intermittent connectivity for North America VPN
- Description: Users are reporting request timed out errors when accessing the internal data center. Initial tests show packet loss starting at the edge gateway.

John opens the incident record in Lightning Experience. To identify the hardware causing the disruption, he goes to the Related tab and, selects **Find Affected CIs (Einstein)**.

Einstein uses Data Cloud to analyze the incident description and cross-reference it with discovered assets and historical linkage patterns. Within seconds, Einstein provides a ranked list of suggested configuration items (CIs) with confidence scores:

- Gateway-Router-NA-01: 95% confidence (Matches edge gateway in the description and recent discovery logs showing high CPU usage).
- VPN-Concentrator-West: 82% confidence (Historically linked to latency issues involving the North America VPN).

John reviews the suggestions, selects Gateway-Router-NA-01, and saves the changes. The CI is added to the Affected CIs list. By pinpointing the specific router, John avoids a manual search through the CMDB. This allows him to initiate a replacement request and accelerate the resolution of the outage.