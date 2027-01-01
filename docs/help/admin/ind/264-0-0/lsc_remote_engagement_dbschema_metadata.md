---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a941da1b6c9677ba264e58ddb2e75e6d2db21839b5fbf80cb2b7a53a5aef8ece
title: Mobile App Configuration for Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_dbschema_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_dbschema_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faf389e472ba9dbb3f42b9a351138580e9187a60fa65bfb09f61d8d8403da9c5
description: Set up object metadata cache configurations for Life Sciences remote engagement objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Remote Engagement

Set up object metadata cache configurations for Life Sciences remote engagement objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68973e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68973e64 ">To set up Life Sciences Customer Engagement data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68973e64 ">Life Sciences Commercial Admin permission set</td>

        </tr>
      </tbody>
    </table>

To set up offline access for the objects that support remote engagement in the Life Sciences Cloud mobile app, create these object metadata cache configurations. Make sure that you also set up offline access for other areas of the app, such as [visits](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_db_schema_metadata_cache.htm&release=264.0.0&type=5 "Configure object schemas and generate a metadata cache so users can manage visits on the mobile app and the desktop site."), [presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_dbschema_metadata.htm&release=264.0.0&type=5 "Set up object metadata cache configurations for Life Sciences presentation objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable to provide a seamless experience whether users are online and offline."), [emails](https://help.salesforce.com/s/articleView?id=ind.lsc_email_dbschema_metadata.htm&release=264.0.0&type=5 "Set up object metadata cache configurations for the supported Life Sciences email objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable."), and [consent](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_database_schema_metadata_cache.htm&release=264.0.0&type=5 "Create object metadata cache configuration for supported Consent Management objects and generate a metadata cache to make sure your sales reps can view and update consents on the Life Sciences Cloud Mobile app.").

 
| Object | Type |
| --- | --- |
| VideoCall | Data |
| VideoCallParticipant | Data |
| VideoCallPtcpSession | Data |
| VideoCallRecording | Data |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important After you create these configurations, you must generate a metadata cache. This step is important because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.

#### See Also

- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")
- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")