---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5020b305dd9f262464ac9c0079812832334e8e219ec367ce1212d38054735c94
title: Manage Marketing Channels for Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_set_up_marketing_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_set_up_marketing_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 686814fa10ae6dc065e7024a6e29718dbb569e4226a0e8efea013fa4cf1bf99f
description: You can assign channels to all business units or a single business unit. Channels include email, SMS, WhatsApp, and Mobile App Messaging. Assign channels to all business units for a single sender address, such as an SMS code or email domain, to be used across the entire organization. Alternatively, assign channels to a single business unit so that individual divisions can use dedicated sender addresses. You can also unassign channels from business units.
products:
  - Marketing
release: "264"
---
# Manage Marketing Channels for Business Units

You can assign channels to all business units or a single business unit. Channels include email, SMS, WhatsApp, and Mobile App Messaging. Assign channels to all business units for a single sender address, such as an SMS code or email domain, to be used across the entire organization. Alternatively, assign channels to a single business unit so that individual divisions can use dedicated sender addresses. You can also unassign channels from business units.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d90891e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90891e69 ">To assign or unassign channels to business units:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90891e69 ">Marketing Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, set up the required channels for your marketing communications. For more information, see these resources:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note It may take some time for new business units to fully provision channel assets, such as the default communication subscription and channel preference pages.

 
| Channel | Resources |
| --- | --- |
| Email | [Configure Required Email Settings](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_email_verify_sender.htm&language=en_US) |
| SMS | [Set Up SMS Messaging](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_sms.htm&language=en_US) |
| RCS | [Set Up RCS in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_rcs.htm&release=264.0.0&type=5 "Reach customers directly in their native messaging app with interactive, rich-media content, including rich cards, carousels, and suggested actions.") |
| WhatsApp | [Set Up WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_whatsapp.htm&type=5&language=en_US) |
| All channels | [Domain Settings in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_domains_ref.htm&language=en_US) |
| All channels | [Ensure Compliance with Consent Settings](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_consent.htm&language=en_US) |

## Assign Channels to All Business Units

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. Select a channel type and click **Assign**.
3. Select the channels that you want to assign to all business units and click **Done**.
    
    Changing a channel's assignment from a single business unit to all business units automatically removes its previous assignment and makes it available across the entire organization.

## Assign Channels to a Single Business Unit

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. From the Business Units list page, select a business unit.
3. In the Channels section, select a channel type and click **Assign**.
4. Select the channels that you want to assign and click **Assign**.
    
    Channels assigned to all business units aren’t available for selection. To change the assignment of a channel that’s assigned to all business units, you must first unassign it and then remove any dependencies of the channel on flows and subscription.

## Unassign a Channel from All Business Units

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. Select a channel type.
3. Make sure that the channel that you want to unassign isn’t in use in any flows or subscriptions.
4. In the row of the channel that you want to unassign, click ![channels menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_bu_channel_dropdown.png) and select **View Dependencies**.
5. Remove the channel from all the dependent flows and subscriptions.
6. In the row of the channel that you want to unassign, click ![channels menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_bu_channel_dropdown.png)and select **Unassign**.

## Unassign a Channel from a Business Unit

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. From the Business Units list page, select a business unit.
3. In the Channels section, select a channel type.
4. Make sure that no flows or subscriptions are by using the channel that you want to unassign.
5. In the row of the channel that you want to unassign, click ![channels menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_bu_channel_dropdown.png) and select **View Dependencies**.
6. Remove the channel from all the dependent flows and subscriptions.
7. In the row of the channel that you want to unassign, click ![channels menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_bu_channel_dropdown.png) and select **Unassign**.