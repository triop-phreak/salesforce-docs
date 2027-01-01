---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e78ccd77e43f15a73fdbc40809eb2825b5e924b4be05f343ac5f7ddcb59dfb8
title: Deploy a Preconfigured Personalization Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_use_case_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_use_case_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a61145182df904fffe51a1560349531beea92437b412c364bc0332d19667b18
description: Deploy a recommender-based use case that generates personalized, targeted recommendations for individuals to advance a specific business-related goal. The use case setup process currently supports two predefined use cases–Maximize Revenue and Maximize Clicks. These predefined objectives map and include certain Data 360 entities in your profile and item data graphs.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Deploy a Preconfigured Personalization Use Case

Deploy a recommender-based use case that generates personalized, targeted recommendations for individuals to advance a specific business-related goal. The use case setup process currently supports two predefined use cases–Maximize Revenue and Maximize Clicks. These predefined objectives map and include certain Data 360 entities in your profile and item data graphs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31376e37">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31376e37 ">To deploy a preconfigured use case:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31376e37 ">Personalization Intelligence Admin permission set</td>

          </tr>
        </tbody>
      </table>

To create and deploy a preconfigured use case:

1. In the org containing your Personalization install, click **Setup** and select **Personalization Setup**.
2. Under Personalization Setup Options, click the **Use Case Setup** tab.
3. In the Deploy Preconfigured Use Cases section, select a data space that you want to deploy the use case to and click **Select**.
4. In the Use Case Selection dialog, select the use case that you want to use and click **Next**.
    
    |  |  |
    | --- | --- |
    | Maximize Product Revenue | Returns recommendations intended to increase checkout frequency, increase cart value at checkout, or both. |
    | Maximize Article Clicks | Returns articles that are organized to maximize clicks based on current abd historical article interaction from machine learning. |
5. In the Use Case Verification and Setup dialog:
    1. Select a unified individual data model object (DMO) to base your real-time profile data graph on.
        
        The unified individual object enables identity resolution using match rules (for example, matching IDs, names, phone numbers, and so on) to consolidate individual data sources into a single record.
    2. Review the data model objects and DMO field mappings required for the use case deployment.
        
        The use case setup process automatically flags any required objects that are missing from the data stream and any unmapped object fields using a red X icon.
    3. To repair any missing or unmapped values, access the Behavioral Events data stream.
        
        When use case verification determines that all values are included and properly mapped, as indicated by green checkmark icons, the Deploy button becomes active.
6. Click **Deploy**.

After successfully deploying your use case, you must set up the personalization point with any decisions that you want to provide. See [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&language=en_US) for details

#### See Also

- [What to Know About Personalization Use Case Setup](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_use_case_wtk.htm&release=264.0.0&type=5 "The use case setup provides a one-time configuration and deployment of a Personalization use case to a data space. The setup process creates all assets necessary for a complete and functional Personalization use case.")
- [What the Use Case Setup Deploys](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_use_case_what_deployed.htm&release=264.0.0&type=5 "You can currently select from two different use cases to deploy – Maximize Revenue and Maximize Clicks. Each use case creates and deploys different assets.")