---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: debd037fb70603e470d44860a7881a4ed606708487343faf47a94cdfc708a447
title: Map Issues to IT Compliance Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_map_issue_to_compliance_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_map_issue_to_compliance_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ece6deed3d9e77a8adf1887f18329ae44b958bd09c241dba73dc0c6277bcc22
description: Link a compliance issue to the compliance records it relates to, such as a Risk, Regulation Version, Control Version, Policy Version, or Audit, so the issue is traceable to its source for reporting and audit follow-up.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Map Issues to IT Compliance Records

Link a compliance issue to the compliance records it relates to, such as a Risk, Regulation Version, Control Version, Policy Version, or Audit, so the issue is traceable to its source for reporting and audit follow-up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30761e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30761e74 ">To map a Compliance Issue to a compliance record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30761e74 ">
              <p>Compliance Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">IT Compliance Fulfiller permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Compliance Issues**.
2. Open a Compliance Issue record.
3. To link the Compliance Issue to other Compliance records, click the **Related** tab.
4. On the **Compliance Issue Risk Associations** related list, click **New**.
5. In the **Risk** field, search for and select the Risk record you want to associate with the issue.
6. Save your changes.
7. To map the issue to another compliance object, follow the same steps using the corresponding related list.
    
    - **Compliance Issue Regulation Versions** links the issue to a **Regulation Version**. To map to a specific clause as well, also select a **Regulation Clause Version** for more granular traceability.
    - **Compliance Issue Control Versions** links the issue to a **Control Version**.
    - **Compliance Issue Policy Versions** links the issue to a **Policy Version**. To map to a specific clause as well, also select a **Policy Clause Version** for more granular traceability.
    - **Compliance Issue Audits** links the issue to an **Audit**.