---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79ef062ce419e63d04d9b46b206034e96d0c960fdd2a0a35e877b1ce3d69cfa7
title: Configure Visit Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_configure_visit_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c953ead95138a994b536019e02de3cf66bc45b5de8b548a61fdc3b3b391709f
description: To customize the visit user experience at the org, user profile, or individual user level, configure the visit settings in the Admin Console.
products:
  - Life Sciences
release: "264"
---
# Configure Visit Settings

To customize the visit user experience at the org, user profile, or individual user level, configure the visit settings in the Admin Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200880e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200880e64 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200880e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Visit Administration**, and then select **Visit Settings**.
3. In **Select Type**, select the type of settings to configure. Configure visit settings for the org default, specific profiles, or users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note These settings use the Admin Console hierarchical framework. Before you configure them, review how precedence works and the related considerations in [Hierarchical Settings in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_console_hierarchical_settings.htm&release=264.0.0&type=5 "Several Life Sciences Cloud Admin Console configurations use a hierarchical framework, so you can define settings at the org default level or override them for specific user profiles. Review how precedence works and the current considerations before you plan your configuration.").
4. Select **Visit Settings** options and enter values to meet your business needs.
    
    Control how users plan, manage, and submit visits. Control the scheduling process by skipping the visit preview page, setting a default duration, enforcing future visit limits, and resolving conflicts. Configure submission-related details, manage late submissions, and unlock submitted visits.
    
    1. Select **Skip visit preview screen on planner** so that field reps can open the visit record directly from their Calendars and skip the preview page.
    2. Select **Set blank date/time in Planned Start Time** to make sure that field users select the correct date and time instead of accepting a default.
    3. Enter a value in **Default Duration in Minutes**, for example 30.
    4. Enter a value in **Future Visit Limit in Days** to restrict how far ahead users can schedule visits.
        
        For example, a value of 10 prevents users from saving a visit more than 10 days in the future. To remove the limit, leave the field empty.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note This setting takes effect only when the `FutureVisitLimitValidationHandler` trigger is on. To turn it on, go to **Admin Console** | **Trigger Handler Administration** and search for the trigger by name, or filter by the Visit object.
    5. To prevent users from visiting the same account too frequently, enter a value in **Visit Conflict Validation Period in Days**.
        
        This value sets a minimum wait time between visits to the same account. The system measures this time in 24-hour increments from the previous visit. For example, a value of 2 means that a user can't save or submit a new visit until 48 hours after their last visit. The system runs this validation when a user saves or submits a visit in any status. Because users can't edit completed visits, the system skips validation for them. Leave the field empty to turn off conflict validation.
    6. In **Visit Conflict Validation Mode**, select how the system responds to a conflict.
        
         
        | Mode | Behavior |
        | --- | --- |
        | Warning (default) | Alerts the user to the conflict, but users can still save or submit the visit. |
        | Error | Users can't save or submit the visit until they resolve the conflict. |
    7. Select **Capture only samples and marketing items per attendee** to show only the Samples, Direct to Practitioner, and Marketing Items menus in the Attendee Visit Engagement page sidebar. Attendee visits inherit products and messages from the parent visit when field users submit.
    8. Save your Visit Settings changes.
        
        Changes to visit conflict validation settings take effect immediately. Your users see the changes without logging out or refreshing their sessions.
5. Select **Geolocation Settings** options and enter values to meet your business needs.
    
    Control geolocation capture for compliance and data integrity. Define when Salesforce captures a user's location: at the point of signature, at the moment of submission, or both. To keep the user’s recorded location within a valid range of the visit’s location, set a maximum distance.
6. Select **Product Detailing Settings**.
    
    Customize the product details that your users see. Select whether to show recent details and a product selector, and define whether users can discuss off-label products. Specify the field type for the next visit product objectives.
7. Select **Samples and Items Settings**.
    
    Control sample management. Specify which healthcare organization types receive samples and items, and determine whether users enter a batch number or view expired batches. To keep users within defined limits and inventory counts for both samples and territory quantity allocations, govern how the system validates samples.
8. Select **Signature Settings**.
    
    Customize the signature and document experience. Select whether to show the document ID and whether the request receipt appears on the signature page.
9. To capture and associate the healthcare organization (HCO) where the healthcare professional (HCP) interaction occurs, select **Associate the HCO based on the HCP visit address**.
    
    When a field rep selects an HCP and a visit address, the app recommends the corresponding HCO based on contact point address matching. For locations with multiple affiliated organizations, field reps can select the correct department from a filtered dropdown in the **Parent Organization** field. Child visits inherit these associations to maintain consistency across group engagements. You can't change the HCO association on child visits.
    
    For the app to recommend an HCO, the HCP's contact point address records include a RelatedContactPointAddressId that links them to the corresponding HCO address.
    
    Add the **Parent Organization** field to the Visit page layout. Because parent and child visits use the same page layout, this field appears on both.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note This feature is available in Lightning Experience and in the Life Sciences Cloud mobile app for iOS (iPad).
10. In **Visitor Settings**, select one or more profiles in **User Profiles Available in Visitor Search** to control which users appear in visitor search results.
    
    For example, select Medical Sales Representative to limit results to that profile. To make all users available for selection, leave the field empty.
11. Save your work.