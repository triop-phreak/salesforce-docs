---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 397d85c2fae7e1e88096de2cc52af534ebe016e80235ada8c14a8a8183cb5400
title: Enable Features for Problem Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_prb_mgmt_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_prb_mgmt_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4c13349af20852e104127bfbc1e39a30d95018ea3362c667293e013f249018f
description: Turn on settings in your org that enable Problem Management and its associated features for IT Service.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Enable Features for Problem Management

Turn on settings in your org that enable Problem Management and its associated features for IT Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56487e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56487e72 ">To enable Problem Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56487e72 ">System Administrator Profile</td>

          </tr>
        </tbody>
      </table>

To use configuration items in problem records, enable Confirguration Management Database (CMDB).

1. From Salesforce Go page, go to the Features tab, search for and select **Problem Management**.
2. Click **Get Started** and then click **Turn On** and then confirm the changes.
3. Click **Review** next to **Turn on Field Validations**.
4. In the **Problem Management Settings** page, turn on **Default Field Validations for Problems**.
5. Turn on **Create Problems with Einstein** to use Einstein to create problems from incidents, automatically filling key fields using incident and related data.
6. Configure the Priority Matrix for Problem. See [Configure Automatic Priority Assignment for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_priority_matrix.htm&release=264.0.0&type=5 "Simplify decision-making and speed up record creation by automatically defining priority for incidents, problems, and change requests based on their urgency and impact. Handle critical issues faster and track service-level agreements (SLAs) more easily.").
7. Align the layout of the Problem Management page with your company's theme.
8. Add components to the problem record page to view and manage affected and impacted configuration items.
    1. Open a problem record.
    2. From the Setup menu, select **Edit Page**.
    3. In the Lightning App Builder, drag and drop **Related Affected Config Items** and **Related Impacted Configuration Items** components to the desired region on the page.
        
        These components are available only when Configuration Management Database (CMDB) is enabled.
    4. Click **Save**.
    5. Click **Activate** to make the page available in Lightning Experience.
9. Build agents to support problem resolution. See [Create an Agent from a Template](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_setup_type.htm&type=5).