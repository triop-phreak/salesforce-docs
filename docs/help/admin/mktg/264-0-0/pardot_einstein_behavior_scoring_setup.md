---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fc9e5977dfb1f9053cba0f35fd896181edbd8da639d20e14653857fb50b4b71
title: Enable Einstein Behavior Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_behavior_scoring_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_behavior_scoring_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84c7783dd90d78e0ab5977fd6606f8d96c95d8746aa61f531c98da1774748e0e
description: To add behavior scores to lead and contact pages and list views in Salesforce, first enable Einstein Behavior Scoring for Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable Einstein Behavior Scoring

To add behavior scores to lead and contact pages and list views in Salesforce, first enable Einstein Behavior Scoring for Account Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17680e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17680e75 ">To turn on and expose Einstein for <span>Account Engagement</span> features in a Salesforce
              org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17680e75 "><span>Account Engagement Administrator role</span> with
              Sales Cloud User, Service Cloud User, or CRM User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17680e75 ">To view Einstein for <span>Account Engagement</span> features on Salesforce Lightning
              pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17680e75 ">Sales Cloud User, Service Cloud User, or CRM User permission set</td>

          </tr>
        </tbody>
      </table>

1. From Marketing Setup, in the Quick Find box, enter Einstein, and then select **Einstein Behavior Scoring**.
2. On the setup page, turn on the feature.
3. Add Einstein features to list views and pages.
    
    You can place Einstein data in these places.
    
    - Behavior Score column on Lead list view
    - Behavior Score column on Contact list view
    - Behavior Score card with insights on Lead Lightning pages.
    - Behavior Score card with insights on Contact Lightning pages.
    - Einstein Behavior Scoring dashboard in B2B Marketing Analytics, a CRM Analytics app.

To include Behavior Scoring only as criteria in workflow rules, Process Builder, Account Engagement automations, and Engagement Studio, complete steps 1 through 3 only. To see behavior scores in Account Engagement, assign the CRM User, Sales User, or Service User permission set to the connector user.

Other settings and licenses are required to use the optional Einstein Behavior Scoring dashboard in B2B Marketing Analytics.