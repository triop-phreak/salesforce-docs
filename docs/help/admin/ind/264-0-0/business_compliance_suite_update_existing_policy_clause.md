---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 377c5185f335948ea0b172834d234ec5fb82a2f1b0f21b10508c2b366ab022d5
title: Update a Compliance Policy Clause in Existing Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_update_existing_policy_clause.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_update_existing_policy_clause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d652fd6299ab2606da7aeb9db7d1fdab774d1d6df4b308b90d1c78e2a511bee9
description: Clone and modify existing compliance policy version and compliance policy clause versions to update clauses. All associated mappings among the policy clause versions, regulation clause versions, controls, and business operations processes are preserved.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Update a Compliance Policy Clause in Existing Policy

Clone and modify existing compliance policy version and compliance policy clause versions to update clauses. All associated mappings among the policy clause versions, regulation clause versions, controls, and business operations processes are preserved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d13426e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13426e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13426e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Clone the latest compliance policy version record that you want to update.
    1. From the App Launcher, find and select **Compliance Policy Versions**.
    2. Open the required compliance policy version record page and navigate to the quick actions menu.
    3. Click **Clone**.
    4. For the cloned compliance policy version, specify details such as changes summary and effective time period.
    5. Save your changes.
        
        When you clone a compliance policy version record, all the associated mappings with compliance policy clause versions are maintained in the cloned compliance policy version record.
2. Clone and map the compliance policy clause version records for policy clauses that you want to update.
    1. From the compliance policy version record page that you cloned, go to Compliance Policy Compliance Clause Versions on the Related tab.
    2. Click and open the required compliance policy clause version record page.
    3. Navigate to the quick actions menu and click **Clone**.
    4. For the cloned compliance policy clause version, specify details such as changes summary and effective time period for the cloned compliance policy clause version.
    5. On the Related tab of the cloned policy clause version record page, navigate to Compliance Policy Compliance Policy Clause Versions and click **New**.
    6. Select the compliance policy version that you cloned recently to map the compliance policy clause version with.
    7. Save your changes.
        
        When you clone a compliance policy clause version record, all the associated mappings of regulation clause versions, business operations processes, and controls are preserved in the cloned compliance policy clause version record.
3. Publish the compliance policy version that you cloned earlier. When you publish the cloned compliance policy version, all associated policy clause version records are also published. Learn about the scenarios and rules governing the [Transition Criteria for Compliance Policy Record Status](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_policy_version_transition.htm&release=264.0.0&type=5 "Learn about the scenarios and rules governing the status transition of Compliance Policy Version and Compliance Policy Clause Version records.").
    1. From the App Launcher, find and select **Compliance Policy Versions**.
    2. Open the required compliance policy version record page and navigate to the Details tab.
    3. Update the status to **Published**.
    4. Save your changes.
4. As the effective date for the cloned compliance policy version approaches, the compliance officer can activate it and retire the previous compliance policy version record.
    1. From the App Launcher, find and select **Compliance Policy Versions**.
    2. Open the record page of the active compliance policy version that you want to retire.
    3. Go to the quick actions menu and click **Retired**.
        
        Retiring a compliance policy version doesn't automatically retire the associated compliance policy clause versions. You can use the compliance policy clause versions in upcoming policy updates if there aren't any changes.
    4. Save your changes.
    5. Open the record page of the cloned compliance policy version that you’ve just published.
    6. Go to the quick actions menu and click **Activate**.
    7. Save your changes.