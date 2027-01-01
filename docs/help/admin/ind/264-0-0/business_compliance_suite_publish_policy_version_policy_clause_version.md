---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33b4fd2d22fafd99dc682c78061745b22f048cd5410684094230cb8ba95df264
title: Publish a Compliance Policy Version and a Compliance Policy Clause Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_publish_policy_version_policy_clause_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_publish_policy_version_policy_clause_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce1a47deaf4c63c88ccd56753013ce8029d15534e84dda9b4e312dd82f38d2c
description: Clearly communicate updated compliance standards to all employees and stakeholders by publishing compliance policy versions and their associated clause versions. Reduce the risk of penalties and allow your company to quickly adapt its operations to meet new regulatory requirements.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Publish a Compliance Policy Version and a Compliance Policy Clause Version

Clearly communicate updated compliance standards to all employees and stakeholders by publishing compliance policy versions and their associated clause versions. Reduce the risk of penalties and allow your company to quickly adapt its operations to meet new regulatory requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d3545e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3545e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3545e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_compliance_suite-264-0-0-production-enus/bad6cbd7-ce7a-4c6b-b683-769c72c9cf72/images/icon_note.png)

Note

If there’s already a published compliance policy clause version mapped to the compliance policy version in the draft state, you can’t publish the compliance policy version record as it can only have one published compliance policy clause version associated with each compliance policy clause at a time. Multiple published clause versions for the same clause within a single compliance policy version can't exist. To publish the draft, set the published clause version to Draft. Alternatively, if no active clause versions exist, update the clause version to Active, save, and then set it to Retired. Try publishing again.

Updating a compliance policy version's status from Published to Draft does not affect the status of its associated compliance policy clause versions.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Compliance Policy Versions**.
3. Open the required compliance policy version record page and navigate to the Details tab.
4. Update the status to **Published**.
    
    When you publish a regulation version record, the mapped compliance policy clause version records automatically get published. Learn about the scenarios and rules governing the [Transition Criteria for Compliance Policy Record Status](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_policy_version_transition.htm&release=264.0.0&type=5 "Learn about the scenarios and rules governing the status transition of Compliance Policy Version and Compliance Policy Clause Version records.").
5. Save your changes.

Next, the Compliance Officer associates compliance policy clause versions with business operations processes.