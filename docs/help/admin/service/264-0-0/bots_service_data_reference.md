---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30f3cae7d25953699cda850970c77b64dcfbea643950407a03c687365474e942
title: Bot Data Reference Guide
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_data_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_data_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4de49ef380516655f0bec8ca705fce2f638d9ef5ce05c80fa47cabd7720b7d2c
description: A list of bot objects, events, and fields to use when you troubleshoot, develop, or build Einstein Bots.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Bot Data Reference Guide

A list of bot objects, events, and fields to use when you troubleshoot, develop, or build Einstein Bots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Bot Entity Reference

A junction record between bot sessions and bot events.

 
| Bot Event Label | Definition |
| --- | --- |
| BotDefinition | The name of the bot. |
| BotVersion | The version of the bot. |
| ConversationDefinitionDialog | A dialog inside a bot version. |
| ConversationDefinitionSession | A bot session. |
| ConversationDefinitionSessionEngagement | A junction object between a Conversation Definition Session and the corresponding Conversation engagements for the session. |
| ConversationDefinitionEventLog | Stores actions performed by the automated conversation runtime for user troubleshooting and analysis. |

## Conversation Definition Session

A record generated with each bot session. This data is deleted after seven days.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61618e152">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61618e155">Definition</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Channel Type</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">
              <p>The type of channel in the session.</p>
              <p style="margin-bottom:0;">Examples: Chat, Custom</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Conversation Definition</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">The 15-digit ID of the bot version associated with the session.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Conversation Definition Session ID</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">The 15-digit ID of the session.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Has Error Logs</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">Identifies whether the session includes an error event.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Hour</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 "> The hour related to the record (0-23).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Integration Name</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">The name of the external connection to the bot.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Integration Type</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">
              <p>The type of external connection to the bot.</p>
              <p style="margin-bottom:0;">Example: API</p>
            </td>

          </tr>

          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Session Duration</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">The time of the session in milliseconds.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Session End Type</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">
              <p>The way that the session ended.</p>
              <p style="margin-bottom:0;">Examples: Ended by End User, Transferred, Session
                Timed Out, Error, Action, Other</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Session Start Time</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">The start date and time of the session.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Session Status</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">
              <p>The status of the session.</p>
              <p style="margin-bottom:0;">Example: Ended</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Session Transfer Result</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">
              <p>If a transfer was initiated, the status of the transfer.</p>
              <p style="margin-bottom:0;">Examples: Transfer
                Successful, Transfer Failed, No Transfer Requested, No Agents Available</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Session Transfer Target Type</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 "> The destination of the transfer: Service Rep or Bot</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Session Transfer Type</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">
              <p>The origin of the request to transfer.</p>
              <p style="margin-bottom:0;">Examples: Bot Request, Implementation Error,
                Invocation Timeout, Insufficient Privileges</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e152 ">Was Session Engaged</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e155 ">
              <p>Indicates whether a bot session is engaged (true) or not (false). The default is
                false.</p>
              <p style="margin-bottom:0;">An engaged session is a session in which a user sends at least one message or
                clicks at least one menu option or choice. In a bot-to-bot transfer, a session is
                considered engaged when a user interacts with at least one of the bots.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Conversation Definition Event Log

A record of the events that occur in a bot session, including actions the bot takes interacting with the user and further processing steps. This data is deleted after seven days.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61618e337">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61618e339">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">ChannelType</td>


            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">
              <p>The type of channel in the session.</p>
              <p style="margin-bottom:0;">Example: Chat</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">ConversationDefinition</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The ID of the bot version associated with this event log.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">ConversationTurn</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The UUID of the conversation turn.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">DialogDefinition</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The ID of the dialog associated with this event log.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">EventDetails</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">Contains details about NLP/ELU events.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">EventLabel</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The description of the event log that shows up in the Performance Tab.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">EventTarget</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">
              <p>The enum or ID of the event target.</p>
              <p style="margin-bottom:0;">Example: Dialog ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">EventTargetType</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">
              <p>The target type of the event log.</p>
              <p style="margin-bottom:0;">Example: Apex, Flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">EventTimestamp</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The timestamp of the event log.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">EventUuid</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The 32-character UUID associated with this event log.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">Language</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The selected language for the bot. A bot with one language shows the language set on
              the Bot Overview page, and a bot with multiple languages starts with the primary language
              and then updates to the selected secondary language.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">LogLevel</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">
              <p>The level of the event log.</p>
              <p style="margin-bottom:0;">Example: Debug, Info</p>
            </td>

          </tr>
          <tr class="">


            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">LogType</td>



            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">
              <p>The type of the event log.</p>
              <p>Example: StartSession</p>
              <p>PlannerInvalidAction:
                Logged when the planner attempts to execute an invalid or unsupported action
                during a conversation definition step or runtime
                step.</p>
              <p style="margin-bottom:0;">ResponseEvaluationMetric: Logged when a response evaluation metric is
                recorded for a model output, such as factuality or rubric-based
                scoring.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">Parent</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The ID of the session associated with this event log.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">PreviousEventLog</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The ID of the previous event log.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">PreviousEventLogUuid</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The EventUuid of the previous event log.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">StepDefinition</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">The ID of the dialog step associated with this event log.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e337 ">StepType</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e339 ">
              <p>The type of the dialog step.</p>
              <p style="margin-bottom:0;">Example: Transfer</p>
            </td>

          </tr>
        </tbody>
      </table>

