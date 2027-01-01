---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36d5a45c54995732586a5c75b083d9c708535251b8396c671f6a0fadc05bffb8
title: Configure Quick Actions for Medical Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_quick_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_quick_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af0d7ede5ce64bbb4157f73a0dbc172704eb4646a8b9914dcb4ad9641054ca3f
description: Give your users the ability to capture and manage Medical Insights directly from the Home, Account, and Visit pages. These quick actions help your users access the Medical Insights page, reducing navigation time and improving productivity.
products:
  - Life Sciences
release: "264"
---
# Configure Quick Actions for Medical Insights

Give your users the ability to capture and manage Medical Insights directly from the Home, Account, and Visit pages. These quick actions help your users access the Medical Insights page, reducing navigation time and improving productivity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152115e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152115e68 ">To manage insights quick actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152115e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. In the Life Sciences Customer Engagement Setup, select **Quick and Custom Action Administration** and then select **Quick Actions**.
4. To create a quick action, click **New** and fill in the details.
5. Enter a label and name for the quick action.
    
    For example, Capture Medical Insight.
6. For Action Name, select Create Medical Insights.
7. For Sort Order, enter a suitable number to manage the display order of quick actions.
8. To restrict this specific action to the mobile app, select **Mobile Only**.
9. Select the profiles you want to add.
    
    For example, System Administrator or Field Sales Representative.
10. Save your changes.
11. Similarly, create a Quick Action for the Account Record Page and Visit SPA Page.
    
    This quick action enables users to capture insights contextually from an Account record or the custom Visit Engagement page. Repeat the steps 3–11 using these values.
    
    - Location: Search
    - SObject: Account
12. Similarly, create a Quick Action for the Visit Record Page.
    
    Repeat the steps 3–11 using these values.
    
    - Location: Visit
    - SObject: Visit