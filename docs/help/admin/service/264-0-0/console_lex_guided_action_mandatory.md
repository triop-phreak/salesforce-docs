---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 899392cccb1524b21e542907b8a70d1c6b354ed3157e9b2a3a671657636bad70
title: Complete Mandatory Actions on the Actions & Recommendations Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_guided_action_mandatory.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_mandatory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14060c0874fea67ca71c9cb4c4a1ea213772751e65ebd438d1ac75745156b1c8
description: When you see an asterisk next to an action, it’s a step that’s important to complete. When you try to close a flow that’s mandatory before completing it, a reminder appears that it’s a required step.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Complete Mandatory Actions on the Actions & Recommendations Component

When you see an asterisk next to an action, it’s a step that’s important to complete. When you try to close a flow that’s mandatory before completing it, a reminder appears that it’s a required step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Lightning console
                apps are available for an extra cost to users with Salesforce Platform user licenses for
                certain products. Some restrictions apply. For pricing details, contact your Salesforce
                account executive. </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4934e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4934e84 ">To run flows from the list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4934e84 ">
              <p>Run Flows</p>
              <p>OR</p>
              <p><samp class="parmname">Flow User</samp> field enabled on the
                user detail page</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_note.png)

Note The reminder appears for screen and field service mobile flows. We don’t show the reminder for quick actions or autolaunched flows that are marked as mandatory.

- To dismiss the warning and continue, click **Cancel**.
    
    ![A reminder appears when you try to close a mandatory flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/guided_engagement_mandatory_message.png)
- Otherwise, click **Finish Later**, which closes the tab or window.
    
    You can start a new instance of the flow later.