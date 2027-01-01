---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1037eabfa8915bc1f74fe1aa1449fc99924fb495bfbf65d020c7514bf057cc63
title: Queries Data View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_queries_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_queries_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b5872ed7f679d3ef7f7395a8c838b485d98e8115545b28f18da9101449bda65
description: When querying your data in Intelligence Reports Advanced, there are many fields available. You can view the available data set fields in the Queries tab, in the Data Set tab in the left pane. Queries unify all the available fields into one Engagement Data table.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Queries Data View

When querying your data in Intelligence Reports Advanced, there are many fields available. You can view the available data set fields in the Queries tab, in the Data Set tab in the left pane. Queries unify all the available fields into one Engagement Data table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note The time zone for the data in the queries module is set to UTC +0, for both SQL and Query Builder

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21308e64">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21308e67">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21308e70">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21308e73">Example Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">audience_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The name of the audience that the email or message was sent to.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">VIP Customers, Birthday Today</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">audience_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The audience type: List or Data Extension.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">List, Data Extension</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">business_unit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The name of the business unit that sent the message.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">NTO Rewards</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">business_unit_id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The ID of the business unit.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">1300648</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">campaign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The Marketing Cloud Engagement campaign at the time of the send (if assigned).</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Welcome, Post-Purchase</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">campaign_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The campaign’s code (as given by the user).</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Welcome, Post-Purchase</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">campaign_end_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The campaign’s end date.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">01 Jan 2021</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">campaign_id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The campaign’s internal ID.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">111</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">campaign_start_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The campaign’s start date.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">01 Jan 2021</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">campaign_status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The campaign’s status.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">InProcess, Deployed</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The messaging channel type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Email, Mobile Push</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">contact_entry_mode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">This mode dictates when the contact is eligible to enter a journey.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Single Entry Across All Versions, Multiple Entries</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">country_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p>The country code of the user who engaged with the email.</p>
              <p>Note:</p>
              <ul>
                <li>
                  <p>Only available for the U.S.</p>
                </li>

                <li>
                  <p>Not always available or accurate due to dependencies on mail proxy servers, VPNs, and
                    privacy controls.</p>
                </li>

              </ul>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">BR</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_domain</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p style="margin-bottom:0;">The email domain for the message that was sent, such as yahoo.com or gmail.com. </p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">gmail.com, salesforce.com</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_job_id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p style="margin-bottom:0;">The unique identifier of the email sent.</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">97797, 94910</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The email name at the time of send.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Shipping Notification, Birthday</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_pre_header</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p style="margin-bottom:0;">The email preheader. A preheader is the text following the subject line when an email is
                previewed. A preheader is one of the first three items that a subscriber sees when viewing
                an email. </p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Welcome, Order today and save!</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_send_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p>The type of message sent. </p>
              <p>Triggered--Anything that uses event-driven sending queues, such as SOAP triggered sends
                and Transaction Journey and REST APIs. </p>
              <p style="margin-bottom:0;">Standard--Includes batched-based sending, for example, sending by a list or by a data
                extension through Automation Studio or Email Studio.</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Triggered, Standard</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_sender_address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The email sender’s address.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">welcome@northerntrailoutfitters.net,
              postpurchase@northerntrailoutfitters.net</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_sender_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The email sender’s name.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Northern Trail Outfitters, NTO</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The email job status at the time of send.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">New</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_subject</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The email subject at the time of send.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">A 20% off Welcome from NTO, Thanks for your purchase from NTO!</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">email_test_indicator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">A flag that indicates this message was part of a test send.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">true, false</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">enterprise</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The name of the enterprise account (“parent”) that sent the message.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Northern Trail Outfitters</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">enterprise_id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The ID of the enterprise account (“parent”).</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">1079707</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">event_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The date and time an event, such as an open or click, occurred.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">2021-09-22 13:12:36.0</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_activity_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The journey activity name.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Welcome - Step 4, Post-Purchase Step 1</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_activity_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The journey activity type.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">EMAILV2</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_created_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The date the journey was created.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">01 Jan 2021</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The journey description.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Cross-Channel Journey encouraging contacts to review items and purchase
              additional recommended items</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The internal unique identifier of the journey and its version.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">792E3165-29F6-4EF0-ABCD-204740FE9EC1</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_last_published_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The last date that the journey was published.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">01 Jan 2021</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_modified_date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The last date that the journey was modified.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">01 Jan 2021</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The journey name.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Welcome, Post Purchase</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The journey status: Draft, Running, Paused, Finishing, or Stopped.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Published</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">journey_version</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The journey version.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">78</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">mobile_app</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The app name that the message was sent to.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">2827E0F5-570A-4B89-A76A-5FCB603C5359</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">mobile_app_version</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The version of the app that sent the message.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">4.200713.04</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">mobile_device_language</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p style="margin-bottom:0;">The language code of the device that the message was sent to. For example, en_us.</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">en_US</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">mobile_device_model</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p style="margin-bottom:0;">The hardware model of the device that the message was sent to..</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">iPhone8</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">mobile_device_os</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p style="margin-bottom:0;">The device operating system that the message was sent to. Either iOS or Android.</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">iPhone OS</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">mobile_device_os_version</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p style="margin-bottom:0;">The mobile device’s operating system version that the message was sent to.</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">14.6</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">mobile_sdk_version</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The version of the MobilePush SDK that sent the message.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">7.2.1</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">push_content_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The name of the content used in the send.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Mobile Message June 23, 2021(1:43:40 PM)</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">push_send_name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p style="margin-bottom:0;">The name of the send definition. (For Mobile Studio sends, the Message Name; for
                Transactional API sends, the DefinitionKey; for Journey Builder sends, the Activity
                Name.)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Daily Deal</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">push_send_type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p>The type of message sent:</p>
              <ul>
                <li>
                  <p>Triggered-- Anything that uses event-driven sending queues, such as SOAP
                    triggered sends and Transaction Journey and REST APIs.</p>
                </li>

                <li>
                  <p>Standard--Includes batched-based sending, for example, sending by a list or by a data
                    extension through Automation Studio or Mobile Studio.</p>
                </li>

              </ul>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">Interaction</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">region_code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">
              <p>The state of the user who engaged with the email.</p>
              <div>
                <p>Note:</p>
                <ul>
                  <li>
                    <p>Only available for the U.S.</p>
                  </li>
                  <li>
                    <p>Not always available or accurate.</p>
                  </li>
                </ul>
              </div>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">IL</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">subscriber_id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The system-defined unique identifier for a contact.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">11111111</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e64 ">subscriber_key</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e67 ">The unique identifier you define for a contact.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e70 ">Dimension</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d21308e73 ">user1</td>

          </tr>
        </tbody>
      </table>