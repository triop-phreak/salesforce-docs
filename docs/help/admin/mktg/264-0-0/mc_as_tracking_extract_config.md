---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8850c31300a55997496553bfcc46efe20a5466aed4e6ce69364986ee7866663
title: Tracking Extract Configuration in Automation Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_tracking_extract_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_tracking_extract_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 525add7da809e43d2879fc1f64cd60374041a5779300be1b9e9363cf1fde4963
description: You can create a data extract activity in Automation Studio using the Extract Type dropdown. To specify the data you want to include, configure the tracking extract fields. See the example at the end of this section for a categorization of extraction objects. When you’ve configured it, start your activity to produce results.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Tracking Extract Configuration in Automation Studio

You can create a data extract activity in Automation Studio using the Extract Type dropdown. To specify the data you want to include, configure the tracking extract fields. See the example at the end of this section for a categorization of extraction objects. When you’ve configured it, start your activity to produce results.

![Edit Data Extract Activity Window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_edit_data_extract_activity_jm.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note You must have the Tracking Extract feature provisioned for your account. Contact your Account Executive for more information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15564e56">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15564e59">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">Rolling Range or Specific Range</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">
              <p>Range of time to include in the tracking extract. All ranges are
                from 12 AM to 12 AM.</p>
              <ul>
                <li>For a <strong class="uicontrol">Rolling Range</strong>, set the dropdown
                  to 1, 7, 30, 60, or 90 days, to include every time you run
                  the data extension extract.</li>
                <li>For a <strong class="uicontrol">Specific Range</strong>, enter the start
                  and end dates in the calendar fields under the radio button.
                  Select up to 30 days in your range.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">AccountIDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">
              <p>Accounts used to extract tracking information.</p>
              <ul>
                <li>A blank field extracts information from the account running
                  the extract.</li>
                <li>An asterisk extracts information from all accounts and
                  subaccounts in an Enterprise account.</li>
                <li>A comma-delimited list of account ID numbers extracts
                  information from only those accounts inside an Enterprise
                  account.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">Attributes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">
              <p>Accounts for which you want to include the Attributes file. This
                section is only available if ExtractAttributes is enabled for your account.</p>
              <ul>
                <li>A blank field returns no attributes.</li>
                <li>A comma-delimited list of attribute names returns attribute
                  files for those accounts. If the attribute doesn’t exist for
                  an account or subaccount, this action returns no
                  attributes.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">EmailSendDefinitionExternalKey</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Email send definition external key to filter data from a specific
              send.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">Output Checkboxes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">
              <p>View one or more tracking extract outputs.</p>
              <ul>
                <li>Attributes</li>
                <li>Bounces</li>
                <li>ClickImpressions</li>
                <li>Clicks</li>
                <li>Conversions</li>
                <li>ListMembershipChanges</li>
                <li>Lists</li>
                <li>NotSent</li>
                <li>Opens</li>
                <li>SendJobImpressions</li>
                <li>SendJobs</li>
                <li>Sent</li>
                <li>SentImpression</li>
                <li>StatusChanges</li>
                <li>Subscribers</li>
                <li>SurveyResponses</li>
                <li>Unsubs</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">ExtractRange</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">
              <p>Date range used to create the tracking extract.</p>
              <ul>
                <li>A blank field uses the date range associated with the
                  tracking extract.</li>
                <li><strong class="uicontrol">Previous Month</strong> overrides any other
                  information and creates the tracking extract from the
                  previous month's data.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">Format</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">
              <p>The format in which you want the tracking extract to be created.
                Don’t use txt to indicate a tab-delimited file. Although .txt is the
                file extension for a tab-delimited file, entering txt as the format
                causes an error.</p>
              <ul>
                <li><strong class="uicontrol">csv</strong> returns a comma-delimited file.
                  The tracking extract defaults to this value.</li>
                <li><strong class="uicontrol">tab</strong> returns a tab-delimited
                  file.</li>
                <li><strong class="uicontrol">xml</strong> returns an XML file where
                  supported. To determine if XML is a valid option, review
                  Tracking Extract Output.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">IncludeAllListMembers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Includes all list members in the tracking extract. Leave this box
              unchecked to include only list members with activity during the
              specified time.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">IncludeAllSubscribers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Includes all subscribers in the Subscribers file of the tracking
              extract. Leave this box unchecked to include only subscribers with
              activity corresponding to the events you select to include in the
              extract.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">IncludeInferredOpens</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Includes all inferred opens, or email clicks without a recorded
              open. Leave this box unchecked to include only specific opens where
              the email was clicked and rendered.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">Include User Agent Information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Includes user agent data related to the open or click, such as
              operating system, email client, browser, or device.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">QuoteText</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Surrounds all text with double quotation marks. This process
              replaces existing double quotes in the tracking extract by two
              single quotation marks. To use a text qualifier, select this option
              and enter the text qualifier.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">SendIDs or JobIDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Enter a comma-delimited list of SendIDs to filter the tracking
              extract. Specify the external key of an email send definition in the
              extract as well to include information from all SendIDs and the
              email send definition. A blank field returns job details for the
              entire specified range.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">TextQualifier</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Select <strong class="uicontrol">Quote Text</strong> to enable use of a text
              qualifier. Enter a character to use as a text qualifier. This value
              defaults to a double quotation mark. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e56 ">UnicodeOutput</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15564e59 ">Saves the extract in UTF-16 format instead of ASCII.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create an Audit Trail Data Extract Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_create_an_audit_trail_data_extract_activity.htm&release=264.0.0&type=5 "Use an extract activity to extract your audit data into a CSV file to prepare it for file transfer.")