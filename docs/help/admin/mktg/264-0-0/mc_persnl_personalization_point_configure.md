---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95ba44a2bb0c80652d34a09a1b7110dcc01cfcab9b1b915a1b70c62eba96a48c
title: Configure a Personalization Point
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_persnl_personalization_point_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ba07027b9392d2947f14c66948c641bbb50e914ead9ecbcbf79d62c573464a4
description: When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure a Personalization Point

When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11028e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11028e43 ">To configure <span>personalization points</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11028e43 ">Change and Edit Personalization Points </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select Personalization Points.
2. Click **New**.
3. Choose how you want to get started.
    - To create the personalization point from scratch, select **Manual Setup** and click **Next**.
    - To import a personalization point from an installed data kit, select **Use a Data Kit** and click **Next**.
4. For the Manual Setup configuration method:
    1. Select the data space that you want the personalization point to use.
    2. Select the profile data graph for determining which profiles are eligible to receive personalized content.
        
        The menu shows only the profile data graphs contained in the selected data space.
        
        The profile data graph you choose impacts how you configure experiment cohorts and decisions. For more information about the impact of profile data graphs on Personalization Points, see [Profile Data Graphs in Personalization Points](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_profile_data_graphs.htm&release=264.0.0&type=5 "Whether you select a standard or real-time profile data graph for your personalization point impacts how Salesforce Personalization processes personalization requests.").
    3. Enter a name for the personalization point and an optional description.
        
        The API name is auto-generated.
    4. Select the type of personalization that you want the personalization point to provide. Making a selection activates the Personalization Content Schema menu. Selecting the **Recommendations** option shows and enables the **Maximum Number of Recommendations to Return** property.
    5. (Optional) Change the maximum number of recommendations to return.
    6. Select a personalization content schema.
        
        The menu shows only the schemas that use a format consistent with the selected personalization type.
    7. (Optional) For added security when using Data 360 authenticated server-to-server real-time data capture, select the **Authentication Required** checkbox.
        
        Enabling this setting requires that the personalization point use only authenticated endpoints when sending real-time events to and requesting authenticated recommendations from Data 360.
5. For the Use a Data Kit configuration method:
    
    1. Select a data space.
    2. Search for or select a data kit to view its contents.
    3. Select the personalization point to import.
    4. Click **Next**.
    5. (Optional) Change the personalization point name and description.
    6. (Optional) Change the maximum number of recommendations to return if this is a personalization type for recommending content.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note Only unmanaged data kits are available for this configuration method. If no unmanaged data kits contain the object, create it manually.
6. To save the personalization point without adding personalization decisions, click **Save**.
    
    You can add decisions at any time.
7. To add personalization decisions, click **Save & Add Personalization Decisions**.
    
    See [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.") for details.

#### See Also

- [Personalization Point Considerations](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_considerations.htm&release=264.0.0&type=5 "When configuring a personalization point, keep these considerations in mind.")
- [Using Content Schemas](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_using.htm&release=264.0.0&type=5 "Personalization content schemas (previously called response templates) are required when configuring personalization points, personalization campaigns, and personalization decisions. A content schema defines the configuration options available to marketers when they’re building a personalization decision. The content schema also ensures that all decision responses for a given personalization point or campaign return data in the same format.")
- [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.")
- [Create a Targeting Rule](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_targeting_rules_create.htm&release=264.0.0&type=5 "A targeting rule determines who's eligible for a personalization decision and which personalized content to return.")