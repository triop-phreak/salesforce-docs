---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b418424932e81c5647401b6098e55e24e0b1d03bdffc3ef7f7c9b9b4968b1ef
title: Preview an Approval Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3af914e77fd60d0e3e6434ff8122a17033d292e0f8058d9d1e1e63f131a1152f
description: To visualize the approval journey of your submission, add the Approval Workflow component to your record page. The preview sorts steps by their chain name and shows them in their sequence order.
products:
  - Revenue Cloud
release: "264"
---
# Preview an Approval Workflow

To visualize the approval journey of your submission, add the Approval Workflow component to your record page. The preview sorts steps by their chain name and shows them in their sequence order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89423e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89423e71 ">To customize record pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89423e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89423e71 ">To preview the approval submission from a related record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89423e71 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. [Add the Approval Workflow Lightning component](https://help.salesforce.com/s/articleView?id=ind.approvals_lightning_components.htm&language=en_US) to a record page.
    
    After adding the component, verify the approval flow's API name. If the flow API name is incorrect, the preview fails.
2. Open the related record.
3. Click **Preview**.