## Conversation Definition Dialog Daily Metrics

A record of bot metrics by day for reporting over time.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61618e550">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61618e553">Definition</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">Article</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The ID of the selected knowledge article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">ArticleName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The title of the selected knowledge article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">BotDefinitionName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The name of the bot.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">BotVersionID</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The version number of the bot.</td>

          </tr>
          <tr class="">

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">ChannelType</td>


            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">
              <p>The type of channel in the session.</p>
              <p style="margin-bottom:0;">Example: Chat</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">ConversationDefinitionId</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">DialogDefinition</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The 15-digit ID of the dialog.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">DialogDefinitionName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The name of the dialog.</td>

          </tr>
          <tr class="">

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">DialogEntryPoint</td>


            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The number of entry points for a given dialog. Entry points are the mode by which a
              user entered a given dialog, including User Navigation, Rule Action, Next Step, and
              Intent Detection.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">GoalName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The name of an admin-defined goal that’s been reached by a user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">IntegrationName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The name of the external connection to the bot.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">IntegrationType</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">
              <p>The type of external connection to the bot.</p>
              <p style="margin-bottom:0;">Example: API, Slack</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">Intent Label</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The name of the intent.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">IsSuccessful</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">A boolean field identifying the success or failure of an action if the metric type
              refers to an action that could fail.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">Language</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The selected language for the bot. A bot with one language shows the language set on
              the Bot Overview page, and a bot with multiple languages starts with the primary language
              and then updates to the selected secondary language.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">MetricDateTime</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The date the metric was logged.</td>

          </tr>
          <tr class="">



            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">MetricType</td>




            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">
              <p>The type of metric logged.</p>
              <p style="margin-bottom:0;">Examples: Escalation, Exception, Cancel Dialog, Dialog
                Opened, Dialog Complete, Confusion, Choice Selected, Sessions Started, Action Executed,
                Sessions Ended, NLP Intent Called, Transferred, Goal Completed, Sessions
                Engaged</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">SessionEndType</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">
              <p>Categorizes the way the conversation session ended.</p>
              <p style="margin-bottom:0;">Examples: Action, Ended By End
                User, Error, Other, Session Timed Out, or Transferred.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">SessionTransferType</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">
              <p>The origin of the request to transfer.</p>
              <p style="margin-bottom:0;">Examples: Bot Request, Implementation Error,
                Invocation Timeout, Insufficient Privileges</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">StaticChoiceValue</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">The text of the static choice selection by the user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e550 ">Value</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e553 ">
              <p>The value of the metric.</p>
              <p style="margin-bottom:0;">Example: If 20 bot sessions started in the last month, the
                Metric Type would be Sessions Started and the Value would be 20.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Conversation Definition Dialog Hourly Metrics

