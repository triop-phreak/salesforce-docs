---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0881b10fb1c367413af9c1bffbeab9458f2cbc99424e21a7d8e559a986dd1c3c
title: Check Connection Status and Address Provider Status Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_agents_check_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_agents_check_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0295254460d996c1e9464643c41213f0b2d492944197f39ae4946fdf1368cbf
description: Run quick tests to see whether your workspace is set up and ready for Service Cloud Voice. During work, your status in your telephony provider shows up in the Connection Status utility alongside your Omni-Channel status in the Omni-Channel utility. To address rare inconsistencies between Omni-Channel and your telephony provider, manually sync your Omni-Channel status to your telephony provider.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Check Connection Status and Address Provider Status Issues

Run quick tests to see whether your workspace is set up and ready for Service Cloud Voice. During work, your status in your telephony provider shows up in the Connection Status utility alongside your Omni-Channel status in the Omni-Channel utility. To address rare inconsistencies between Omni-Channel and your telephony provider, manually sync your Omni-Channel status to your telephony provider.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144020e82">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144020e82 ">To run the Connection Status utility:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144020e82 ">Salesforce Voice Contact Center Rep permission set</td>

            </tr>
          </tbody>
        </table>

If your Salesforce admin has added the Connection Status utility to a console app or Voice extension on Omni-Channel, you can check whether your workspace is set up correctly for Voice. You can also see tips for how to use Voice and Omni-Channel more effectively. If your Salesforce admin has turned on Provider Status, you can monitor your voice or Amazon Connect chat status in Amazon Connect and address status-related errors yourself by syncing your Omni-Channel status to your telephony provider status.

![Connection Status utility in a console app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_status_utility.png)

1. To run the Amazon Connect Endpoint Test Utility to verify your connection, click **Check Connection**. This test is available only for Service Cloud Voice with Amazon Connect.
2. To verify your web browser, microphone, presence statuses, virtual desktop infrastructure (VDI), or a third-party identity provider (IdP), click **Run Test**.
    
    Voice is supported only on the latest stable browser version of Google Chrome, Mozilla Firefox, and Microsoft Edge (Chromium). Cookies must be enabled to allow single sign-on (SSO).
    
    If verification fails, messages instruct you how to debug your Voice setup to connect successfully.
3. For Salesforce Voice setups that use Amazon Connect as a telephony or CCaaS provider and have Provider Status turned on, your Amazon Connect status displays in real-time in the Connection Status utility’s minimized view.
    
    1. To see the provider status in real-time in the status bar, first open the Connection Status utility at least once and then minimize it.
    2. To find additional information about your status in Amazon Connect, open the Connection Status utility and check the Provider Status section.
    3. To push your Omni-Channel status to Amazon Connect in rare cases where your status in both systems doesn’t align, click **Sync**.
    
    ![Provider Status section of Connection Status utility with Available vendor status and Omni-Channel Online status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_provider_status_available.png)

## Provider Status Reference

Use the information in the Provider Status section of the Connection Status utility to understand your real-time status in Amazon Connect and determine whether you need to sync your Omni-Channel status to Amazon Connect. For example, if your Omni-Channel status is Online but your provider status is stuck in an Error state, sync your status so that you can accept a voice call or message.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)

Tip Provider Status applies to voice calls through Amazon Connect and messaging through Amazon Connect Chat. It isn’t currently available for voice or messaging services from other CCaaS providers.

During a voice call or Amazon Connect Chat, states change in the Connection Status utility as your status changes. You should expect your status to change and briefly show a mismatch between Omni-Channel and your telephony or CCaaS provider. Statuses usually end up synced on their own after a transition period. We recommend clicking **Sync** to recover from rare out of sync issues when you are stuck in a mismatched state only.

![Provider Status section of Connection Status utility with 4 callouts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_provider_status_available_callouts.png)

Sync button (1), Amazon Connect status or custom status name (2), the state type - whether work is routable to you (3), status description (4)

These statuses are available in the Provider Status section.

Provider Status    
| Status Type | Provider Status | Status Description | Sync Recommendation |
| --- | --- | --- | --- |
| NotLoggedIn | NotLoggedIn | Single Sign On (SSO) initialization with vendor isn’t complete. | Sync button is disabled. |
| Offline | Offline | You’re offline and can’t receive work. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Routable | Available | You’re online and ready to accept work. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Routable | Available for Voice | You’re online and ready to accept work. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Not\_Routable\* | Busy | Custom status configured by Salesforce admin. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Not\_Routable | Default | Generic error that isn’t captured by a different state. For example, you declined or missed a callback. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Not\_Routable\* | Lunch Break | Custom status configured by Salesforce admin. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Not\_Routable | Pending | Incoming callback. We recommend that Salesforce admins avoid creating a custom state named Pending. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Not\_Routable | sfdc\_pending | Salesforce is still finishing processing the last call. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| System | AfterCallWork | Time for you to perform after call work. | If done with after call work and Omni-Channel shows a different status from the provider, then sync. |
| System | Busy | On a call with a customer. | Sync button is disabled. |
| System | CallingCustomer | Outgoing call. | Sync button is disabled. |
| System | PendingBusy | Incoming call. | Accept the work from Omni-Channel. Sync button is disabled. |
| Error | FailedConnectAgent | You weren’t connected. For example, you declined the work or were busy with work in other channels, triggering auto-decline due to Respect Rep Capacity. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Error | FailedConnectCustomer | Customer wasn’t connected. For example, customer disconnected their call or conversation. | No action needed unless Omni-Channel shows a different status. In that case, sync. |
| Error | MissedCallAgent | You were assigned work but missed the call window or missed the call due to a technical issue. | No action needed unless Omni-Channel shows a different status. In that case, sync. |

\*Custom statuses are included in the Not\_Routable status type. If you map a custom status to your telephony vendor with Presence Status Mapping, the custom status shows a mapped Not\_Routable status. If a custom state isn’t mapped with Presence Status Mapping, the provider status is Offline.

#### See Also

- [Let Reps Test Their Workstations with Connection Status Utility](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_status_utility.htm&release=264.0.0&type=5 "To help reps check whether their workspace is ready for Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), add the Connection Status utility to console apps or Voice extensions. Add the optional Provider Status section so reps can monitor their telephony or CCaaS provider status and manually sync it for rare status mismatch issues.")
- [Monitor and Sync Rep Status](https://help.salesforce.com/s/articleView?id=service.voice_monitor_sync_status.htm&release=264.0.0&type=5 "To provide reps real-time visibility into their status in their telephony or CCaaS provider’s system, make sure the Connection Status utility is added to your app and then add a Provider Status section to the Connection Status utility. To address rare inconsistencies between Omni-Channel and provider status, reps can manually sync their Omni-Channel status to Amazon Connect.")
- [Map Your Presence Statuses to Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_map_presence_status.htm&release=264.0.0&type=5 "Keep your reps’ busy statuses in sync across Amazon Connect and Omni-Channel and report on your reps’ Omni-Channel break statuses from Amazon Connect. Mapped presence statuses are automatically synced with Amazon Connect for any Omni-Channel presence status change.")