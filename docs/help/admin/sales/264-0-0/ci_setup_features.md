---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98f5e52a80c7331298d388e1129b155f1a583834da006cd4614fdbc3f43e7b73
title: Turn on Additional Features for Einstein Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_setup_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_setup_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50c5045393f821a050117b4081d24e4701df374bcd662632c54b6407d50f4da6
description: Turn on opportunity matching and reporting features from Setup.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn on Additional Features for Einstein Conversation Insights

Turn on opportunity matching and reporting features from Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176797e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176797e82 ">To enable Einstein Conversation Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176797e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

These features aren’t required to use Einstein Conversation Insights. Turn them on if they’re appropriate for your business.

1. From Setup, enter Einstein Conversation Insights in the Quick Find box, and then select **General Settings**.
2. Turn on Optimal Speaker Separation to help with the creation of transcripts and call insights. Many ECI features rely on the availability of separate speaker tracks, so we recommend that all orgs enable the feature. After the feature is enabled, ECI users then receive individual banners prompting them to enable the feature.
3. Turn on related record matching to automatically match related records to voice and video calls.
4. Turn on insights reports and conversation-related measures for enablement.
    
    Starting in Summer ’25, Einstein Activity Capture (EAC) Activity 360 Reporting and Activity Metrics aren’t available in Einstein Conversation Insights (ECI) unless previously set up. If you’re already using data from Activity 360 Reporting and Activity Metrics in ECI, such as Unified Activity Insights and any related reports, you can continue to do so until these EAC reporting tools are retired. See [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).
    
    This setting turns on reporting features for conversation insights measures. It also allows you to embed voice and video measures into Enablement programs. This setting isn’t currently available to orgs with over 10,000 users.
    
    Access out-of-the-box reports from the Einstein Conversation Insights Reports folder.
    
    Einstein Conversation Insights Reports  
    | Report Name | Description |
    | --- | --- |
    | Avg Talk-to-Listen Ratio for Sales Rep | Voice Calls with Rep's Talk to Listen Ratio |
    | Opportunities with Competitor Keywords | Opportunities with Competitor mentions |
    | Opportunities with Voice Call Insights | Team's Opportunities with voice calls with Insights |
    | Opportunities with Video Calls Insights | Opportunities with Videos with Insights |
    | Deal Risks due to Objections | Deal Risks due to Objections mentioned |
    | Video Calls with Contact Participants | Video Calls with Contact Participants |
    | Voice and Video Calls with Comments | Voice and Video Calls with Comments |
    | Voice and Video Calls Without Comments | Calls without comments that are candidates for coaching |
    
    Users can also access a related dashboard.
    
    ![Einstein Conversation Insights dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/call_coaching/ci_dashboard.png)
5. Turn on the manual transcript upload feature. To use this feature, users must be authenticated with at least one of these vendors—Zoom, Microsoft Teams, or Google Meet.
6. Set the frequency for call highlights emails. These may include coaching recommendations and call insights based on significant keywords. Emails are sent if there were at least 3 processed calls in the previous time period.
7. Turn on Einstein for Sales features. These features require the Einstein for Sales add-on and some also require Data 360. From Setup, enter **Einstein for Sales** and follow the steps described.
    
    - [Add Call Summaries.](https://help.salesforce.com/s/articleView?id=sales.eci_summary_page_layout.htm&language=en_US)
    - [Add Call Explorer.](https://help.salesforce.com/s/articleView?id=sales.eci_add_call_explorer.htm&language=en_US)
    - [Turn on Sales Signals.](https://help.salesforce.com/s/articleView?id=sales.eci_add_signals.htm&language=en_US)
    - [Turn on Conversation Search.](https://help.salesforce.com/s/articleView?id=sales.eci_add_conv_search.htm&language=en_US)