A record of bot metrics by hour for reporting over time.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61618e788">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61618e791">Definition</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">Article</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The ID of the selected knowledge article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">ArticleName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The title of the selected knowledge article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">BotDefinitionName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The name of the bot.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">BotVersionID</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The version number of the bot.</td>

          </tr>
          <tr class="">

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">ChannelType</td>


            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">
              <p>The type of channel in the session.</p>
              <p style="margin-bottom:0;">Example: Chat</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">DialogDefinition</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The 15-digit ID of the dialog.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">DialogDefinitionName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The name of the dialog.</td>

          </tr>
          <tr class="">

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">DialogEntryPoint</td>


            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The number of entry points for a given dialog. Entry points are the mode by which a
              user entered a given dialog, including User Navigation, Rule Action, Next Step, and
              Intent Detection.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">Goal Name</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The name of an admin-defined goal that’s been reached by a user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">Hour</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 "> The hour related to the record (0-23).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">IntegrationName</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The name of the external connection to the bot.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">IntegrationType</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">
              <p>The type of external connection to the bot.</p>
              <p style="margin-bottom:0;">Example: API, Slack</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">IntentLabel</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The name of the intent.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">IsSuccessful</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">A boolean field identifying the success or failure of an action if the metric type
              refers to an action that could fail.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">Language</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The selected language for the bot. A bot with one language shows the language set on
              the Bot Overview page, and a bot with multiple languages starts with the primary language
              and then updates to the selected secondary language.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">MetricDateTime</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The date and time the metric was logged.</td>

          </tr>
          <tr class="">


            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">MetricType</td>



            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">
              <p>The type of metric logged.</p>
              <p style="margin-bottom:0;">Examples: Action Executed, Escalation, Exception, Cancel
                Dialog, Dialog Opened, Dialog Completed, Confusion, Choice Selected, Goal Completed,
                Sessions Started, Sessions Engaged, Sessions Ended, NLP Intent Called,
                Transferred.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">SessionEndType</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">
              <p>Categorizes the way the conversation session ended.</p>
              <p style="margin-bottom:0;">Examples: Action, Ended By End
                User, Error, Other, Session Timed Out, or Transferred.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">SessionTransferType</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">
              <p>The origin of the request to transfer.</p>
              <p style="margin-bottom:0;">Examples: Bot Request, Implementation Error,
                Invocation Timeout, Insufficient Privileges</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">StaticChoiceValue</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">The text of the static choice selection by the user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e788 ">Value</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d61618e791 ">
              <p>The value of the metric.</p>
              <p style="margin-bottom:0;">Example: If 20 bot sessions started in the last month, the
                Metric Type would be Sessions Started and the Value would be 20.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Conversation Definition Session Metric

A record of bot metrics by session. This data is deleted after 180 days.

 
| Field | Definition |
| --- | --- |
| ArticleChosenCount | The number of articles the end user selected inside a session. |
| ChoiceSelectionCount | The total number of choices the end user selected inside a session, including static choices in questions and choices from the Main Menu. |
| GlobalChoiceSelectionCount | The number of choices the end user selected inside a session from the Options Menu. |
| InputMessageCount | The number of messages sent by the end user to the bot. |
| InterruptedDialogCount | The number of dialogs where the end user chose to exit the dialog. Methods include selecting from the Options Menu or entering text that matches an intent. |
| LastDialog | The 15-digit ID of the last visited dialog when the bot session ended. |
| LastDialogName | The name of the last visited dialog when the bot session ended. |
| NlpIntentRequestCount | The number of text inputs sent for intent matching. |
| NlpIntentRequestHitCount | The number of text inputs with a successful intent match. |
| OutputMessageCount | The number of messages sent by the bot to the end user. |
| StartedDialogCount | The number of dialogs started inside the session. |
| TransferWaitTime | Duration in seconds between the user requesting a transfer and a service rep accepting the transfer. |
| WasSessionDropped | Identifies whether the session was dropped. |

## Event Log: List of Events

