---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e2ad5945b6fc68665694942cea960d96e64130297a61e472891da8ba67691b0
title: Considerations for PRM for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_prm_considerations_for_prm_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_considerations_for_prm_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a603432c0b7970a76be2a2509a854aeffb03da1229eb0cc5285ad62ae58bf01
description: Make sure you review some key points before you configure the PRM for Slack app. When setting up PRM for Slack, review the licensing requirements to determine which features are best for you.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Considerations for PRM for Slack

Make sure you review some key points before you configure the PRM for Slack app. When setting up PRM for Slack, review the licensing requirements to determine which features are best for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience with Slack Apps in Salesforce Enabled</p>
            <p>Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Slack Apps in
              Salesforce Enabled</p>
            <p style="margin-bottom:0;">Available in: Slack Enterprise Grid</p>
          </td>

        </tr>
      </tbody>
    </table>

## General Considerations

- You must enable the PRM for Slack app in Initial Slack Setup.
- You must be a Salesforce PRM customer and use Slack Enterprise Grid.
- Partner users need a Partner Community license. Either Logins and Members or the Partner Relationship Management SKUs satisfy this requirement.
- Partners must have a Slack workspace before they can work with the PRM for Slack app. We recommend vendors and partners use their workspaces when working with PRM for Slack. If the vendor’s Enterprise Grid allows connections to free workspaces, partners who aren’t Slack customers can create and use a free workspace.

## PRM for Slack

- Using PRM for Slack requires setting up in both Salesforce and Slack.
- Partner users on a login-based license use only one login the first time they authenticate to the PRM for Slack app. No more logins are consumed throughout the session’s lifetime.
- PRM for Slack is built on Slack Connect, which allows for channel creation with users outside your company’s workspace. Vendor users connect PRM for Slack to their Salesforce account, and partner users connect PRM for Slack to their partner portal. With these connections, records are shared between vendors and partners. Record access includes read and write permissions corresponding to their Salesforce and portal permissions.
- Slack Connect channels on the Enterprise Grid ensure any new workspaces a partner creates persist past their 90-day free Slack trial.
- Partner account managers (PAMs) can create a channel with multiple partners from different workspaces where they can work together using the current partner channel invitation structure.

#### See Also

- [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5&language=en_US)
- [Setting Up PRM for Slack in Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_get_started_in_slack.htm&release=264.0.0&type=5 "To get your partner account managers (PAMs) and partners sharing CRM data, install the PRM for Slack app in your workspace.")
- [Setting Up PRM for Slack in Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_prepare_for_prm.htm&release=264.0.0&type=5 "Get partner account managers (PAMs) and partners started with the PRM for Slack app in Salesforce.")