---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe95d59f064cf01e62583098938929d5f682dfba219ce7f834a03b951cd9ed26
title: App Alerts Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_explore.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_explore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3522dae25fc573a82a00d6866365ae26315e067c4b45fa2a2be421db21a3d9c
description: Use App Alerts to create notifications, define how and when they appear, and deliver them to the correct users. App Alerts centralizes all alerts in one place and helps users to take immediate action. The alerts appear directly within the Life Sciences Commercial app and Life Sciences Cloud Mobile app, keeping users informed without disrupting their workflow.
products:
  - Life Sciences
release: "264"
---
# App Alerts Overview

Use App Alerts to create notifications, define how and when they appear, and deliver them to the correct users. App Alerts centralizes all alerts in one place and helps users to take immediate action. The alerts appear directly within the Life Sciences Commercial app and Life Sciences Cloud Mobile app, keeping users informed without disrupting their workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Types of Alerts

All alerts share a common framework but they’re categorized by where they appear and who they target. The two main categories are:

- App Alerts: Versatile notifications that are delivered via the global notification bell or specific tabs. They use territory targeting to ensure that the right messages reach the right regional teams.
- Record Alerts: Contextual notifications that are delivered via the notification bell icon. They appear directly on a record page to provide immediate, relevant insights while a user is actively working on that specific data point.

Both app alerts and record alerts are further categorized by their purpose into Notifications, Recommendations, and Guided actions. App alert has an additional subtype called Announcements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.007246376811594%">
          <col style="width:29.71014492753623%">
          <col style="width:20.28985507246377%">
          <col style="width:26.992753623188403%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Where It Appears</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Example</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Notification</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Used for general alerts or informational updates. Notifications surface
              relevant updates without elevating them to the level of recommendations.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Web and Mobile: Alerts tab</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>New Safety Update for Immunexis</strong></p>
              <p>The Medical Affairs team has released updated prescribing guidance for Immunexis
                in patients 65+. Review before your next healthcare professional visit.</p>
              <p style="margin-bottom:0;">Actions: View Updated Prescribing Information; Open Safety Summary</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Recommendation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Used to highlight important opportunities or suggested next steps.
              Recommendations are designed to stand out more than standard notifications and guide
              users toward meaningful engagement actions. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Web and Mobile: Recommendations tab</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Opportunity: Dr. Morita – Low Adoption of Immunexis</strong></p>
              <p>Dr. Morita has 15 eligible patients but prescribed Immunexis only twice in the
                past 60 days. Based on prescribing data, a follow-up discussion on Immunexis
                efficacy may be beneficial.</p>
              <p style="margin-bottom:0;">Actions: Create Visit; Send Email</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Guided Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Used to guide users through structured tasks or initiatives that should remain
              visible over time. Guided Actions often include multiple resources and deep links to
              support execution.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Web: Alerts tab</p>
              <p style="margin-bottom:0;">Mobile: Guided Action tab</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Q2 Launch Excellence Program – Immunexis Expansion</strong></p>
              <p>Corporate initiative to increase Immunexis adoption among Tier A
                cardiologists.</p>
              <p style="margin-bottom:0;">Actions: View Target HCP List; Launch Sales Aid; Review Objection Handling Guide;
                Update Assessment Task</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Announcement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Used for organization-wide communications, such as home office updates or
                internal announcements rather than territory-based delivery. Announcements appear
                on the home page for maximum visibility. </p>
              <p style="margin-bottom:0;">Announcements are delivered via App Alerts, not Record Alerts.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Web and Mobile: Announcements Lightning component on the home page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Q2 Sales Kickoff Announcement</strong></p>
              <p style="margin-bottom:0;"> Join the upcoming kickoff session to learn about the Immunexis expansion
                strategy and territory priorities for the next quarter.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Methods for Creating Alerts

You can create alerts for users in three ways, depending on your business needs.

- **Manual Creation**
    
    Create App Alert and Record Alert records to configure alerts. For more information, see [Create an Alert](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_alert.htm&type=5&language=en_US).
    
    To control alert visibility and ensure that alerts reach the correct users, map each alert to one or more territories by creating App Alert Territory records. These records determine the target users by territory and the specific time period during which the alert remains visible. For a user to see an alert, make sure the user’s active territory matches the one set in the App Alert Territory records.
    
    For more information about configuring visibility and sharing behavior, see [Share App Alerts](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_territories.htm&type=5&language=en_US).
- **Automated Creation**
    
    Automate alert delivery by triggering record alerts based on business logic or user activity. For example, configure rules by using Business Rules Engine to send alerts when an event status changes, or use Flow to deliver alerts automatically based on real-time context. See [Create Record Alerts Using Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.record_alerts_set_up_business_rules_engine.htm&language=en_US).
- **External System Integration**
    
    If you have critical information stored outside of Salesforce, use this method to surface that data as an alert. See [Show External System Record Alerts in Salesforce](https://help.salesforce.com/s/articleView?id=ind.record_alerts_show_alerts_external_system.htm&language=en_US).