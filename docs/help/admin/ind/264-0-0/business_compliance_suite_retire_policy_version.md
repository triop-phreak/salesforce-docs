---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e593dd42a98a9ab437cc162ef536740f9d8b6955ce5781db9df59d092f2c2364
title: Retire a Compliance Policy Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_retire_policy_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_retire_policy_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2465096630486ac99e70edef12fb3c85d7062a512d4583f0ecfaf47c36a81444
description: Retire a compliance policy version when it's no longer in effect or a new version is published. Compliance officers can retire outdated policy versions and policy clause versions from their respective record pages. When a compliance policy version and clause version are activated, the option to retire appears on their respective record pages.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Retire a Compliance Policy Version

Retire a compliance policy version when it's no longer in effect or a new version is published. Compliance officers can retire outdated policy versions and policy clause versions from their respective record pages. When a compliance policy version and clause version are activated, the option to retire appears on their respective record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d10239e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10239e67 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10239e67 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Compliance Policy Versions**.
3. Open the required compliance policy version record page.
4. Edit the status field and then **Retired**.
    
    The option to retire a compliance policy version record starts to appear after you activate it. Similarly, you can retire a compliance policy clause version record after activating it.
5. Save your changes.

When you retire a compliance policy version, the associated compliance policy clause version records don’t automatically retire. Visit the respective compliance policy clause version record pages and then manually retire them.