---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 642890f1d928db7fbb7eea0077623334be1045ecb38d32af164bda35c550aadb
title: Set Up App Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_setup_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_setup_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acb8101f617c67751551bcb5b7a7da38c5ee91fa168c2596b08450d885e6fa77
description: Set up alerts so your organization can send relevant and targeted notifications, recommendations, and guided actions to users across web and mobile experiences. Configure the trigger handlers, enable alert-related components, assign access to the Apex classes, and activate the Life Sciences Commercial app for the standard user profile. Proper setup ensures that alerts appear consistently and support the intended user workflows.
products:
  - Life Sciences
release: "264"
---
# Set Up App Alerts

Set up alerts so your organization can send relevant and targeted notifications, recommendations, and guided actions to users across web and mobile experiences. Configure the trigger handlers, enable alert-related components, assign access to the Apex classes, and activate the Life Sciences Commercial app for the standard user profile. Proper setup ensures that alerts appear consistently and support the intended user workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25363e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25363e68 ">To configure App Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25363e68 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure that you have configured profiles and assigned permission sets to users based on their roles. See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&release=264.0.0&type=5 "To work with Life Sciences Cloud for Customer Engagement, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set.").
- If you’re using territory targeting, ensure that your territory model includes territory types, active territory models, and user assignments to territories. For more information, see [Set Up Territory Types and Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_build_territory_model.htm&language=en_US).

1. Verify that your Salesforce org uses the default sharing settings, as App Alert record sharing is based on territory assignments.
    - In the [sharing settings](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US) for the App Alert and Record Alert objects, verify that default internal access is set to **Private**.
    - On each user profile, verify that the **View All Records** permission is disabled for the App Alert and Record Alert objects.
2. Configure trigger handlers for App Alerts.
    
    1. From the App Launcher, find and select **Admin Console**.
    2. Click **Trigger Handler Administration**.
    3. Turn on **NotificationTerritorySharingHandler**.
    
    Verify if a record with the developer name NotificationTerritorySharingHandler exists on the LifeScienceTriggerHandler object. If not, create one.
3. Make sure that your users have the Life Sciences Core permission set to access these required Apex classes.
    
    - LWCSoqlConnector
    - NotificationsComponentController
    - TerritorySwitcherCmpController
    
    See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&release=264.0.0&type=5 "To work with Life Sciences Cloud for Customer Engagement, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set.").
    
    Alternatively, you can manually provide access to these Apex classes. For more information, see [Set Apex Class Access from Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_setting_apex_access.htm&language=en_US) and [Set Apex Class Access from Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_apex_access.htm&language=en_US).

- **[Set Up App Alerts for Web](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_setup_web.htm&release=264.0.0&type=5)**  
    Configure the web experience so users can view alerts directly within the Life Sciences Commercial app. Add the built-in Notifications List Lightning component to a record page or home page to ensure that users can access and interact with alerts within the standard web workflow. The details on the component appear based on the context and visibility rules that you configure.
- **[Set Up App Alerts for Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_configure_object_schema_mobile.htm&release=264.0.0&type=5)**  
    Configure the mobile experience so that app alerts appear correctly in the Life Sciences Cloud Mobile app. Set up the required mobile metadata, components, and configurations so users can receive and interact with timely alerts on their mobile devices.
- **[Set Up Home Office Announcements for Web and Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_setup_home_announcements.htm&release=264.0.0&type=5)**  
    Configure the web and mobile experience so that announcements and messages from the home office are visible to users. Add the Announcements Lightning component to a record page or home page of the Life Sciences Commercial app and Life Sciences Cloud Mobile app.