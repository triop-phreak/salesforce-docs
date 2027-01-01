---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6490f2bdd3c07e4f043bbe782bd24110181f1729db3f1e8b95c50f6efb0298c6
title: Set Up Draft Case Response and Find Similar Interactions Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/task_cxi_set_up_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.task_cxi_set_up_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66bd977533d473746df9f31f0c4a675308b3d7c8ab413dc313b85a296a87fd73
description: To set up the Draft Case Response and Find Similar Interactions actions, create a vector search index configuration.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Draft Case Response and Find Similar Interactions Agent Actions

To set up the Draft Case Response and Find Similar Interactions actions, create a vector search index configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions with <span>Data 360</span> enabled, and the Customer Signals Intelligence and Einstein GPT Copilot add-ons</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2800e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2800e52 ">To create a search index configuration:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2800e52 ">
              <p>Data Cloud Admin</p>
              <p>OR</p>
              <p>Data Cloud Marketing Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud Data Aware Specialist</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Search Index**.
2. Create a search index configuration of the type **Advanced Setup**.
3. Select **Engagement Analysis Text** and click **Next**.
4. Click **Manage Fields** and select **Engagement Analysis Payload**.
5. Save the changes and click **Next**.
6. Select **E5 Large V2 Embedding Model** as the Vectorization Strategy, and click **Next**.
7. Expand **Engagement Analysis Text** and drag **Engagement Channel Source Type** into the Selected fields region.
8. Click **Next** and save the changes.
    
    When saving the search index, make sure to use the default label and API name.