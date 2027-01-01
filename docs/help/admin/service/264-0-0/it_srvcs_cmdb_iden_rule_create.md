---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78cb2312db4467fdfec22f2c662fe36aa96fc6a80686e1f9cedc0d7dd7738014
title: Edit an Identification Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_iden_rule_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_iden_rule_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c6746ad28876854609d7ef4a3f9fb758e715fdd62041b4adfd7e60b29b85f2c
description: Use identification rules to define how configuration items (CIs) are uniquely identified during discovery or import. Accurate matching helps prevent duplicate records and improves CMDB data quality.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Edit an Identification Rule

Use identification rules to define how configuration items (CIs) are uniquely identified during discovery or import. Accurate matching helps prevent duplicate records and improves CMDB data quality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99327e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99327e72 ">To create or edit identification rules in configuration item types: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99327e72 ">IT Service Configuration Item Type Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **Administration**, and then select **CMDB**.
3. Click **CI Type Manager**.
4. Select the configuration item type.
5. On the configuration item type page, go to the Rules tab.
6. On the Identification section, click **Edit** in the identification rule, and then complete the details:
    1. Update the rule name, if needed.
    2. From the Available list, select the attributes to use as identifiers and move it the to the Selected list.
7. Save your changes.

The updated rule is used to match incoming records during asset discovery or import. CMDB uses the selected attributes to prevent duplicates and link records accurately.