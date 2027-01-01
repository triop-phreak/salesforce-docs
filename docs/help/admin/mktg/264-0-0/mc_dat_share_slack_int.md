---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bacd28edfbf126a58c91f0de243d352c993e1ee1a78377c4d366c9d5810c9653
title: Integrate Insights for Slack and Intelligence Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_share_slack_int.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_share_slack_int.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ecf2d314d019e9193f98db52d9a75f2c589e67c90b4a4f55068217f79c37aaf
description: Integrate with Intelligence Reports Insights for Slack to share dashboard pages and widgets. You can configure the integration on the business unit or collection level. Users with permissions and access to the business unit or collection can then share dashboard pages and widgets in Slack.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Integrate Insights for Slack and Intelligence Reports

Integrate with Intelligence Reports Insights for Slack to share dashboard pages and widgets. You can configure the integration on the business unit or collection level. Users with permissions and access to the business unit or collection can then share dashboard pages and widgets in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8741e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8741e54 ">To integrate Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8741e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

To integrate Intelligence Reports Insights for Slack with Intelligence Reports for Engagement, you install an incoming webhook app. You can use a [single webhook](https://slack.com/marketplace/A0F7XDUAZ-incoming-webhooks) and share charts to any public Slack channel. You can also predefine a list of channels and [associate a webhook per channel](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/). The advantage of using a webhook per channel is that you can configure both public and private channels.

1. On the **Setup** tab, click **Integrations**.
2. Turn on Slack if it’s turned off.
3. Choose whether to integrate the entire business unit or a collection.
4. Enter an integration name that you can easily distinguish.
5. If you’re integrating Slack at the collection level, select the collections from the **Target Collection** dropdown.
6. Select the type of webhook to use.
    
    - **Single Webhook**—Share to any public channel.
    - **Webhook per Channel**—Share to both public and private channels.
7. Add the webhook link. If you don’t have the webhook link, click **Get Slack Webhook**, which redirects you to Slack.
8. Save your work.