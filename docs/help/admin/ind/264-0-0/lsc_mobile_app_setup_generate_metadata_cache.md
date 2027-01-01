---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ea03e4b2af7db6cd90ef103c70a573e4cc26a9048d15e7fa75b4e39778b8903
title: Generate Metadata Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_generate_metadata_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7723e376e6ca49276daaf9e08145ba21228c5f7dc69703806a720831ad026f90
description: Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.
products:
  - Life Sciences
release: "264"
---
# Generate Metadata Cache

Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77316e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77316e68 ">To generate a metadata cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77316e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important

**Supported Orgs and Package Configurations**

Metadata cache generation is supported for managed (1GP/2GP) or unlocked packages installed into the target Life Sciences Cloud org.

Metadata cache generation isn't supported in package-development orgs. Package-development orgs include Developer Edition or Partner Developer Edition orgs with a directly registered namespace, and scratch orgs created with a namespace in the scratch-org definition.

Recommended workflow: Build and version your package in the namespace org, install it into the Life Sciences Cloud target org, and then configure and generate the metadata cache in the target org.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important

If API Access Control is enabled in your org, turn it off before you generate a metadata cache. From Setup, find and select API Access Control, and turn off **For admin-approved users, limit API access to only allowlisted connected apps**. For more information about API Access Control, see [Restrict Access to APIs with Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.security_api_access_control_all_users.htm&type=5&language=en_US).

Metadata cache generation calls the Salesforce REST API from the Life Sciences metadata service. Those calls don't come from a connected app, so they can't be allowlisted. If API Access Control is on, the cache remains in Published status, no metadata is written back, and the Error Log remains empty. Field users can't log in to the Life Sciences Cloud mobile app until an Active cache exists.

After you turn off API Access Control, inactivate the cache record that remains in Published status, and then create a new cache.

To receive notifications when a metadata cache is generated, complete these steps before generating the cache.

- Enable Read Access for the Metadata Generated platform event.
- Activate the Metadata Active trigger handler.

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. Select **Mobile** and then select **Metadata Cache**.
4. Click **Create New Cache**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important If you have the Skip Validations before Metadata Generation system permission, an option to skip the validation step is available when you create a new cache. When you enable this option, the validation step for the object metadata cache is skipped. Assign this system permission only to permission sets that are assigned the Life Sciences Commercial permission set license. However, we strongly recommend you don't use this option when an org is live or in production. This option is for partners and admins to move fast in a sandbox org during the implementation phase.
5. Select a profile for which you want to generate the metadata cache.
    
    If you don’t select a profile, the metadata is generated for all the profiles in your org.
    
    When you create a new cache, the number of records generated equals the number of profiles selected, plus one additional parent record for the entire cache with a blank profile.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Use only letters, digits, spaces, hyphens, and underscores in profile names. Profile names that contain special characters, such as `& / \ : * ? " < > | # % @ ! ( )` or non-ASCII glyphs, aren't supported by the metadata service and can cause metadata cache generation to fail or the bundle not to download. Today this failure surfaces as a generic "Unknown error — please retry" message that doesn't identify the profile name as the cause. Before you open a case, check the profile name for unsupported characters. To resolve the issue, see the profile-naming guidance in [Create Custom Profiles for Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&release=264.0.0&type=5 "Before you create Customer Engagement user records, create custom profiles for admins and standard users by cloning the System Administrator or Standard User profile.").
6. Select the date by which the mobile app users must update the metadata.
    
    Users can’t postpone the update after this date.
7. Select the date on which the mobile app users are notified about the new metadata.
    
    Users see these alerts only if notifications for new metadata are enabled.
8. Save your changes.
    
    An entry with the status Validating is added to the metadata cache list. You receive a notification after the metadata cache is generated.

Refresh your browser to check whether the metadata cache is validated. If the validation is successful, the status progresses through Published, In Progress, and Active.

#### See Also

- [Mobile App Configuration for Ratings](https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_database_schema_metadata_cache.htm&release=264.0.0&type=5 "Create object metadata cache configuration for supported Ratings objects in the Life Sciences for Customer Engagement mobile app. Generate a metadata cache to package the object metadata cache configuration into a downloadable metadata cache that the mobile app can use for online and offline access.")
- [Set Up Consent Management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_setup.htm&release=264.0.0&type=5 "Configure how field users capture consent from healthcare professionals (HCPs) for each subscription and its channels. Choose which consent statuses are available, set proof requirements for the desktop site and the mobile app, and filter which subscriptions, disclaimers, and terms appear on the Consent page.")
- [Mobile App Configuration for Consent Management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_database_schema_metadata_cache.htm&release=264.0.0&type=5 "Create object metadata cache configuration for supported Consent Management objects and generate a metadata cache to make sure your sales reps can view and update consents on the Life Sciences Cloud Mobile app.")
- [Add a Consent Management Tab to a Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_tab_record_page.htm&release=264.0.0&type=5 "Create a central location to view a healthcare professional’s consent status, subscriptions, and communication preferences.")
- [Add a Logo to the Consent Page](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_logo_consent_capture_screen.htm&release=264.0.0&type=5 "Use static resources to upload a logo or image that you can reference in the Life Sciences Cloud for Customer Engagement app. This logo appears in the signature section when sales reps collect consent from healthcare professionals, helping your organization maintain brand consistency.")
- [Set Up App Alerts for Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_configure_object_schema_mobile.htm&release=264.0.0&type=5 "Configure the mobile experience so that app alerts appear correctly in the Life Sciences Cloud Mobile app. Set up the required mobile metadata, components, and configurations so users can receive and interact with timely alerts on their mobile devices.")