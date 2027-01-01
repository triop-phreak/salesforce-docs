---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc0c4796da0cdb6a0e02a9a06cec1bf9c11fb5938e0949074ba7a369ec996ca4
title: Create an Orchestration by Using the Approve Case Request Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_create_an_orchestration_by_using_the_approve_case_request_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_create_an_orchestration_by_using_the_approve_case_request_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f9689be058e0df35c7d75a892f135b34d5e537fa819a9ff09ef514dcd732697
description: Create a custom approve case request orchestration to meet your business requirements.
products:
  - Service Cloud
release: "264"
---
# Create an Orchestration by Using the Approve Case Request Template

Create a custom approve case request orchestration to meet your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178997e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178997e55 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178997e55 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, select **Use a Template**.
4. Select the **Approve Case Request** orchestration, and then click **Create**.
5. Modify the orchestration to meet your business requirements, and save your changes.
    
    If you add a decision element before an approval step, the approval step must have the same conditions as the decision element.
6. Enter the orchestration label and API name, and save the orchestration.
7. Activate the orchestration.