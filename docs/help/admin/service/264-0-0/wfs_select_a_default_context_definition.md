---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8198baf2cd4768c484807a52388c7021310d51e37076ebc2452a94fcbd781eb
title: Select a New Default Context Definition for Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_select_a_default_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_select_a_default_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c4ef1ec6baff50fc813d14bbc9ba53f9dff7498a3cae6d78718b8858c6969ff
description: Workforce Scheduling provides an out-of-the-box context definition for its scheduling use cases. If you extend this context definition for your business context, use Salesforce Go to update the default context definition for Workforce Scheduling.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Select a New Default Context Definition for Workforce Scheduling

Workforce Scheduling provides an out-of-the-box context definition for its scheduling use cases. If you extend this context definition for your business context, use Salesforce Go to update the default context definition for Workforce Scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7389e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7389e66 ">To update the default context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7389e66 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, configure and activate your extended context definition. To activate the definition, it must have a default mapping.

1. In Salesforce Go, search for Object Mapping. On the **Object Mapping for Workforce Scheduling** card, click **Manage**.
2. Next to Map Object Data with Service Appointments, click **Manage**.
3. In the **Context Definition** field, replace the current value with the name of your extended context definition, select the matching result, and click **Save**.