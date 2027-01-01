---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f44d08b0c599055dcff2acbc01b8b64d0a30ed392ac14571c6880ee322aa9198
title: Set Up Data Change Request by User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6895ed3c87cd753f835ae29e6b7fda3c2718ce920d0de40a9acf35496a75242d
description: Control how you govern data updates for various objects in Life Sciences Cloud for Customer Engagement. Specify whether changes apply immediately or require review before finalization. This setup makes sure that data updates comply with your organization’s review policies and support profile-specific handling of data changes.
products:
  - Life Sciences
release: "264"
---
# Set Up Data Change Request by User Profile

Control how you govern data updates for various objects in Life Sciences Cloud for Customer Engagement. Specify whether changes apply immediately or require review before finalization. This setup makes sure that data updates comply with your organization’s review policies and support profile-specific handling of data changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139352e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139352e66 ">To set up and configure Data Change Request features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139352e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Data Change Request is supported for these objects: Account, HealthcareProvider, HealthcareProviderSpecialty, HealthcareProviderNPI, ContactPointAddress, ContactPointPhone, ContactPointSocial, ContactPointEmail, BusinessLicense, and ProviderAffiliation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To grant edit access to non-system admin users, explicitly assign the Customize Application and Modify All Data user permissions. Also, Data Change Request triggers don't fire for users assigned the Salesforce Integration license.

- Create object metadata cache configuration for LifeSciDataChgDefMngFld object. Add one record per field or multiple records for the same field when you require different configurations. See [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&language=en_US).
- Create records for UserAdditionalInfo object for the authenticated user with preferred country and available country sets. In addition, create associated LifeSciCountry records. Create these records through Apex or Tooling API. See [Create a record](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_sobject_create.htm).

1. From the App Launcher, find and select **Admin Console**.
2. Select the Account Management tile.
3. In the left navigation pane, select **Data Change Request**.
4. To activate the Account object and its related Data Change Request object, turn on **Object Status**.
5. In the Profile Settings section, select a default behavior from the **Default Settings** dropdown to determine when the changes reflect across the web and the iPad.
    
    If you select Apply changes immediately, the changes reflect immediately on the iPad. The iPad users can see the changes made on the web only after the app's next sync.
    
    - Don’t apply changes immediately: Sends DCR for approval first on the web. Changes appear on the iPad after approval on the next sync.
    - Apply changes to each field individually: Applies all the changes on the iPad immediately. Creates a data change request for review. If the authorizer later rejects the changes, the updates revert on the next sync.
    - Apply changes immediately: Applies changes at the field level. Controls how changes are applied to each field. On the web, if the changes are rejected then the changes revert on the iPad on the next sync.
6. To apply the selected default behavior, turn on **Active**.
7. Configure different behaviors for specific profiles.
    1. In the Profile section, click **Add**.
    2. Select a profile.
        
        For example, select **System Administrator**.
    3. Select the field update type for the profile.
    4. To apply the rule, turn on **Active**.
8. Save your changes.
9. Similarly, set up Data Change Request for the other objects.