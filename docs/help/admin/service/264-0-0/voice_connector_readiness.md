---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8efd971484c6c44a433927a1175900fd03176aded451505931121fea4b671d0
title: Prevent Reps from Receiving Calls Until SSO Is Complete
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_connector_readiness.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_connector_readiness.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9f2a297f062f43975b0c323b785ac71e2276361d173242c7894232701171fdc
description: When reps log into Omni-Channel to take or make calls, Salesforce Voice with Telephony Providers uses single sign-on (SSO) to connect them to a partner telephony or CCaaS system. It can take a few seconds to complete SSO. To prevent Omni-Channel from assigning calls to a rep before SSO finishes, turn on Voice Connector Readiness Check. When turned on, Omni-Channel waits for the telephony connector to report readiness before allowing reps to accept inbound work or to make a call.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Prevent Reps from Receiving Calls Until SSO Is Complete

When reps log into Omni-Channel to take or make calls, Salesforce Voice with Telephony Providers uses single sign-on (SSO) to connect them to a partner telephony or CCaaS system. It can take a few seconds to complete SSO. To prevent Omni-Channel from assigning calls to a rep before SSO finishes, turn on Voice Connector Readiness Check. When turned on, Omni-Channel waits for the telephony connector to report readiness before allowing reps to accept inbound work or to make a call.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116923e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116923e77 ">To view the Amazon Contact Centers page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116923e77 ">
              <p>Customize Application AND Manage Call Centers</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact
                Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116923e77 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116923e77 ">
              <p>Salesforce Voice Contact Center Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116923e77 ">To view the Partner Telephony Contact Centers page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116923e77 ">
              <p>Customize Application AND Manage Call Centers</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact
                Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116923e77 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116923e77 ">
              <p>Salesforce Voice Contact Center Admin (Partner Telephony)</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact Center
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

This feature is on by default for contact centers that use Omni-Channel Unified Routing, including Amazon contact centers and partner contact centers. To turn on Voice Connector Readiness Check for contact centers that use blended routing, follow these instructions. Blended routing means that a telephony or CCaaS partner system routes voice calls while Omni-Channel routes other channels.

Before you begin, make sure that reps have the Salesforce Voice Contact Center Rep permission set assigned and that they are added as users in the contact center. Without these steps in place, Omni-Channel prevents rep login for voice or blended (voice plus other channel) presence statuses.

1. From Setup, in the Quick Find box, enter `Contact Center`, then select **Amazon Contact Centers** or **Partner Contact Centers**, depending on your telephony model.
2. Select the contact center.
3. In the Contact Center Details, turn on **Voice Connector Readiness Check**.
4. Save your work.

During SSO login, reps see a Connecting badge next to their Omni-Channel presence status to indicate that they aren’t yet available for calls. After SSO is complete and the voice connector finishes loading, the badge disappears. Reps are then available for calls or other work associated with the status.

![Omni-Channel showing connecting, ready for work, and failed to connect state](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_connector_readiness.png)

#### See Also

- [Troubleshoot Salesforce Voice, How Do I Troubleshoot Omni-Channel Login and SSO Issues section](https://help.salesforce.com/s/articleView?id=service.voice_troubleshooting_tips.htm&language=en_US)
- [_Salesforce Knowledge Article_: Validate Readiness for Omni-Channel Voice and Blended Presence Status](https://help.salesforce.com/s/articleView?id=005318906&type=1&language=en_US)