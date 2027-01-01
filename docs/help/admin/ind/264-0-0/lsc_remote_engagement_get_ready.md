---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05d40cbdf6af5099b73cf0c7ccd7b725faf37b1b7b044c6b997d4beb7bada316
title: Get Your Org Ready for Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_get_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_get_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3edfd364b462fcb64528b585e8262e65115248d88a931eb840753d364c2f31f
description: Before you get started with remote engagement, complete a few tasks to prepare your org.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Remote Engagement

Before you get started with remote engagement, complete a few tasks to prepare your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202087e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202087e68 ">To create field picklist values and manage quick actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202087e68 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202087e68 ">To grant Life Sciences permissions and manage trigger handlers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202087e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Remote Engagement Permissions

Discover the permissions used to provide access to remote engagement capabilities within Life Sciences Cloud for Customer Engagement.

### Org Permissions

  
| Permission | Type | Description |
| --- | --- | --- |
| Life Sciences: Remote engagement | Permission | Makes the Remote Engagement feature and its objects available. |

### User Permissions

  
| Permission | Type | Purpose |
| --- | --- | --- |
| Use Life Sciences Remote Engagement | Permission | Provides access to the Remote Engagement feature and its objects. |
| Life Sciences Commercial Admin | Permission set | Admin users can create and manage settings for remote engagement. |
| Access Remote Engagement for Digital Experience | Permission set | Provides access to remote engagement features so that healthcare professionals (HCPs) and healthcare organizations (HCOs) can join video calls in your Digital Experience site. |

## Create Remote Engagement Channel Values

To represent remote visits conducted via video calls, add new values to the channel field on the visit object. The channel picklist field determines the communication type for visits, and you use the channel values to configure video call settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Create separate channel values for each service provider that you plan to use for remote visits.

1. In Object Manager, find and select **Visit**.
2. Select **Fields & Relationships**, and then select **Channel**.
3. In the Channel Picklist Values section, select **New**.
4. Enter a value for the remote visit channel. For example, Video Call or Remote.
5. Save your changes.

## Set Up Remote Engagement Trigger Handlers

To generate session keys and passcodes and send invitation emails to attendees, ‌use remote engagement trigger handlers.

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Select **Admin Console**, and then select **Trigger Handler Administration**.
3. Turn on these trigger handlers.
    
     
    | Trigger Handler Name | Object |
    | --- | --- |
    | RemoteSessionInvitationPVHandler | Provider Visit |
    | RemoteSessionInvitationVisitHandler | Visit |

## Add Actions to Start Remote Sessions

Set up actions so that users can start remote sessions from account records.

1. Enable users to start remote sessions from the account list.
    1. From the Admin Console, [configure a quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.").
    2. Select the **Start Remote Session** action.
    3. In the Location field, select **Search**.
    4. Assign the action to the correct permission sets or profiles.
    5. In the SObject field, select **Account**.
    6. If you use account record types in your org, select the record types that can use the quick action.
    7. Save your changes.
2. Enable users to start ad hoc remote sessions from account records.
    
    Ad hoc remote sessions are supported only in the Life Sciences Cloud mobile app and only with the Twilio service provider.
    
    1. From Object Manager, [update the Person Account HCP Layout](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&language=en_US) for the Person Account object.
    2. In the page layout editor palette, select **Mobile & Lightning Actions**.
    3. Find the **Start Remote Session** action and add it to the page.
    4. Save your changes.

#### See Also

- [Quick and Custom Action Management](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.")
- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")