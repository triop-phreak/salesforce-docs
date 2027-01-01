---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80f6f542715cfaf61493c401d444cefe56c0aad3e727245ece52d3793e68d216
title: Turn Off Suggested Content in the Guidance Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customhelp_lex_suggestions_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customhelp_lex_suggestions_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85b7fc7044a8f34eb151192d304d44321b603533afff27a1e7666216db173f3e
description: Optionally, you can turn off Salesforce suggestions for content in the Guidance Center for end users. Suggested content still appears for admins. Turning off suggestions leaves the Guidance Center icon in place when Sales Programs, Guidance Sets, or Learning Paths are in use, so you can still assign specific learning items with Learning Paths.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Turn Off Suggested Content in the Guidance Center

Optionally, you can turn off Salesforce suggestions for content in the Guidance Center for end users. Suggested content still appears for admins. Turning off suggestions leaves the Guidance Center icon in place when Sales Programs, Guidance Sets, or Learning Paths are in use, so you can still assign specific learning items with Learning Paths.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28032e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28032e79 ">Change Guidance Center Settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28032e79 ">
              <p>Modify All Data </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Guidance Center, and then select **Guidance Center**.
2. Turn off **Salesforce Suggestions for End Users**.

Turning off Salesforce suggestions also turns off Salesblazer content in the Guidance Center. When Salesforce suggestions are on, you can optionally [turn off Salesblazer content separately](https://help.salesforce.com/s/articleView?id=platform.guidance_center_salesblazer.htm&release=264.0.0&type=5 "Optionally, turn off Salesblazer content in the Guidance Center for end users. The Guidance Center icon remains available when Sales Programs, Guidance Sets, or Learning Paths are in use.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The Salesforce Suggestions for End Users option doesn’t apply to guidance sets. To turn off guidance sets, submit a Salesforce Customer Support case.