---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eff359143b7d49004d04ed0dc6bcf9b7ec802f41f81775c554641d31e2224e6
title: Create Audiences for Your Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_recs_audience.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_recs_audience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d4780af997e04c589a32060e30b6e63a7876e98c9418a6f383b48915ba040f3
description: Create audiences of new members or use the API to manage customized lists of audience members for your custom recommendations.
products:
  - Experiences
release: "264"
---
# Create Audiences for Your Recommendations

Create audiences of new members or use the API to manage customized lists of audience members for your custom recommendations.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Recommendation audiences and personalization audiences are different features. For a more updated content targeting experience, we suggest using [CMS collections](https://help.salesforce.com/articleView?id=community_managed_content_collections.htm&type=5&language=en_US) and [personalization audiences](https://help.salesforce.com/articleView?id=community_builder_page_visibilty_overview.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50.495049504950494%">
          <col style="width:49.504950495049506%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51472e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51472e87 ">To access Experience Workspaces or Experience Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51472e87 ">
              <p>Manage Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Experience Workspaces, select **Content Management** | **Recommendations** | **Audiences**.
2. Click **New**.
3. Complete the following fields.
    
    - Name—Enter a name for the audience.
    - Audience Type
        - Select **New Members** to create an audience based on how long users have been site members.
            
            Enter the number of days since registration for audience members.
        - Select **Custom List** to create an audience based on any criteria you want.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
            
            Note You can’t manage audience membership for custom lists through the UI. Add and remove members through the API.
4. Click **Save**.

Audiences you create appear in the Audience drop-down list when you create a recommendation.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip To remove an audience, click the audience name. At the bottom of the audience details, click **Delete**. If you remove an audience that is associated with a recommendation, the recommendation is disabled and the audience is set to the default (All site members).

#### See Also

- [_Connect REST API Developer Guide_: Custom Recommendation Audience Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_recommendation_audiences.htm)
- [_Apex Reference Guide_: Recommendations Class](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_ConnectAPI_Recommendations_static_methods.htm#apex_ConnectAPI_Recommendations_static_methods)