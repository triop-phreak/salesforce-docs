---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bab9d3979fb6de5befc98265e83b5f36b81da5487978d5b93d8b6b08b5e94eeb
title: Activate a Published Regulation Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_activate_regulation_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_activate_regulation_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35be314780a814d43c70e626f75b4def30b8d8115d8aca0c47e589bca4481e3d
description: To ensure compliance, a compliance officer can activate the regulation version on its effective date. When you activate the regulation version, the regulation clause versions mapped to the regulation version are also activated. This workflow guarantees that all relevant regulations and clauses are enforced from the specified date.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Activate a Published Regulation Version

To ensure compliance, a compliance officer can activate the regulation version on its effective date. When you activate the regulation version, the regulation clause versions mapped to the regulation version are also activated. This workflow guarantees that all relevant regulations and clauses are enforced from the specified date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d9122e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_compliance_suite-264-0-0-production-enus/bad6cbd7-ce7a-4c6b-b683-769c72c9cf72/images/icon_note.png)

Note You can't activate a regulation version if an regulation clause version is mapped to it. To activate the regulation version, retire the active regulation clause version and then activate the published regulation version. Similarly, a compliance policy clause can only have one active compliance policy clause version associated at a time. Similarly, a regulation clause can only have one active regulation clause version associated at a time.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Regulation Versions**.
3. Open the required regulation version record page.
4. Edit the status field and then select **Activate**.
    
    The option to activate a regulation version appears after you publish it. Similarly, you can activate a regulation clause version after publishing it.
5. Save your changes.