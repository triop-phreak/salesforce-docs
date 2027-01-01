---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae4731cf23309bd354681573beaaf89a6ba1407503f8aeade28dd2ae4b0c9ed1
title: List and Description of Order Management Custom Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_list_and_description_of_order_management_custom_settings_239181.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_list_and_description_of_order_management_custom_settings_239181.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea99490261710004e4d134098de38eff8cc34f4ea7574ff92244495d9185d86f
description: Order Management has many custom settings that enhance the way it operates and performs. This table gives a quick description of each one.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# List and Description of Order Management Custom Settings

Order Management has many custom settings that enhance the way it operates and performs. This table gives a quick description of each one.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10420e40">
            <p style="margin-bottom:0;">Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10420e46">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10420e52">
            <p style="margin-bottom:0;">Value</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10420e58">
            <p style="margin-bottom:0;">OM Plus or Standard</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">AttributesModel</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">From version 240.10, this setting makes new orders and the technical
            products data model use the JSONAttribute v2. The v2 attribute schema
            provides multiple performance and storage enhancements. For more
            information, see <a href="https://help.salesforce.com/s/articleView?id=ind.order_mgmt_jsonatrribute_v2_support_in_industries_order_management.htm&amp;release=264.0.0&amp;type=5" title="The JSONAttribute v2 attribute model improves performance and storage for technical product data. In Industries Order Management patch release 240.10 and later, you can add a custom setting so that new orders use v2. From the same release, you can also migrate existing inventory items and fulfillment request lines from v1 to v2. Configure Communications, Media, and Energy (CME) Configure, Price, Quote (CPQ) and Industries Order Management to use the same attribute model.">JSONAttribute v2 Support in Industries Order Management</a>.</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">V2</td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">OM Standard</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">Customer</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Customer Id, set by Cloud Engineering while integrating Salesforce organization to AWS instance</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">Env</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Environment Id, set by Cloud Engineering while integrating Salesforce organization to AWS instance</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ExpressonsEnabled</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Feature toggle to enable expressions for Decomposition relationships</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">true / false</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">JeopardyNotificationQueueName</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Dev Name of Salesforce queue (Case type), that will be used to create a Case entity for SLA missed Orders.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OMPLCatalogSyncEventBatchSize</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Batch Size of Catalog Sync Event Request (number of Sync Delta objects per batch)</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">10</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OMPLCatalogSyncJobDelayMins</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Time in Mins to wait until Sync Objects are picked up by Catalog Sync job</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">0 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OMPLStatus</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Status of OM Plus Interface. Calculated periodically by OM Plus Monitor component</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">Operational</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OMPLSubmitMode</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Mode of Order submit interface: whether orders are queued on OM Plus side (default), or orders are processed synchronously</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">Queueing (default) / Synchronous</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OMPLSubmitQueuedOrdersExpirationDays</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Days to consider Queued Orders for Submit (Queued Orders expiration interval days). It is used by Order Submit Job to select Orders in Queued Fulfilment Status with Last Modified Date earlier than X days from today.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">7 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OMPLSubmitQueueMaxLength</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Maximum number of Orders in Queued Status before system starts to Reject Orders</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">1000 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationDepDefCycleCheckMode</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p>A setting to allow or restrict loops for orchestration items.</p>
            <p>Block: This is the default. The system does not allow loops.</p>
            <p>Log: The system logs an error, but allows the loop to be saved.</p>
            <p style="margin-bottom:0;">Disabled: The system ignores loops completely, and allows them to be saved.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">Block (default) / Log / Disabled</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">Both</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationItemLog</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p>The OrchestrationItemLog custom setting sets whether and where orchestration item requests and responses are stored</p>
            <p>Off: Not stored at all.</p>
            <p>OrchestrationItem: Stored in fields on the orchestration item (in the Interaction Details section).</p>
            <p>BigObject: Stored in a big object for the orchestration item (and shown in the Orchestration Item Log section).</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardrequest_and_response_data_storage_240562.htm&amp;release=264.0.0&amp;type=5" title="When a callout's Request and Response fields contain too much data, database performance slows down. To avoid that issue, you can instead have Order Management store request and response data in a big object, somewhere else, or not store it at all.">OM Standard: Request and Response Data Storage</a>
            </p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">Off / OrchestrationItem / BigObject</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationLockTimeoutSec</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Maximum time to acquire lock on the pending item of the plan to set it to ready state by orchestrator engine (default is 5 minutes).</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">300</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationMode</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Defines the orchestration logic in OM Standard - Platform Events (via Queueable), Platform Events (via @future), or Batch Apex</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">PlatformEvents (default) / PlatformEventsToFuture / BatchApex</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationRecoveryJobBatchSize</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Size of retry batch. 50 is the maximum allowed size due to SFDC future calls per transaction limit)</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">50</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationRecoveryWaitPeriodMins</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Time to wait until Throttled Items are picked up by recovery jobs to retry</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">60</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">OrchPlanCompletionBatchSize</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">The batch size of plans that need to be processed in one job execution. </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">10 (Default)</td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">OM Standard</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">OrchPlanCompletionDays</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">The value determining which stuck plans to process. Processes plans from the current date minus the value in the setting. For example if the value is 3, stuck plans up until 3 days before the current date are processed.</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">3 (Default)</td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">OM Standard</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ParentEnv</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Parent Environment Id, set by Cloud Engineering while integrating Salesforce organization to AWS instance</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">SchedulerEnabled</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Enables or disables Jeopardy management function (re-calculate of expected completion dates and Jeopardy statuses)</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">false (Default) / true</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">SchedulerJobBatchSize</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Batch size (no of plans to reschedule) of scheduler job</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">10</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">SchedulerJobPlanExpirationIntervalDays</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Days after plan creation when job stops to pick up plan for re-scheduling. Default is 365 days. I.e. plans created more than 1 year ago wont be processed by jeopardy management scheduler batch job.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">365</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">SchedulerJobSendStatusEmailEnabled</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p>Send Batch Job Status email with run results to the user who initiated / scheduled jeopardy management job from XOMAdministration page.</p>
            <p>Contains info:</p>
            <ul>
              <li>
                <p>batches processed</p>
              </li>

              <li>
                <p>number of failures</p>
              </li>

              <li>
                <p>Started</p>
              </li>

              <li>
                <p>Completed</p>
              </li>

              <li>
                <p>Time of execution</p>
              </li>

            </ul>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">false (Default) / true</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">SchedulerJobTimeIntervalMins</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Time interval (in minutes) between Jeopardy management job runs.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">1440</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorBaseDomain</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">OM Plus domain, set by Cloud Engineering while integrating Salesforce organization to AWS instance</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorNamedCredentials</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Must be true, set by Cloud Engineering while integrating Salesforce organization to AWS instance</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">true</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorCancelSuppOrderInterfacePath</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Incoming API URL to cancel order. XOMPostInstall process sets the default.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">orderManagement / supplemental / cancel</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorClusterStatusIntervalMins</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Num of minutes when the Cluster Status Job is triggered - frequency of OM Plus Monitor</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">5 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorClusterStatusSuppressJobs</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">If set to true then OM+ Monitor jobs are not scheduled &amp;amp; cluster status requests are not executed periodically.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">false (Default) / true</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorClusterStatusRetries</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">A number of retries for every cluster status request by job (or by manual run).</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">3 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorClusterStatusTimeout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Timeout in millisecond for OM+ cluster status requests</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">10000</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">SfdcXomVersionOverride</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Override for Salesforce Release Version value. Release version is hardcoded for every Major Release version.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">SuppressThorVersionsCheck</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Suppress version compatibility check for SFDC Vlocity Package and OM+ versions during cluster status requests.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">false (Default) / true</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorEnvironmentDomain</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">OM Plus instance address, set by Cloud Engineering while integrating Salesforce organization to AWS instance</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorItemDefTimeout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">The default timeout for orchestration items in ms</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">30000</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorLocalCatalogServiceUrl</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Can be used by OM Plus developers for local environment configuration. Default is blank</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorLocalUIServiceUrl</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Can be used by OM Plus developers for local environment configuration. Default is blank</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorOrchestrationPlan</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Defines whether to send orders to OM Plus or not. False - OM Standard, true - OM Plus</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">true / false</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">Both</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorSupplementalReadyInterfacePath</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">The path for Incoming Service Endpoint to check if the Supplemental Order ready</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">orderManagement / supplemental / isready</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorSupplementalValidateInterfacePath</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">The path for Incoming Service Endpoint to freeze and check if the Supplemental Order reached Point of No Return</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">orderManagement / supplemental / validate</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorSuppSubmitStatusInterfacePath</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">The path for Incoming Service Endpoint to check Supplemental Order Status (Frozen / Accepted / and so on)</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">orderManagement / supplemental / changeRequestStatus</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorSystemInterfacePath</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">OM Plus instance endpoint, set by Cloud Engineering while integrating Salesforce organization to AWS instance</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">orderManagement / supplemental / processOrder</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorSystemURL</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">OM Plus instance URL, set by Cloud Engineering while integrating Salesforce organization to AWS instance</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">

          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">ThorUnfreezeOrderInterfacePath</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">The path for Incoming Service Endpoint to unfreeze Supplemental Order</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">orderManagement / supplemental / unfreeze</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchFutureDatedItemsJobsEnabled</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Enables or disables future dated tasks</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">false (Default) / true</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchFutureDatedItemsFrequencyMins</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Time interval (in minutes) between process after job runs.</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">30 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchFutureDatedItemsBatchSize</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Bach size for the Process after job. The max is controlled by Salesforce</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">10 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationCacheTTLSecs</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Time-to-live for cache records</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">86400</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrderLockTimeoutSec</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Time in seconds until request to acquire lock on an Order to Start decomposition</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">300</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrderDecompositionEnabled</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Enable / disable order decomposition</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">true (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">RelaxSyncReqs</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">If true, then orders will be submitted even if the catalog is not synchronised</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">false (Default) / true</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Plus</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationRetryJobIntervalMins</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Can be added: OM Integration retry batch job frequency in minutes</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">1 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationRetryJobScope</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Can be added: Total number of orchestration items to process in one run of the Schedule Integration Retry Job</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">100 (Default and Maximum)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrchestrationRetryJobBatchSize</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Can be added: Number of orchestration items to process in one execution cycle of the Schedule Integration Retry Job</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">50 (Default)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">PlanViewRefreshIntervalSec</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Interval in seconds for Plan View to check for changes in plan. If changes are detected, the view is refreshed</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">30 (Default) To avoid overloading the system, avoid very short intervals (for example fewer than 5 seconds)</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">PlanViewOverlapLinesHorizontal</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Horizontal overlap rule of lines in Plan View (LWC): If set to false, lines will not overlap horizontally</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">True (Default) / False</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">PlanViewOverlapLinesVertical</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p style="margin-bottom:0;">Vertical overlap rule of lines in Plan View (LWC): If set to false, lines will not overlap vertically</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">True (Default) / False</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OrderSubmitMode</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p>Mode of order submit interface: Determines whether orders are processed synchronously (default), or queued using the Salesforce Platform Queue.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardoptimize_large_order_submission_with_ordersubmitmode_238943.htm&amp;release=264.0.0&amp;type=5" title="If large orders are failing when submitted, a possible solution is to change the OrderSubmitMode custom setting from Synchronous to Queueing.">OM Standard: Optimize Large Order Submission with OrderSubmitMode</a>
            </p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">Synchronous (Default) / Queueing</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e40 ">
            <p style="margin-bottom:0;">OMOrderViewLoadingMode</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e46 ">
            <p>Support for large orders: If set to “ByRootOrderItem”, order decomposition components load details by root order item (one after another), instead of loading the whole decomposition in one request.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardoptimize_large_order_decomposition_withomorderviewloadingmode_239048.htm&amp;release=264.0.0&amp;type=5" title="The view decomposition page can sometimes fail to load for large orders, because the page tries to load all the data at once. You can set a custom setting to load the view one root order at a time, which minimizes those failures.">OM Standard: Optimize Large Order Decomposition with OMOrderViewLoadingMode</a>
            </p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e52 ">
            <p style="margin-bottom:0;">Default (default) / ByRootOrderItem</p>
          </td>

          <td data-label="OM Plus or Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d10420e58 ">
            <p style="margin-bottom:0;">OM Standard</p>
          </td>

        </tr>
      </tbody>
    </table>