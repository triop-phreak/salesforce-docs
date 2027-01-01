---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2e869f43fbb4bfda2af839fffc4545ecb36c39b0e4ac3b108949f00319ecf2c
title: Configure Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_configure_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_configure_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df04bee8823b597039c1caddec122ce51a29cca686ce4c4e5b5c2fea55d96f9c
description: After your data is correctly configured in Data 360, set up the necessary components in Salesforce Personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Personalization

After your data is correctly configured in Data 360, set up the necessary components in Salesforce Personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38462e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38462e43 ">
              <ul>
                <li>To create engagement signals</li>

                <li>To create recommenders</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38462e43 ">Personalization Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Create an engagement signal based on Web Search Engagement DMO so that the recommender knows to use the Search Query data to understand user intent. For more information, see [Configure an Engagement Signal](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_configure.htm&release=264.0.0&type=5 "Engagement signals are configured using a primary engagement data model object (DMO). You then use mapped DMO fields to identify and track individual and account-level engagements.").
    - Select Web Search Engagement as the Data Model Object.
    - Leave the Catalog id field empty.
2. Create a custom objective-based recommender that uses the newly created engagement signal. For more information, see [Configure an Objective-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_objective_based.htm&release=264.0.0&type=5 "Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs.").
    
    When configuring the custom objective, ensure that you select the newly created engagement signal in the engagement signal selection field, in addition to any others you wish to use.
3. Assign your new recommender to a personalization point through a personalization decision to make it accessible to your agent. For more information, see [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.").