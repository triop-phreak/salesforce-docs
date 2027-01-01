---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb0ab50916896ee47aae4fe1ee1daa39b449c34c46f5fd10e850a879b6c7906e
title: Dimensions and Measurements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dimensions_and_measurements.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dimensions_and_measurements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c3e7dd9c34c0a5d321342f49d7681441e483cc54abe5326eba754370cce372e
description: Dimensions and measurements are included when viewing dashboards, pivot tables, and reports. Use categories to find the data that’s most relevant to you.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Dimensions and Measurements

Dimensions and measurements are included when viewing dashboards, pivot tables, and reports. Use categories to find the data that’s most relevant to you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

## Omni-Channel Dimensions and Measurements

The fields listed in this table refer only to the fields you see in Dashboards, Pivot Tables, and Reports. These fields are different from the ones you see when you use Queries in Intelligence Reports Advanced. For more information about the different fields in Queries, see [Queries Data View](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_queries_data.htm&release=264.0.0&type=5 "When querying your data in Intelligence Reports Advanced, there are many fields available. You can view the available data set fields in the Queries tab, in the Data Set tab in the left pane. Queries unify all the available fields into one Engagement Data table.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:20.491803278688526%">
          <col style="width:29.508196721311474%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e74">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e77">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e80">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e83">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31860e74 ">Time Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Event Date (Day, Week, Month) </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The date an event such as an open or click occurred.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Send Date (Day, Week, Month)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The date that the originating message was sent.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d31860e74 ">
              <p style="margin-bottom:0;">Enterprise or Business Unit</p>
            </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Business Unit</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The name of the business unit that sent the message.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Business Unit ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The ID of the business unit.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Enterprise ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The ID of the enterprise account.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31860e74 ">
              <p>Audience Attributes </p>
              <p style="margin-bottom:0;">(Not available for triggered mobile push messages,
                or in-app messages.)</p>
            </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Audience Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">
              <p>The name of the audience that the email or message was sent to.</p>
              <p style="margin-bottom:0;">Audience name refers
                to the Publication List for Journey sends.</p>
              <p style="margin-bottom:0;">Note: Only 1 audience is supported. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Audience Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The audience type: List or Data Extension.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d31860e74 ">
              <p>Journey Attributes </p>
              <p style="margin-bottom:0;">(Only available if you have Journey Builder
                enabled in your account.)</p>
            </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The unique identifier for the specific version of the journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">
              <p>The journey name.</p>
              <p style="margin-bottom:0;">For Push data, not all messages are assigned a journey
                name.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Version</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The journey version.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The journey status: Draft, Running, Paused, Finishing, or Stopped.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Activity Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The journey activity name.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Activity Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The journey activity type.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Description</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The journey description.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Created Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The date the journey was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Last Published Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The last date that the journey was published.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Journey Modified Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The last date that the journey was modified.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Contact Entry Mode</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">This mode dictates when the contact is eligible to enter a journey.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d31860e74 ">Campaign Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Campaign</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">
              <p>The Marketing Cloud Engagement campaign at the time of the send (if assigned).</p>
              <p style="margin-bottom:0;">Note:
                Only 1 campaign is supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Campaign ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The campaign’s internal ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Campaign Code</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The campaign’s code, as given by the user.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Campaign Start Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The campaign’s start date.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Campaign End Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The campaign’s end date.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e77 ">Campaign Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e80 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e83 ">The campaign’s status.</td>

          </tr>
        </tbody>
      </table>

## Email Dimensions and Measurements

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e438">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e441">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e444">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e447">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d31860e438 ">Email Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Job ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The unique identifier of the email sent. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Content Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email name at the time of send.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Send Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The name of the send definition used to send the email. (This data is currently
              partially available.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Subject</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email subject at the time of send.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email job status at the time of send.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Send Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>The type of message sent.</p>
              <ul>
                <li>Triggered – Anything that uses event-driven sending queues, such as SOAP
                  triggered sends and Transaction Journey and REST APIs.</li>
                <li>Standard – Includes batch-based sending, such as sending by a list or by a data
                  extension through Automation Studio or Email Studio.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Send Classification Type </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>This field represents the value selected in the CAN-SPAM Classification and can display
                either Commercial or Transactional values.</p>
              <p style="margin-bottom:0;">For more information about send classifications, see <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_classifications.htm&amp;language=en_US" target="_blank">Send Classifications in Marketing Cloud
                  Engagement</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Test Indicator</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">A flag that indicates the message was part of a test send.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Sender Address</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email sender’s address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Sender Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email sender’s name.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Sender IP</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>The IP address of the sent message. The IP address can be empty in cases where the
                email wasn’t sent successfully. </p>
              <p style="margin-bottom:0;">Note: From June 2022 and onwards, triggered emails are
                supported. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Pre-Header</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email preheader. A preheader is the text following the subject line when an email
              is previewed. A preheader is one of the first three items that a subscriber sees when
              viewing an email.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Domain</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email domain for the message that was sent, such as yahoo.com or
              gmail.com.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Country Code</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>The country code of the user who engaged with the email.</p>
              <ul>
                <li>Only available for the U.S.</li>
                <li>Not always available or accurate due to dependencies on mail proxy servers, VPNs, and
                  privacy controls.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e438 ">&nbsp;</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Region Code</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>The state of the user who engaged with the email. </p>
              <ul>
                <li>Only available for the U.S.</li>
                <li>Not always available or accurate.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d31860e438 ">
              <p>User Agent </p>
              <p style="margin-bottom:0;"><em>Disclaimer</em>: Salesforce doesn’t guarantee the
                accuracy or completeness of this data. Use as reference only.</p>
            </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Browser Model</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The browser model for the email that was sent, such as Firefox or Chrome. (Only
              available for opens and clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Browser Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The browser name for the email that was sent, such as Chrome 96 or Edge 96. (Only
              available for opens and clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Device Model</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The device model for the email that was sent. (Only available for opens and
              clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Device Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The device name for the email was sent. (Only available for opens and clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Client Model</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email client model for the email that was sent. For example, Outlook. (Only
              available for opens and clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Client Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The email client name for the email that was sent. For example, Outlook 2013. (Only
              available for opens and clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Device OS Model</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The operating system model used for the email that was sent. (Only available for opens
              and clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Device OS Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The operating system device name used for the email that was sent. (Only available for
              opens and clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Device Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">Type of device used, mobile, or desktop. (Only available for opens and
              clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Feature Phone</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">Indicates if a feature phone received the message. Feature phones are older-generation
              mobile phones and are mostly used in Japan. (Only available for opens and clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Link Alias</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The actual link that was clicked within the email. Only works for links that are
              assigned a link alias. (Only available for clicks.)</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d31860e438 ">Email Delivery </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Sends</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of emails sent. Includes successful and unsuccessful sends.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounces</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of blocks and hard and soft bounces received from the sender’s email
              address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounces Hard</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of hard bounces.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounces Soft </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of soft bounces.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounces Block </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of blocked bounces.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounces Technical</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of technical bounces.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounces Unknown</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of unknown bounces.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounces Unclassified </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of unclassified bounces. This is used when the bounce type is empty.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounce Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>The email bounce type:</p>
              <ul>
                <li>Block – Number of bounces resulting from a complaint, blocklist, content, URL block, or
                  authentication error. </li>
                <li>Hard – Number of bounces caused by an unknown domain or user, or syntax error. </li>
                <li>Soft – Number of bounces resulting from a full or temporarily inactive mailbox, or
                  temporary domain failure. </li>
                <li>Technical – Number of bounces caused by the server, data format, or network error. </li>
                <li>Unknown – Number of bounces that occurred for an unknown reason. </li>
              </ul>
              <p style="margin-bottom:0;">Note: Bounce rate can’t be attributed to a specific bounce type because sends aren’t
                attributed to a specific bounce type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Deliveries</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of emails delivered. Calculation: (Number of Sends) - (Number of
              Bounces).</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Delivery Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">Percentage of emails delivered. Calculation: (Number of sends) - (Number of Bounces) /
              (Number of Sends).</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Bounce Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">Percentage of emails that bounced. Calculation: (Number of Bounces) / (Number of
              Sends).</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d31860e438 ">Email Engagement </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Unique Opens </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>The number of opens by distinct subscribers. Any other attributes about unique opens
                show information relevant to the first open for that user.</p>
              <p style="margin-bottom:0;">Note: Sometimes this
                measurement doesn’t accurately reflect actual engagement. <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_jb_marketing_cloud_email_privacy.htm&amp;language=en_US" target="_blank">Tell me more.</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Total Opens</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The total number of emails opened. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Emails Unique Clicks </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>The number of clicks by distinct subscribers. Any other attributes about unique clicks
                show information relevant to the first click for that user.</p>
              <p style="margin-bottom:0;">Note: This measurement also
                includes unsubscribe clicks.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Total Clicks</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The total number of email clicks.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Unique Unsubscribes</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The total number of unique unsubscribes. Any other attributes about unique
              unsubscribes show information relevant to the first click for that user.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Total Unsubscribe</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The total number of users who unsubscribed. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Open Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>Percentage of email opens. Calculation: (Unique Opens) / (Deliveries).</p>
              <p style="margin-bottom:0;">Note:
                Sometimes this measurement doesn’t accurately reflect actual engagement. <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_jb_marketing_cloud_email_privacy.htm&amp;language=en_US" target="_blank">Tell me more.</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Click Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>Percentage of email clicks. </p>
              <p style="margin-bottom:0;">Calculation: (Unique Clicks) / (Delivered Emails)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Click-To-Open Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p>Percentage of email clicks to opens. Calculation: (Unique Clicks) / (Unique Opens)</p>
              <p style="margin-bottom:0;">Note: This measurement may not accurately reflect actual engagement. <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_jb_marketing_cloud_email_privacy.htm&amp;language=en_US" target="_blank">Tell me more.</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Unsubscribe Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">
              <p style="margin-bottom:0;">Percentage of email unsubscribes. Calculation: (Unique Subscribes) / (Delivered
                Emails)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Total Complaints</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The total number of complaints received by unique IPs. A complaint is logged when a
              subscriber flags the email as spam. Note: Most email providers don’t include this
              data.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Unique Complaints</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of complaints by distinct users. Note: Most email providers don’t include
              this data. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Studio Total Conversions</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of conversions an email has received by unique IPs. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Studio Unique Conversions</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The number of conversions by distinct users. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e441 ">Email Click Event Lag Days</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e444 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e447 ">The average time in days that passed between the click and send time. </td>

          </tr>
        </tbody>
      </table>

## Push Dimensions and Measurements

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1212">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1215">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1218">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1221">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d31860e1212 ">Push Notification Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Content Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">The name of the content used in the send.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Send Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">
              <p>The name of the send definition. </p>
              <p style="margin-bottom:0;">For Mobile Studio sends: the Message Name, for
                Transactional API sends: the DefinitionKey, for Journey Builder sends: the Activity
                Name.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Send Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">
              <p>The type of message sent:</p>
              <ul>
                <li>User-Initiated — The message was sent via Mobile Studio. </li>
                <li>API Triggered — The message was triggered via an API event. </li>
                <li>Automation Studio — The message was sent via Automation Studio. </li>
                <li>Journey — The message was sent via Journey Builder. </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Send ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">The unique identifier for the send definition, the Send Name. This is a separate
              identifier from the job ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Title</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">The title used in the message content that’s shown to the end user.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d31860e1212 ">Push Notification Delivery </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Sends</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">The number of push notifications sent per device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Bounces</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">The total number of messages rejected by Apple or Google. Bounces often occur as a
              result of invalid push tokens or invalid sending credentials.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Deliveries</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">The total number of messages accepted by Apple or Google.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Bounce Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">Percentage of messages rejected by Apple or Google. Calculation: (Bounces) /
              (Sends).</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Delivery Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">Percentage of messages accepted by Apple or Google. Calculation: (Deliveries) /
              (Sends).</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Not Sent</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">The sum of failures for sends.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31860e1212 ">Push Notification Engagement </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Opens</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">
              <p>The total number of messages opened.</p>
              <ul>
                <li>Push messages can only be opened one time per device.</li>

                <li>The timestamp for open events is according to the end user’s device.</li>

                <li>In some cases it can take a few days for an open event to be reported to Intelligence
                  Reports. Therefore, open events that occurred 21 days before the event reached
                  Intelligence Reports are omitted.</li>

                <li>The Push Message Summary <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_re_push_message_summary_report.htm&amp;language=en_US" target="_blank">Report</a> can show more opens than Intelligence Reports because it
                  doesn’t take duplicate opens into account.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1215 ">Push Open Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1218 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1221 ">Percentage of messages opened. Calculation: (Opens) / (Deliveries). Available for
              calculations at the device level.</td>

          </tr>
        </tbody>
      </table>

## In-App Dimensions and Measurements

In-app data is collected from the moment of provisioning, so historical data isn’t tracked. In some cases, events such as clicks or dismisses of sends that occurred before provisioning can appear in the data. In these situations, no send date is assigned to these events, and they’re filtered out of the dashboards.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1457">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1460">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1463">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1466">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d31860e1457 ">In-App Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Content Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The name of the content (from Content Builder) that was used within the send. For
              Journey Builder Sends, the Content Asset Name=In-App Content Name.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Send Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The name of the message for the marketer to reference. For Journey Builder Sends, the
              Journey Builder Activity Name=In-App Send Name.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Send Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">
              <p>The type of message sent: </p>
              <ul>
                <li>User-Initiated — The message was sent via Mobile Studio. </li>
                <li>API Triggered — The message was triggered via an API event.</li>
                <li>Automation Studio — The message was sent via Automation Studio. </li>
                <li>Journey — The message was sent via Journey Builder.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Send ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The unique identifier for the Send Name. This isn’t the job ID. For Journey Builder
              Sends, the MessageID=In-App Send ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Title</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The title used in the message content that’s shown to the end user.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Message Layout</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The layout of the in-app message: Banner, Full Page, and Modal.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Button ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">
              <p>The ID of the button.</p>
              <p style="margin-bottom:0;">Note: This is only relevant for clicks. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Button Label</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The label of the clicked button.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Dismiss Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">If a dismiss event occurred, this metric indicates the type. Possible values are
              AutoDismiss, ButtonClicked, or Closed.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d31860e1457 ">In-App Delivery Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Unique Sends</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The unique sum of sends successfully rendered (Successful Published); calculated at
              the Contact level.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Device Deliveries </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The number of downloads by devices. This number is typically higher than the number of
              Unique Sends. Sends are calculated by contact, this metric is calculated by device. The
              difference arises when contacts have more than one device.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Device Displays</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The total in-app displays per device. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Device Display Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The device display rate. Calculation: (Device Displays / Device Deliveries)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Device Button Clicks</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">Total button clicks across devices. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Device Button Click Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 "> The device button click rate. Calculation: (Device Button Clicks / Device Displays)
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Device Dismisses</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The total number of times the dismiss button was clicked across devices. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Device Dismiss Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The device dismiss rate. Calculation: (Device Dismisses / Device Displays)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1460 ">In-App Avg. Display Time</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1463 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1466 ">The average amount of time the in-app message was displayed. Calculation: (Total time
              in app / device displays) </td>

          </tr>
        </tbody>
      </table>

## WhatsApp Dimensions and Measurements

WhatsApp data is collected from the moment of provisioning, so historical data isn’t tracked. In some cases, events such as clicks or dismisses of sends that occurred before provisioning can appear in the data. In these situations, no send date is assigned to these events, and they’re filtered out of the dashboards.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1739">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1742">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1745">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31860e1748">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31860e1739 ">Time Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Event Date (Event Date, Event Month, Event Week, Event Quarter, Event Weekday, Event
              Year)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The actual date when this event occurred</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Send Date (Send Date, Send Month, Send Week, Send Quarter, Send Weekday, Send
              Year)</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The date the originating message was sent.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d31860e1739 ">Enterprise or Business Unit</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Business Unit</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 "> The name of the Marketing Cloud Engagement ID that sent the message. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Business Unit ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The ID of the Marketing Cloud Engagement ID. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Enterprise ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The ID of the enterprise account.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d31860e1739 "> Journey Attributes (Available only if you have Journey Builder enabled
              in your account.) </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The unique identifier for the specific version of the journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>The journey name. </p>
              <p style="margin-bottom:0;">Note: For Push data, not all messages are assigned a journey name.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Version</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The journey version. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The journey status: Draft, Running, Paused, Finishing, or Stopped.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Activity Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The journey activity name.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Activity Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 "> The journey activity type.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Description</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The journey description.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Created Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The date the journey was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Last Published Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The last date that the journey was published.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Journey Modified Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The last date that the journey was modified.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Contact Entry Mode</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">This mode dictates when the contact is eligible to enter a journey.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31860e1739 ">Audience Attributes (Not available for triggered mobile push messages, or
              in-app messages.) </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Audience Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>The audience name that the email or message was sent to. The audience name refers to
                the Publication List for Journey sends. </p>
              <p style="margin-bottom:0;">Note: Only 1 audience is supported. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Audience Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The audience type: List or Data Extension.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d31860e1739 "> Campaign Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Campaign</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>The Marketing Cloud Engagement campaign at the time of the send (if assigned).
              </p>
              <p style="margin-bottom:0;">Note: Only 1 campaign is supported. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Campaign ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The campaign’s internal ID. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Campaign Code</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The campaign’s code, as given by the user. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Campaign Start Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The campaign’s start date.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Campaign End Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The campaign’s end date.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">Campaign Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The campaign’s status.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d31860e1739 "> WhatsApp Attributes</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Activity Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>Name of WhatsApp message activity that was used for the send in the journey. </p>
              <p style="margin-bottom:0;">For
                Journey Builder Sends, the Content Asset Name=In-App Content Name. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Content ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The asset ID associated with the Send for every WhatsApp activity within a Journey.
              Available on Send type only. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Send Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The name of the message for the marketer to reference. For Journey Builder Sends, the
              Journey Builder Activity Name=In-App Send Name.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Send Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>The type of message sent:</p>
              <ul>
                <li>API Triggered—The message was triggered via an API event.</li>
                <li>Journey—The message was sent via Journey Builder.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Business Account</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">WhatsApp business account name.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Error Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 "> Error status description or error code</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Conversation Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>The category defined for the conversation, as follows: </p>
              <ul>
                <li>2 = Referral</li>
                <li>3 = Marketing</li>
                <li>4 = Utility</li>
                <li>5 = Authentication</li>

                <li>6 = Service</li>

                <li>8 = Meta Marketing Messages (MMLite)</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Country</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The 2-character ISO Locale of the Mobile Number (from the recipient address) in a
              given send.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31860e1739 ">Channel Attributes </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Channel ID</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">Phone number of the registered channel.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Channel Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Dimension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>The name used to send messages. </p>
              <p style="margin-bottom:0;">When multiple messages are sent to the same number.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d31860e1739 ">WhatsApp Delivery</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Sends</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>The number of messages sent.</p>
              <p style="margin-bottom:0;">A Customer sends messages to 1,000 unique contacts in a
                journey.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Deliveries </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>The number of messages with a Delivered Status from Meta. </p>
              <p style="margin-bottom:0;">940 messages delivered
                with a “Delivered status” received from META.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Delivery Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">WhatsApp Deliveries ÷ WhatsApp Sends</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Bounces</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">Sends - Deliveries</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Bounce Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">Bounces ÷ Sends</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Bounce—Not Sent</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>Rejected before delivered to the device. </p>
              <p style="margin-bottom:0;">10 messages were rejected or undelivered
                because 10 users didn’t have the WhatsApp app</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Bounce—Not Sent Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">WhatsApp Bounces—Not Sent ÷ WhatsApp Sends</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Bounce—Failures </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">The sum of messages with a Failed status from Meta. This measurement must be
              associated with the status reason.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Bounce—Failures Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">WhatsApp Bounce—Failures ÷ WhatsApp Sends</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31860e1739 ">WhatsApp Engagement </td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Opens</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">
              <p>No. of messages Seen or Read.</p>
              <p style="margin-bottom:0;">900 messages were opened or read with a “Read status”
                received from META</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1742 ">WhatsApp Open Rate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1745 ">Calculated Measurement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31860e1748 ">WhatsApp Opens ÷ WhatsApp Deliveries</td>

          </tr>
        </tbody>
      </table>