A record created each time an event occurs in a bot session. This data is deleted after seven days.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Events that end with a colon include merged data specific to the event.

  
| Level | Event | Description |
| --- | --- | --- |
| Debug | Initializing context variable: | The bot is accessing a context variable. |
| Error | Error: | An error has occurred. |
| Error | Invocation failed - errors: | The bot invoked a flow or Apex but there were errors. |
| Error | Transfer failed: | The transfer failed. |
| Info | Call dialog: | The bot called a dialog. |
| Info | Clear Variable: | The bot used the Clear Variable Value dialog. The Variable Name is included in the event log. |
| Info | Disambiguation process complete | The disambiguation process was completed. |
| Info | ELU call failed | The ELU call failed. |
| Info | ELU call successful | The ELU call succeeded. |
| Info | End chat requested | The bot ended the chat. |
| Info | End dialog: | The end of a dialog. |
| Info | Entity extracted | The bot was able to successfully extract an entity. |
| Info | Escalation requested | An escalation to a service rep was requested. |
| Info | External entities extracted | The bot was able to successfully extract an entity from an external source. |
| Info | External intents detected | The bot detected intents from an external source. |
| Info | Feedback: | The user provided feedback indicating whether the knowledge article presented was useful. |
| Info | GoalAchieved: | The user reached an admin-defined goal. |
| Info | Intent detected successfully: | The bot was able to identify an intent. |
| Info | Intent detection failed | The bot wasn’t able to identify an intent. |
| Info | Invocation failed - errors: | The bot failed to invoke a flow or Apex. |
| Info | Invocation successful: | The bot was able to invoke a flow or Apex. |
| Info | Language | The selected language for the bot. A bot with one language shows the language set on the Bot Overview page, and a bot with multiple languages starts with the primary language and then updates to the selected secondary language. |
| Info | Language changed from {0} to {1} | The selected language for the bot was changed from the original language to a different language. |
| Info | Match found: | The bot was able to match an ELU intent, entity, or boolean extraction. |
| Info | Message component sent: | An enhanced messaging component was sent to a user. |
| Info | Message sent: | A message sent to a user. |
| Info | No match found: | The bot was unable to match an ELU intent, entity, or boolean extraction. |
| Info | Out of domain | The bot was unable to match an intent. |
| Info | Prompt sent: | A question sent to a user. |
| Info | Redirect to dialog: | The bot redirected to a dialog. |
| Info | Rule condition evaluation | The bot is evaluating the user input based on the rule conditions. |
| Info | Rule condition item result: False | The bot evaluated the user input based on the rule conditions and found it to not meet those conditions. |
| Info | Rule condition item result: True | The bot evaluated the user input based on the rule conditions and found it to meet those conditions. |
| Info | Search failed - errors: | The bot performed a search and encountered an error. |
| Info | Search successful | The bot performed a search and was successful. |
| Info | Sensitive data not available | This event shows when the “Store Einstein Bots conversation data” isn’t checked. |
| Info | Session ended | The bot session ended. |
| Info | Set Variable | The bot used the Set Variable dialog. The Variable Name is included in the event log. |
| Info | Start dialog: | The start of a new dialog. |
| Info | Start disambiguation process | The start of the disambiguation dialog. |
| Info | Starting a new session | The bot is starting a new session. |
| Info | Static choice selected | The user selected a static choice presented by the bot. |
| Info | Transfer successful: | The transfer was successful. |
| Info | Transferred from bot: | The conversation started with a bot transfer. |
| Info | User response: | The response from the user. |
| Info | User sent a file | The user sent a file. |
| Info | Variable already filled: | The bot tried to enter data into a variable but it was already filled. |

## Aggregate Metrics

The following fields are calculations used to generate aggregate metrics. Aggregate fields source data from event actions inside the session, which show up as events in the event logs. To learn more about an aggregate by a specific value, such as by bot or by channel, use aggregate groupings.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_example.png)

Example **SessionsStarted** is an aggregate of the Event **Starting a new session**. You can view **SessionsStarted** all at once or by bot, bot version, or channel.

  
| Aggregation | Event | Action |
| --- | --- | --- |
| AllELUCalled | ELU call | An ELU call was made. |
| ArticleChosen | Article chosen | An article was chosen. |
| ArticleFeedbackCount | Article feedback count | The total count of article feedback scores. |
| ArticleFeedbackSum | Article feedback sum | The sum value of article feedback scores. |
| CancelDialog | Dialog canceled | A dialog was canceled by the user. |
| ChoiceSelected | User response | The static choice selected by the end user. |
| CompletedGoalSession | Completed goal session | The user completes at least one admin-defined goal in the session. |
| Confusion | Intent detection failed | The bot is unable to identify an intent from the end-user input. |
| DialogCompleted | End dialog | A completed dialog that has run through all dialog steps. |
| DialogOpened | Call dialog, Redirect to dialog, Start dialog | A dialog opened in a session, including calls and redirects. |
| ELUBooleanExtracted | ELU boolean extracted | An ELU boolean was detected by the bot. |
| ELUEntityCalled | ELU entity called | An ELU entity was detected by the bot. |
| ELUIntentCalled | ELU intent called | An ELU intent was detected by the bot. |
| Escalation | Escalation requested | A user requests a transfer or a bot encounters an error in a session. |
| Exception | Error, Invocation failed - errors | A mid-session error. |
| FailedTransferSession | Transfer failed | A transfer attempt failed. |
| GoalAchieved | Goal completed | The user completed an admin-defined goal. |
| NLPIntentCalled | Intent detected successfully, Intent detection failed | A request to the internal or external NLP system. |
| SessionsEnded | Session ended | An ended session, by both the user and the bot. |
| SessionsStarted | Starting a new session | A bot session starts. |
| Transferred | Transfer failed or Transfer successful | Any transfer request. |