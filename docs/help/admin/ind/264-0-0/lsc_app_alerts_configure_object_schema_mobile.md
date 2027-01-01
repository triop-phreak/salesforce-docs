---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe19a0a26a2d4660ec4ff285cabdac905e7adc40be70a6b35328a7b5405c432f
title: Set Up App Alerts for Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_configure_object_schema_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_configure_object_schema_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ecceca8f3e91fa9a4cc77387a4f21bd0cab7c174676ffe9298489af4e90299f
description: Configure the mobile experience so that app alerts appear correctly in the Life Sciences Cloud Mobile app. Set up the required mobile metadata, components, and configurations so users can receive and interact with timely alerts on their mobile devices.
products:
  - Life Sciences
release: "264"
---
# Set Up App Alerts for Mobile

Configure the mobile experience so that app alerts appear correctly in the Life Sciences Cloud Mobile app. Set up the required mobile metadata, components, and configurations so users can receive and interact with timely alerts on their mobile devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198527e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198527e68 ">To configure App Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198527e68 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Click **Admin Console**.
3. On the Life Sciences Customer Engagement Setup page, click **Mobile**.
4. On the navigation pane, click **Object Metadata Cache Configuration**.
5. [Create object metadata cache configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&type=5&language=en_US) for these objects:
    - AppAlert
    - AppAlertUserResponse
    - AppAlertTerritory
    - RecordAlert
6. In the SOQL Filter Condition field for the AppAlert and RecordAlert metadata, enter these filter conditions:
    
    `(EffectiveDate >= LAST_N_DAYS:7 OR (Type IN ('GuidedAction','Announcement') AND EffectiveDate != null)) AND (ValidUntilDate >= TODAY OR ValidUntilDate = null) and Id in (SELECT AlertReferenceRecordId FROM AppAlertTerritory where Territory.Name = '{USER.TERRITORY}')`
7. Activate the object metadata and assign it to the required profiles.
8. Save your changes.
9. [Generate metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&type=5&language=en_US) to apply the saved changes to the Life Sciences Cloud Mobile app.

#### See Also

- [Customize the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_configure_customer_engagement_mobile_app_admin_console.htm&release=264.0.0&type=5 "Help your field teams manage their daily tasks efficiently using the Life Sciences Cloud Mobile app. Configure object metadata cache settings, application settings, profile-based configurations, and UI customizations to control data access, feature behavior, and the overall mobile app experience for your organization.")
- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")