---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f73b7db931b93a0bae130ec56fbe4ac4ca6b8f5b63a552f84461943fe9ee3911
title: Track Service Resource Geolocation with the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_resource_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_resource_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9459f60e79e930495f22aa708e881c3c3a230c2f19291f6cb63a7a5410ac0650
description: Use geolocation to manage your mobile workforce. You can exclude certain users from geolocation tracking.
products:
  - Field Service
release: "264"
---
# Track Service Resource Geolocation with the Field Service Mobile App

Use geolocation to manage your mobile workforce. You can exclude certain users from geolocation tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125647e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125647e78 ">To configure resource tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125647e78 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125647e78 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125647e78 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

When service resource tracking is enabled, the Field Service mobile app uploads the geolocation of app users to Salesforce at regular intervals. Enable service resource tracking in Setup.

1. From Setup, in the Quick Find box, enter Field Service Settings, and then select **Field Service Mobile Settings**.
2. Click **Edit** next to the settings configuration that you want to update.
3. Under Additional Settings, select **Collect Service Resource Geolocation History**. This option is mandatory for data collection.
4. Enter values for the following geolocation-related fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Higher-precision or higher-frequency settings increase battery consumption on mobile devices. To conserve battery power with Android O and later, your position is updated less frequently when the app is in the background. To get an accurate position update, open the Field Service mobile app on your phone.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Because of an iOS device limitation in background mode, the location updates only about every five minutes when the device moves 500 meters or more from its previous location. When the app is in the foreground, it updates as specified in the Geolocation Update Frequency in Minutes and Geolocation Accuracy fields.
    
    - Geolocation Update Frequency in Minutes: Controls how often geolocation is polled when the app is running in the foreground. For iOS devices, this value also controls update frequency when the app is in the background.
    - Geolocation Update Frequency in Minutes (Background Mode): For Android devices, this value controls how often geolocation is polled when the app is running in the background. See the important note about iOS devices when in background mode.
    - Geolocation Accuracy: This value controls the accuracy of the geolocation data collected when the app is running in the foreground. Choose from the following values:
        - Fine: 10 meters
        - Medium: 100 meters
        - Coarse: 1 kilometer
    - Geolocation Accuracy (Background Mode): For Android devices, this value controls the accuracy of the geolocation data collected when the app is running in the background. See the important note about iOS devices when in background mode. Choose from the following values:
        - Medium: 100 meters
        - Coarse: 1 kilometer
        - Very Coarse: The app doesn’t poll for geolocation data, and geolocation coordinates update only when another app polls for geolocation. The accuracy of the geolocation data depends on the accuracy setting of the application that triggers the geolocation poll.
5. Save your changes.

To gain insights on the location of mobile workers, you can track the history of the Last Known Location and Last Known Location Date fields of the Service Resources object. See [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US).

- **[Exclude Specific Mobile Workers From Location Tracking](https://help.salesforce.com/s/articleView?id=service.mfs_resource_tracking_exclude.htm&release=264.0.0&type=5)**  
    Individual mobile users can turn off location tracking for the Field Service mobile app from their phone’s operating system settings. To exclude specific mobile workers from tracking, such as when not all members of your workforce are legally protected against geolocation tracking, take these steps.
- **[Limit Mobile Workers’ Location Tracking for Appointment Assistant](https://help.salesforce.com/s/articleView?id=service.mfs_resource_tracking_aa.htm&release=264.0.0&type=5)**  
    Appointment Assistant customers can choose to track the location of mobile workers only in the En Route status, meaning that they’re on the way to their next service appointment.

#### See Also

- [Manage Data Integration Rules for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_location_tracking.htm&release=264.0.0&type=5 "Set up data integration rules to ensure that service resource travel time is accurately calculated.")