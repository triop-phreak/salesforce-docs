---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17ba7bd1881e64db5f0c28966c538968cf34372ecbaa8b7822e9b185d2890101
title: Activate a Published Compliance Policy Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_activate_policy_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_activate_policy_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54985dc3b56ed691163cbfe4a92c93af4ff064d93fc56bb819cac29e4ca28e98
description: Compliance officers can activate a published compliance policy version on its effective date and ensure adherence to updated regulations. Activating the policy version also activates the associated policy clause versions, ensuring that all relevant policy updates and clauses are enforced from the specified date.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Activate a Published Compliance Policy Version

Compliance officers can activate a published compliance policy version on its effective date and ensure adherence to updated regulations. Activating the policy version also activates the associated policy clause versions, ensuring that all relevant policy updates and clauses are enforced from the specified date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d1995e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1995e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1995e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_compliance_suite-264-0-0-production-enus/bad6cbd7-ce7a-4c6b-b683-769c72c9cf72/images/icon_note.png)

Note You can't activate a compliance policy version if an active compliance policy clause version is mapped to it. To activate the policy version, retire the active clause version and then activate the published policy version. Similarly, a compliance policy clause can only have one active compliance policy clause version associated at a time.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Compliance Policy Versions**.
3. Open the required compliance policy version record page.
4. Edit the status field and then select **Activate**.
    
    The option to activate a compliance policy version appears after you publish it. Similarly, you can activate a compliance policy clause version it's published.
5. Save your changes.