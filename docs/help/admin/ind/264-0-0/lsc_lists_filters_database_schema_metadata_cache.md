---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffd331498178eefc1211b215b00df0b38fa86d30bcc9750d6e031b192ae4486b
title: Mobile App Configuration for Lists and Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_lists_filters_database_schema_metadata_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_database_schema_metadata_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d21786291bf1811838a42a16ad764a364a4fd1be425c3998a260d80156df301f
description: These metadata cache settings and account sync conditions support the Life Sciences Cloud mobile app lists and filters.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Lists and Filters

These metadata cache settings and account sync conditions support the Life Sciences Cloud mobile app lists and filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86759e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86759e64 ">To configure lists and filters:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86759e64 ">Life Sciences Commercial Admin</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure that object sharing rules for Life Science Metadata Categories are configured correctly. See [Create Life Science Metadata Object Sharing Rules.](https://help.salesforce.com/s/articleView?id=ind.lsc_create_life_science_metadata_object_sharing_rules.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note CareSpecialty must be configured for sync in the org for address-based sorting (e.g., City, State, Zip, Address Line) to work in the Life Sciences Cloud Mobile app. These are Health Cloud standard objects required by the view\_account\_address local SQL view. If not configured for sync, sorting accounts by address fields will display No records to display.

## Account Sync Conditions

To sync only territory-aligned accounts to the mobile device so that they appear in the mobile app's All Accounts list, use this SOQL condition in the account mobile database schema.

```
Id IN (SELECT AccountId FROM ProviderAcctTerritoryInfo WHERE IsAvailableOffline = true AND Territory2.Id = '{USER.TERRITORYID}')
```

For instructions on adding this condition, see [Create SOQL Filter Condition Using Simple Editor](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_soql_simple_editor.htm&release=264.0.0&type=5 "Use the Simple Editor to build basic SOQL filter conditions for object data. The Simple Editor guides you through assembling condition logic and supports dynamic variables.").

## Metadata Cache for Lists and Filters

Configure and validate the object metadata cache settings for these objects, and assign them to the appropriate profiles. After you configure the settings, generate a metadata cache to provide the mobile app with the latest definitions, including the schema changes for supported objects.

 
| Object | Type |
| --- | --- |
| LifeSciAccountListColumn | Data |
| LifeSciAccountListMember | Data |
| LifeSciAcctListFilterCrit | Data |
| LifeScienceAccountList | Data |
| LifeScienceAccountListObject | Data |
| Report | Data |
| Folder | Data |
| TerritoryAccountScore | Data |
| Account | Data |
| HealthcareProvider | Data |
| HealthcareProviderSpecialty | Data |
| HealthcareProviderNpi | Data |
| ContactPointAddress | Data |
| BusinessLicense | Data |
| ProviderAcctTerritoryInfo | Data |
| ProviderAcctProductInfo | Data |
| ContactPointBestContactTime | Data |
| ActivityPlan | Data |
| ProviderActivityGoalMeasure | Data |
| ProviderActivityGoal | Data |