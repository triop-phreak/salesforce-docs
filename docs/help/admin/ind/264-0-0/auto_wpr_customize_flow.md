---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35e3648cdc264d5559db73a6c6c93db24e0365d546200521248b5ea55cbd1b46
title: Customize the Warranty Parts Return Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_wpr_customize_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_wpr_customize_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eb669b3d2a8d7cb548eb5580e1626e05194139c77d53dd94142c82bfe27afe4
description: Optionally replace the confirmation-email header image in the Process Warranty Parts Return flow with an image that represents your organization.
products:
  - Automotive
release: "264"
---
# Customize the Warranty Parts Return Flow

Optionally replace the confirmation-email header image in the Process Warranty Parts Return flow with an image that represents your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d89809e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89809e73 ">To customize the Process Warranty Parts Return flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89809e73 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

This task is optional. Customize the flow only if you want the confirmation email to use your organization's header image.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the **Process Warranty Parts Return** flow, and then click **Save As New Version**.
3. Enter a flow label and API name.
4. In the **Toolbox** panel, select the **HeaderImageUrl** constant.
    
    This constant stores the URL of the header image in the confirmation email.
5. In the **Value** field, paste the URL of the header image for your org.
6. Click **Done**.
7. Save and activate the flow.