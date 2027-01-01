---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9747dd41f39b4f0c64b416f14b12d81c530c7af4b19712497ae2388f66f0c43a
title: Verify Chatter Settings Are Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/enable_chatter_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.enable_chatter_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 518ab54faa0a1d2d981ffb428d0fb445e6ba299097e9ef4b2c8a24d17d91b328
description: Chatter helps Health Cloud users collaborate in real time with Salesforce. It’s a fast, simple tool that enables users to talk to each other, work together, and share information.
products:
  - Health
release: "264"
---
# Verify Chatter Settings Are Enabled

Chatter helps Health Cloud users collaborate in real time with Salesforce. It’s a fast, simple tool that enables users to talk to each other, work together, and share information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

Verify that Chatter is enabled in your org. In Health Cloud, Chatter supports the communications necessary for teams to give patients the best care possible. A Chatter message can be in the form of a post for a specific patient, or it can be a question to the care coordinator’s team related to a procedure. It can even be a poll to gather information.

1. From Setup, in the Quick Find box, enter Chatter, and then select **Chatter Settings**.
2. Under Chatter Settings, if Enable is selected, you don’t need to take any further action. If Enable is not selected, click **Edit**, select **Enable**, and then save your changes.