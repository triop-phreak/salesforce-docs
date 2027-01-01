---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c4d37ebabb07be09bf311a6be955d758f9697c329424c942bf6502ae9b31415
title: Configure an Accounts List for Life Sciences Customer Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_lists_filters_configure_columns_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_configure_columns_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afc7b77a8e30ac483515eb4b4ac4613ecb2bac12ea9bab5affde5f24ad6fab5d
description: Define the fields and column structure for an accounts list. Set up sorting and filters to help users find and manage the accounts they need.
products:
  - Life Sciences
release: "264"
---
# Configure an Accounts List for Life Sciences Customer Engagement

Define the fields and column structure for an accounts list. Set up sorting and filters to help users find and manage the accounts they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Life Sciences Cloud for Customer Engagement Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93097e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93097e66 ">To configure lists and filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93097e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Create a field set for each filter object containing only the fields that users can filter by. See [Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US).
- Configure your provider activity measure types so that they’re available to select for the Activity Plan field column. See [Set Goal Measures for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measures.htm&release=264.0.0&type=5 "Refine your account-level goals by setting measurable targets for each distinct type of sales activity. Assign a value to each activity by choosing between a simple target count or a weighted model that values some interactions more than others. Build a complete performance framework that connects the high-level strategic plan to the specific, daily tasks your sales representatives perform.").

This visit information comes from the Provider Account Territory Info (PATI) record. On the web, last visit and next visit details are read-only and users can't click them.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Lists & Filters**, and then select **Accounts List**.
3. Click **New**, and enter the configuration details.
    1. Select the profile to apply to the account list configuration.
    2. Select the type of list that you want to create.
        
        - Select **Default** to show the aligned account list and mobile advanced search.
        - Select **Search** to show the web-only All Accounts list.
        - Select **Static** to show static lists, including routines.
    3. Select the account record type.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
        
        Important For consistent web and mobile account list column display, select one approach: leave **Profile** and **Record Type** blank for all configurations (org-wide), or specify both fields for all profile and record type combinations your users need. Incomplete combinations can cause inconsistent column display across web and mobile.
    4. In columns 2 through 5, enter the field API names in `ChildRelationshipName.FieldAPIName` format.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
        
        Tip To view the ChildRelationshipName of an object, go to its object management settings, and then go to Field & Relationships. Select the field that has a Master-Detail lookup to Account. Under Field Information, find the child relationship name.
        
        If you don't provide an object name, it’s assumed that the field belongs to the Account object. For example, `PersonEmail` queries from the Account object, but `ContactPointAddresses.Name` queries from the ContactPointAddress object.
        
        The first column is for the account’s preferred address and can’t be changed. If the preferred address isn’t available, the column shows the primary address instead.
        
        When entering field API names:
        
        - Use field API names from the `Account`, `HealthcareProvider`, `ContactPointAddress`, or `ProviderAcctTerritoryInfo` objects.
        - Use `ContactPointPhone`, `ContactPointEmail`, `ContactPointSocial`, `HealthcareProviderNpi`, or `HealthcareProviderSpecialty` for denormalized fields in the healthcare provider object.
        - Omit the object name prefix to query the `Account` object by default.
        - Enter multilevel queries to find related records, such as `ProviderAcctTerritoryInfo.NextProviderVisit.ShippingAddress.Id`.
        - The list shows only the two most recently created records for denormalized fields on mobile, and the three most recently created records on the web. More values appear in a +N counter.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note If no configuration exists for a list type, then the web shows only Account Name and Address, while mobile shows more default columns: Last Provider Visit, Target Value, Activity Plan, and Specialty. Create configurations for all list types for consistent display across platforms.
    5. To override the second column with the previous and next visit details, select the override option. This visit information comes from the Provider Account Territory Info (PATI) record.
        
        - To show previous and next visit information in account lists, turn on the `ProviderVisitChangedEvent` trigger handler.
        - To show the next visit information, add this WHERE condition to the Provider Account Territory Info (PATI) object using SOQL: `Territory2.Id = '{USER.TERRITORYID}'`
    6. From the dropdown, select an option to override the fifth column in the list view with the Activity Plan field.
    7. Select how to sort the column fields.
        
        The default fields for sorting are First Name, Last Name, Full Name, Address, State or Province, City, Zip or Postal Code, Next Provider Visit Date, Last Provider Visit Date, and Specialty.
    8. To activate the configuration, select **Is Active**.
4. Save your changes.