---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56949f8862bedad52c0196d9b7a9183c65b8556d826de480980e180cc576089d
title: SendJobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_sendjobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_sendjobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b25dbc93db41fba7a02e016c63038a237e4f2e3ac383d008ce8c7caa2203f7e
description: The SendJobs file represents all sends with activity logged against them for the timeframe of the extract. This list reflects only jobs that already processed. Sends scheduled for the future do not appear in this list.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# SendJobs

The SendJobs file represents all sends with activity logged against them for the timeframe of the extract. This list reflects only jobs that already processed. Sends scheduled for the future do not appear in this list.

Once the tracking extract process creates a SendJobs table, the only column value that can change is JobStatus. All other data associated with the job is static. JobStatus only changes if the send processes during the extract and completes at a later date.

## Output Types

- CSV
- TAB

## Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="SendJobs">
        <caption>SendJobs</caption>
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41052e72">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41052e75">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41052e78">Possible Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41052e81">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41052e84">Character Length</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">ClientID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">The system account identifier associated with attribute set</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 ">-2^63 (-9,223,372,036,854,775,808) to 2^63-1 (9,223,372,036,854,775,807)</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">Numeric</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">SendID or JobID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">Identifier associated to an email send</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">Numeric</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">FromName</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">From name associated with the send. For On-Your-Behalf sends, this value contains the
              ChannelMember personalization strings.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">130</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">FromEmail</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">From email address associated with the send. For On-Your-Behalf sends, this value
              contains the ChannelMember personalization strings.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">SchedTime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">Schedule date and time of the send</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">Datetime</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">Small</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">SentTime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">Message delivery date and time to Marketing Cloud Engagement</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">Datetime</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">Small</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">Subject</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">Subject line of email associated with the send</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">200, but can exceed this value depending on selected extract options</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">EmailName</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">Name of email associated with the send</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">TriggeredSendExternalKey</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">External key associated to a triggered send definition if send resulted from a
              triggered send request</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">SendDefinitionExternalKey</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">External key associated to the user-initiated send definition that initiated send, as
              applicable</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">JobStatus</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">Current job status</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 ">
              <ul>
                <li>Scheduled</li>

                <li>Sending</li>

                <li>Completed</li>

                <li>Stopped</li>

                <li>Canceled</li>

                <li>Error</li>

                <li>Deleted</li>

                <li>PostSendCallout</li>

                <li>New</li>

              </ul>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">30</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">PreviewURL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">Link to preview of email sent to subscriber. Preview does not incorporate
              personalization.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">300</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">IsMultipart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">Specifies if email sent in multipart MIME</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 ">
              <ul>
                <li>True</li>

                <li>False</li>

              </ul>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">Boolean</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">5</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e72 ">Additional</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e75 ">EventID entered at time of send</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e78 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e81 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d41052e84 ">50</td>

          </tr>
        </tbody>
      </table>