---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d20f79f9ddae5a0ae24f328619723cb5d00da0a80c6cba6d0ceb85f28fa8e67b
title: Resume Paused Flows from the Actions & Recommendations Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_guided_action_resume_pausedflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_resume_pausedflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2c2283050c59b660ebe0387326077f93b6a94afd6a5d688c9d23b5380bb7d97
description: If paused flows are associated with the record, they appear under the Resume Paused Actions tab on the Actions & Recommendations component. Paused flows are shown only if you have permission to run flows.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Resume Paused Flows from the Actions & Recommendations Component

If paused flows are associated with the record, they appear under the **Resume Paused Actions** tab on the Actions & Recommendations component. Paused flows are shown only if you have permission to run flows.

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
              <p>Available in: <strong>Essentials</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Lightning console apps are
                available for an extra cost to users with Salesforce Platform
                user licenses for certain products. Some restrictions apply. For
                pricing details, contact your Salesforce account executive.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10932e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10932e87 ">To view and resume paused flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10932e87 ">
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

Note To give your users the option to pause a flow, click **Let users pause flows** in process automation settings.

If there is a paused flow for the current record page, the component lists it, regardless of where the flow was started from inside Actions & Recommendations component.

To resume a paused flow, click the **Resume Paused Actions** tab, and select a flow from the list.

![Click Resume Paused Actions to see paused flows.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/guided_action_paused_flow.png)

The resumed flow opens, and the list of steps updates. If the flow was started from the top or bottom pinned region, we add it to the end of that region. Otherwise, it appears at the bottom of the unpinned region.

#### See Also

- [Let Users Pause Flow Interviews](https://help.salesforce.com/s/articleView?id=platform.flow_pause.htm&type=5&language=en_US)