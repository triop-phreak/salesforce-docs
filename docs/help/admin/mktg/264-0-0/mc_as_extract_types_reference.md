---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df3a68525246652b0d8dbc954e7f14df0162e0f2fc37b26f90fff1121991a0ed
title: Extract Outputs Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_extract_types_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_extract_types_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92e6b2cca26a73411a4626d1be256c895330821c2c4b807a893be3e2d1820d32
description: This table describes the outputs available for the Tracking Extract extract type.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Extract Outputs Reference

This table describes the outputs available for the Tracking Extract extract type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Extract types must be provisioned for your account. Contact your Marketing Cloud representative for more information.

Data extracts with Include options selected provide that data within one of the compressed files produced by the activity. For example, if you create an extract that includes Extract Clicks, then select **Include Unique Clicks**, the unique clicks data appears in the Clicks file produced by the process. The activity does not produce a separate file labeled Unique Clicks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Each extract output type produces a single file within the zipped file. Each data extract labeled Include appears within an extract file within the zipped file.

 
| Tracking Extract Output | Description |
| --- | --- |
| Extract Attributes | Contains the attributes associated with subscribers in an account. The system only outputs data for subscribers who received one of these events over the specified extract range: Bounce, Click, Forward To A Friend, Open, Send, Survey, Unsubscribe. |
| ExtractBounces | Shows all hard and soft bounces occurring within a specified date range. The events in this report can relate to all sends for subscribers on a list, or to a particular send. |
| ExtractClickImpressions | Shows all of instances of link clicks in an email occurring within the specified date range. The file also includes the impression region name associated with the click event. The events in this report can relate to all sends for subscribers on a list, or to a particular send. |
| ExtractClicks | Shows all instances of a link in an email being clicked occurring within the specified date range. The events in this report can relate to all sends for subscribers on a list, or to a particular send. |
| ExtractConversions | Contains a row for each conversion event associated to a subscriber related to an email send job. |
| ExtractListMembershipChanges | Includes rows that contain information on the subscriber, list, and status data change for every event. |
| ExtractLists | Contains rows including name, description, and other information for a unique list. |
| ExtractNotSent | Contains information on send jobs and messages that were not sent. |
| ExtractOpens | Shows instances of an HTML email being opened that occurred during the date range. The open events in this report can relate to all sends for subscribers on a list, or to a particular send. |
| ExtractSendJobImpressions | Shows all impression tracking information from sendswith logged activity for the extract timeframe. This list reflects only jobs that have already processed. Sends scheduled for the future do not appear in this list. |
| Extract SendJobs | Shows all sends that have activity logged against them for the extract timeframe. Only jobs that have already processed are included. Sends scheduled for the future do not appear in this list. |
| Extract Sent | Shows instances of an email being sent occurring during a specified date range. The send events in this report can relate to all sends for subscribers on a list, or to a particular send. |
| Extract SentImpression | Shows instances of an email being sent occurring during a specified date range. The file also includes the impression region name associated with the click event. The send events in this report can relate to all sends for subscribers on a list, or to a particular send. |
| Extract Spam Complaints | Shows subscriber, list, and domain data, including sendID and date, for subscribers who received an email and report it as spam. |
| Extract StatusChanges | Shows instances of change in a subscriber's status. |
| Extract Subscribers | Contains subscribers with a tracking event occurring during a specified data range. |
| Extract SurveyResponses | Contains information on responses to surveys included in email sends. |
| Extract Unsubs | Includes information on unsubscriptions during a specified date range. The unsubscribe events in this report can relate to all sends for subscribers on a list, or to a particular send. |

These tracking extract options are available in addition to each tracking extract's output. Data extracts with Include options selected provide that data within one of the compressed files produced by the activity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5974e239">"Includes" Option</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5974e242">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include All Subscribers</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include all subscribers in the Subscribers file of the tracking
            extract. If unchecked, the extract only includes subscribers with
            activity corresponding to the events you select to include in the
            extract. </td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include GEO</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">
            <p>Include geolocation data </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If you purchased a Sender
                  Authentication Package (SAP) through Salesforce, your Marketing
                  Cloud org doesn't populate geolocation data.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include Milliseconds</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include timestamps that display time up to the millisecond</td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include Unique Clicks</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Includes a count of the first time a single subscriber clicks any
            link in an email. If the same subscriber returns to the email and clicks
            again, that does not count as a unique click. Include Unique Clicks
            measures how many people clicked within the email as opposed to how many
            total clicks occurred. </td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include Unique Opens</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Includes a count of the first time a single subscriber opens an
            email, measuring how many unique subscribers opened the email.</td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include User Agent Information</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include user agent data related to the open or click to see, for
            example, Operating System, Email Client, Browser, or Device
            information.</td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include All List Members</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include all list members in the tracking extract. If unselected, the
            extract only includes list members with activity during the specified
            time. </td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include Campaign ID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include the Campaign ID of the campaign each subscriber is part
            of.</td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include Inferred Opens</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include all inferred opens, or clicks an email without a recorded
            open. If unselected, the extract only includes specific opens where the
            email was clicked and rendered. </td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include Test Sends</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include test sends in send totals.</td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include Unique For URL Clicks</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include a count of the first time each link within an email is
            clicked. If there are three separate URLs included in the email, a
            single subscriber could have up to three separate unique clicks. </td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Include Unsub Reason</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Include the user-specified Unsubscribe Reason, including custom
            Unsubscribe Reasons if applicable.</td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Quote Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Surround all text with double quotation marks. This parameter
            replaces existing double quotes in the tracking extract with two single
            quotation marks.</td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Unicode Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Save the extract in UTF-16 format instead of ASCII.</td>

        </tr>
        <tr class="">
          <td data-label="&quot;Includes&quot; Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e239 ">Use Local TZ in Query</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5974e242 ">Show timestamps in the output file in the local timezone.</td>

        </tr>
      </tbody>
    </table>