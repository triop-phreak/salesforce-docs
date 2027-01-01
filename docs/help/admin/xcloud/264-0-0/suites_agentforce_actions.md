---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23397fdfb2a02fa43902d2794e5674a07f8752c3b70760914f129730eafba02b
title: Delivered Actions for Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/suites_agentforce_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.suites_agentforce_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ec0acd1df34d4d53c3201f59877eb885fad7a50e35ab50e58bac606b57a258d
description: Actions are how agents and generative AI get things done. For example, if a user asks an agent for help with writing an email, the agent launches the action that drafts and revises the email and grounds it in your relevant data.
products:
  - Cross Cloud
release: "264"
---
# Delivered Actions for Salesforce Suites

Actions are how agents and generative AI get things done. For example, if a user asks an agent for help with writing an email, the agent launches the action that drafts and revises the email and grounds it in your relevant data.

Salesforce delivers these AI actions for Salesforce Suites.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Delivered AI actions for Salesforce Suites">
      <caption>Delivered AI actions for Salesforce Suites</caption>
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10912e44">ACTION</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10912e47">DEFINITION</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10912e50">EXAMPLE USAGE</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_object_by_name.htm&amp;type=5&amp;language=en_US" target="_blank">IdentifyObjectByName</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Interprets the user’s input to determine which object the user is referring to
              and then returns a list of matching object names so other actions can be
              taken.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“List the opportunities for the Acme account.”</p>
            <p style="margin-bottom:0;">The action identifies the
              Account object and Opportunity object for Acme.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;type=5&amp;language=en_US" target="_blank">IdentifyRecordByName</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Searches for Salesforce records by name and returns a list of matching record IDs. </p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“Show me the Acme records” in an org with multiple records related to Acme.</p>
            <p style="margin-bottom:0;">The action can return the Acme account, the Acme $15,000 opportunity, and the Acme $30,000
              opportunity. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;type=5&amp;language=en_US" target="_blank">QueryRecords</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Finds and retrieves Salesforce records based on the user’s request and specific conditions, such
              as the values of fields.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“Find all Leads that haven't been touched in over 30 days.”</p>
            <p style="margin-bottom:0;">The action identifies leads where Last Activity Date is greater than 30 days ago.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records_with_aggregate.htm&amp;type=5&amp;language=en_US" target="_blank">QueryRecordsWithAggregate</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Answers aggregation questions about Salesforce data, such as count, sum, average, max, min, and
              group-by.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“What is the total value of all our 'Closed-Won' deals so far this month, and which of us has the
              highest sales?”</p>
            <p style="margin-bottom:0;">The action aggregates Amount fields from opportunities, grouped by Owner.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_activities_timeline.htm&amp;type=5&amp;language=en_US" target="_blank">GetActivitiesTimeline</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Retrieves a list of all CRM activities associated with a record during the specified time frame.
              The list can include past and future activities. The action is exposed through
              Flows, making it available for automation.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“Summarize the interactions my team had with our top client this week.”</p>
            <p style="margin-bottom:0;">The action identifies Leads or Contacts as well as the activities from all of your employees into
              one short paragraph.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_activity_details.htm&amp;type=5&amp;language=en_US" target="_blank">GetActivityDetails</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Provides a brief summary of an activity, including an overview of its content and other relevant
              details. Valid activity types are emails, calls, events, or tasks.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“What were the three action items listed in the notes from my meeting this morning?”</p>
            <p style="margin-bottom:0;">The action identifies activities from the day and reads the “Description" field of today's
              meeting and bullets the tasks for you. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;type=5&amp;language=en_US" target="_blank">GetRecordDetails</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Retrieves the details of a record, including object fields and values, records from related
              lists, and associated tasks and events.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“What’s the current status of the Acme deal and how much is it worth?"</p>
            <p style="margin-bottom:0;">The action identifies the stage and amount from specific Acme opportunities.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;type=5&amp;language=en_US" target="_blank">DraftOrReviseEmail</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Creates or revises a draft of an Email to a recipient based on the user’s request and available
              Email types. Email drafts include a recipient, subject, and Email body. Email drafts
              can be sent through the Salesforce Email composer or copied to another Email
              client.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p style="margin-bottom:0;">“Draft an Email to the new leads from the June 10 conference. Thank them for stopping by, and
              offer them a 15-minute demo call.”</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;type=5&amp;language=en_US" target="_blank">UpdateRecordFields</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Updates one or more fields on a record. To retrieve the fields and values the user wants to
              change, the Extract Fields and Values from User Input action must be triggered
              before the Update Record action.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“I noticed that Sarah's Email is wrong in the system. Change it to
              sarah.j@example.com."</p>
            <p style="margin-bottom:0;">The action identifies the appropriate Contact record and
              automatically updates the Email field with the new address.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_extract_fields_values.htm&amp;type=5&amp;language=en_US" target="_blank">ExtractFieldsAndValuesFromUserInput</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Extracts fields and their corresponding values from a record based on the user's request. The
              output of this action is used as the input for the Update Record action. For
              example, when a user wants to edit a field on a record, the Extract Fields and
              Values from User Input action is triggered first to retrieve the field and its
              value, and then the Update Record action saves the updated extracted value to the
              record.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>"I just met a new lead named Linda Lopez from Acme. Her Email is lindal@example.com and she’s
              interested in a $10,000 project. Set her up as a new lead."</p>
            <p>Instead of you having to open a "New Lead" form and type into five different boxes, the action
              reads your sentence and pulls out the relevant data: </p>
            <ul>
              <li>
                <p>First Name: Linda</p>
              </li>

              <li>
                <p>Last Name: Lopez</p>
              </li>

              <li>
                <p>Company: Acme</p>
              </li>

              <li>
                <p>Email: lindal@example.com</p>
              </li>

              <li>
                <p>Amount: 10,000</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e44 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&amp;type=5&amp;language=en_US" target="_blank">SummarizeRecord</a></td>

          <td data-label="DEFINITION" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e47 ">
            <p style="margin-bottom:0;">Generates a summary of a record. The output depends on the record type and the prompt templates
              that the user has access to.</p>
          </td>

          <td data-label="EXAMPLE USAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d10912e50 ">
            <p>“I have a call with Acme in an hour. Can you summarize their account and tell me the most
              important things I should know?"</p>
            <p style="margin-bottom:0;">The action identifies the Account record for Acme, the opportunities linked to it, and any recent
              cases. It can also identify key facts (for example, "They haven't paid their last
              invoice") and gives you several bullet points of high-value information.</p>
          </td>

        </tr>
      </tbody>
    </table>