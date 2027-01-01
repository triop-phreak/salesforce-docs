---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29d843e82d812c8fb76b2edb0a9338f2891fd0584518e54ee22869fcdca976f1
title: Customize the Warranty Parts Return Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_wpr_customize_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_customize_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c29b760fddc86d415e555c2de2a6dde1016fea8675a8deaf1a9fcf80c5e5f519
description: Optionally replace the confirmation-email header image in the Process Warranty Parts Return flow with an image that represents your company.
products:
  - Manufacturing
release: "264"
---
# Customize the Warranty Parts Return Flow

Optionally replace the confirmation-email header image in the Process Warranty Parts Return flow with an image that represents your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74141e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74141e80 ">To customize the Process Warranty Parts Return flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74141e80 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

You can open this flow from Setup as described in this task, or directly from the Fulfilment Flow configuration step of the Warranty Parts Return Product2 record by clicking **Open Editor**.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the **Process Warranty Parts Return** flow, and then click **Save As New Version**.
3. Enter a flow label and API name.
4. In the **Toolbox** panel, select the **HeaderImageUrl** constant.
    
    This constant stores the URL of the header image in the confirmation email.
5. In the **Value** field, paste the URL of the header image for your company.
6. Click **Done**.
7. Save and activate the flow.