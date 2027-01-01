---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: add08f2867d87447b4fc7f88bc5a9d682fb840192696dc862f49a3ac5b98fc81
title: Considerations for Calendars Created from a Salesforce Object in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/calendar_create_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.calendar_create_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78a5261407aadd2b44f295f8847476d689128df71277fbd08336e6420fb732a8
description: Considerations for calendars created from a Salesforce object include support for list view filtering, a limit on the number of items that can be displayed, no support for subscribing to calendars, and support for standard objects.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Calendars Created from a Salesforce Object in Lightning Experience

Considerations for calendars created from a Salesforce object include support for list view filtering, a limit on the number of items that can be displayed, no support for subscribing to calendars, and support for standard objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

List View Filtering

For calendars created from other objects, list views with the scope My and All are supported, but list views with the scope My Team are not.

Calendar Item Limit

Depending on your customization options, you can view up to 150 or up to 500 calendar items total in the day, week, or month view, including Salesforce events and the items on calendars you create. Suppose that you select a calendar containing enough items to push the total past the limit in that view. Lightning Experience displays an alert and hides items on other calendars.

Subscribing to Calendars

You can’t subscribe to calendars that other people create. Each calendar can be accessed only by the person who created it.

Standard Objects Supported

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>Account</p>
                <p>Asset</p>
                <p>Campaign</p>
                <p>Case</p>
                <p>Contact</p>
                <p>Contract</p>
                <p style="margin-bottom:0;">Email</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>Endorsement</p>
                <p>Event</p>
                <p>Holiday</p>
                <p>Idea</p>
                <p>Lead</p>
                <p>Opportunity</p>
                <p style="margin-bottom:0;">Order</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>Partner</p>
                <p>Price Book</p>
                <p>Product</p>
                <p>Report</p>
                <p>Skill</p>
                <p>Skill User</p>
                <p style="margin-bottom:0;">Social Persona</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>Social Post</p>
                <p>Solution</p>
                <p>Task</p>
                <p>Topic</p>
                <p>User</p>
                <p>User Provisioning Request</p>
                <p style="margin-bottom:0;">Work Order</p>
              </td>

            </tr>
          </tbody>
        </table>

For more information, see [Activities: Events and Calendars](https://help.salesforce.com/articleView?id=activities_events_calendars_only.htm&language=en_US) in What’s Not in Lightning Experience.

#### See Also

- [Create an Object Calendar in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.calendar_create.htm&release=264.0.0&type=5 "Here’s how to create a calendar based on a standard or custom object in Salesforce.")