---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17b8f2dac630f5c0f9390a594dfddcf8efc81fc3bc3250799ef91198c22402e4
title: Map IT Compliance Policy Clause Versions to Policy Versions and Regulation Clause Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_map_policy_reg_clauses.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_map_policy_reg_clauses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 063ed3dfff816749e378ce8cc29f587bb5d13f13dad982f083543153dc88ef3d
description: Map policy clauses to parent policy versions and external regulatory requirements. Linking a clause to a policy version ensures the document is complete and ready for distribution. Linking an internal clause to an external regulation clause provides verifiable proof for auditors and also helps you quickly identify which internal policies need updates when an external law changes.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Map IT Compliance Policy Clause Versions to Policy Versions and Regulation Clause Versions

Map policy clauses to parent policy versions and external regulatory requirements. Linking a clause to a policy version ensures the document is complete and ready for distribution. Linking an internal clause to an external regulation clause provides verifiable proof for auditors and also helps you quickly identify which internal policies need updates when an external law changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d99671e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99671e74 ">To configure Compliance records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99671e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Compliance Policy Clause Versions**.
2. Open a Compliance Policy Clause Version record.
3. To link the clause to an internal policy, go to the **Related** tab.
4. In the Compliance Policy Compliance Clause Versions related list, click **New** and select the parent policy version.
5. To link the clause to an external mandate, go to the **Related** tab.
6. In the Regulation Clause Version Compliance Policy Clause Versions related list, click **New** and select the specific regulation clause.
    
    For more details on mapping logic and versioning, see [Map Compliance Policy Clause Version to Its Policy Version and Regulation Clause Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_map_policy_clause_version.htm&type=5&language=en_US).