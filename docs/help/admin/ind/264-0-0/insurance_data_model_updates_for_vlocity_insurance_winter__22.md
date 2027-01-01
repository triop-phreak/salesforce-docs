---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 699d7d722834043c58a10e80611825f16abca76a3d08f03054b064189d33847f
title: Data Model Updates for Vlocity Insurance Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_vlocity_insurance_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_vlocity_insurance_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6710e09b840c6a28d044d46fcda934ed63187b07e19d9a2b9eaf8b9c74f68a14
description: This section provides a list of new data model objects and enhanced data model objects for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Vlocity Insurance Winter '22

This section provides a list of new data model objects and enhanced data model objects for this release.

## New Data Model Objects

We added these objects to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d347755e42">
              <p style="margin-bottom:0;">New Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d347755e48">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d347755e42 ">
              <p style="margin-bottom:0;">Async Process</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d347755e48 ">
              <p>Tracks the overall async process
                details.</p>
              <p>This object includes the following
                fields:</p>
              <ul>
                <li>
                  <p>Additional Data: Global data used
                    by the custom processes.</p>
                </li>

                <li>
                  <p>Async Process Steps: Async process
                    details and steps (JSON).</p>
                </li>

                <li>
                  <p>Current Step Number: The step
                    number, which is about to execute or is in execution for async process
                    request. </p>
                </li>

                <li>
                  <p>Items to Process List: List of the
                    items to be processed.</p>
                </li>

                <li>
                  <p>Message: Message related to async
                    process request.</p>
                </li>

                <li>
                  <p>Reference Id: A Salesforce ID of
                    any object for which async process request started.</p>
                </li>

                <li>
                  <p>Status: Status of the async process
                    request.</p>
                </li>

                <li>
                  <p>Step Name: Name of the current step
                    of the async process request.</p>
                </li>

                <li>
                  <p>Total Number Of Steps: Number of
                    steps to be executed as part of the async process request.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e42 ">
              <p style="margin-bottom:0;">Async Process Job</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e48 ">
              <p>Tracks the async job details.</p>
              <p>This object includes the
                following fields:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268236719632"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268236719632">
                <li>
                  <p>Async Process: Lookup to the async
                    process object.</p>
                </li>

                <li>
                  <p>Async Process Step: Lookup to async
                    process step object.</p>
                </li>

                <li>
                  <p>Items Processed List: List of the
                    items processed by the async process job.</p>
                </li>

                <li>
                  <p>Items to Process List: List of the
                    items to be processed by the remaining async job chain.</p>
                </li>

                <li>
                  <p>Job Id: Queueable process system
                    ID.</p>
                </li>

                <li>
                  <p>Message: Message related to async
                    process job.</p>
                </li>

                <li>
                  <p>Status: Status of the async process
                    job.</p>
                </li>

                <li>
                  <p>Status Code: Status code of the
                    process job.</p>
                </li>

                <li>
                  <p>Step Progress: The progress of job
                    type.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e42 ">
              <p style="margin-bottom:0;">Async Process Step</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e48 ">
              <p>Tracks the step process details.</p>
              <p>This object includes the
                following fields:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268236996074"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268236996074">
                <li>
                  <p>Additional Data: Additional inputs
                    to the execute and finish process.</p>
                </li>

                <li>
                  <p>Async Process: A lookup
                    relationship to the async process object.</p>
                </li>

                <li>
                  <p>Items to Process List: List of the
                    items to be processed through the execute and finish process.</p>
                </li>

                <li>
                  <p>Message: Message related to the
                    async process request.</p>
                </li>

                <li>
                  <p>Number Of Items Processed The
                    number of items processed currently out of the total number of items.
                  </p>
                </li>

                <li>
                  <p>Start Process Additional Data:
                    Additional data inputs to the start process.</p>
                </li>

                <li>
                  <p>Start Process Items to Process
                    List: List of the items to be processed in the start
                    process.</p>
                </li>

                <li>
                  <p>Status: Status of the async process
                    request.</p>
                </li>

                <li>
                  <p>Step Configuration: Async process
                    details and steps (JSON).</p>
                </li>

                <li>
                  <p>Step Number: Step number of the
                    async process step.</p>
                </li>

                <li>
                  <p>Total Number Of Items To Be
                    Processed: The total number of items to be processed for
                    async process. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e42 ">
              <p style="margin-bottom:0;">Async Execute Job</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e48 ">
              <p>Controls the creation of queueable jobs.</p>
              <p>This object
                includes the following fields:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268236741718"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268236741718">
                <li>
                  <p>Additional Data: Additional data
                    for all async job steps (JSON).</p>
                </li>

                <li>
                  <p>Async Process: ID of the async
                    process record.</p>
                </li>

                <li>
                  <p>Async Process Step: ID of the async
                    process step record.</p>
                </li>

                <li>
                  <p>Items To Process List: List of the
                    items to be processed.</p>
                </li>

                <li>
                  <p>Job Configuration: Job
                    configuration details such as VIP/Apex name and AsyncSetSize. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e42 ">
              <p style="margin-bottom:0;">Async Execute Job Update</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e48 ">
              <p>Controls the progress of each queueable job.</p>
              <p>This object
                includes the following fields:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237101916"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237101916">
                <li>
                  <p>Async Process: ID of the async
                    process record.</p>
                </li>

                <li>
                  <p>Async Process Job: ID of the async
                    process job record.</p>
                </li>

                <li>
                  <p>Async Process Step: ID of the async
                    process step record.</p>
                </li>

                <li>
                  <p>Number of Items Processed: Number
                    of items processed by the async job.</p>
                </li>

                <li>
                  <p>Status: Status of the async execute
                    job updates.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e42 ">
              <p style="margin-bottom:0;">Async Process Manager</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e48 ">
              <p>Controls the progress of the async process steps.</p>
              <p>This
                object includes the following fields:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237154186"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237154186">
                <li>
                  <p>Additional Data: Additional data
                    for all async job steps (JSON).</p>
                </li>

                <li>
                  <p>Async Process: ID of the async
                    process record.</p>
                </li>

                <li>
                  <p>Async Process Step: ID of the async
                    process step record.</p>
                </li>

                <li>
                  <p>Async Process Steps: Async process
                    details and steps definition (JSON).</p>
                </li>

                <li>
                  <p>Async Step Progress: Controls the
                    async process execution (Step Start Process &gt; Step Finish Process
                    &gt; Step Completed).</p>
                </li>

                <li>
                  <p>Items To Process List: List of the
                    Items to be processed.</p>
                </li>

                <li>
                  <p>Status: Status of the async
                    process.</p>
                </li>

                <li>
                  <p>Step Number: Step number for the
                    event created.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Enhanced Data Model Objects

We added fields and made other enhancements to the following objects for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d347755e493">
              <p style="margin-bottom:0;">Enhanced Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d347755e499">
              <p style="margin-bottom:0;">What's Changed</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d347755e493 ">
              <p style="margin-bottom:0;">Opportunity Group</p>
            </td>

            <td data-label="What's Changed" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d347755e499 ">
              <p>We added the following field:</p>
              <ul>
                <li>
                  <p>Has Unapplied Members: Indicates if
                    at least one member of the group has no opportunity created. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e493 ">
              <p style="margin-bottom:0;">Order Group</p>
            </td>

            <td data-label="What's Changed" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e499 ">
              <p>We added the following field:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237319732"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237319732">
                <li>
                  <p>Has Unapplied Members: Indicates if
                    at least one member of the group has no order created. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e493 ">
              <p style="margin-bottom:0;">Quote Group</p>
            </td>

            <td data-label="What's Changed" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e499 ">
              <p>We added the following field:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237328812"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237328812">
                <li>
                  <p>Has Unapplied Members: Indicates if
                    at least one member of the group has no quote created. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e493 ">
              <p style="margin-bottom:0;">Orchestration Item</p>
            </td>

            <td data-label="What's Changed" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e499 ">
              <p>We added the following fields:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237260178"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237260178">
                <li>
                  <p>Async Response Omni Data Transform
                    Name: Name of the omni data transformation (Load type) for
                    response payload provided by an external system through an asynchronous
                    integration adapter.</p>
                </li>

                <li>
                  <p>Integration Retry Policy</p>
                </li>

                <li>
                  <p>Request Items Omni Data Transform
                    Name: Name of the omni data transformation (Transform type)
                    for order and fulfillment request items nodes of the request
                    payload.</p>
                </li>

                <li>
                  <p>Request Omni Data Transform Name:
                    Name of the omni data transformation (Extract, Turbo Extract, or
                    Transform type) for request payload by an integration adapter.</p>
                </li>

                <li>
                  <p>Response Attrs Omni Data Transform
                    Name: Name of the omni data transformation (Load type) for
                    attributes of the response payload provided by an external system
                    through an integration adapter.</p>
                </li>

                <li>
                  <p>Response Items Omni Data Transform
                    Name: Name of the omni data transformation (Load type) for
                    order items node of the response payload provided by an external system
                    through an integration adapter.</p>
                </li>

                <li>
                  <p>Response Omni Data Transform Name:
                    Name of the omni data transformation (Load type) for response payload
                    provided by an external system through an integration adapter.</p>
                </li>

                <li>
                  <p>Timestamp (Retry No Earlier
                    Than)</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e493 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="What's Changed" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e499 ">
              <p>We added the following fields:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237359106"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237359106">
                <li>
                  <p>Source System</p>
                </li>

                <li>
                  <p>Source System Identifier</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e493 ">
              <p style="margin-bottom:0;">Quote Line Item</p>
            </td>

            <td data-label="What's Changed" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e499 ">
              <p>We added the following field:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237368300"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237368300">
                <li>
                  <p>Source System Identifier</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e493 ">
              <p style="margin-bottom:0;">Orchestration Item Definition</p>
            </td>

            <td data-label="What's Changed" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e499 ">
              <p>We added the following fields:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237892628"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237892628">
                <li>
                  <p>Async Response Omni Data Transform
                    Name: Name of the omni data transformation (Load type) for
                    response payload provided by an external system through an asynchronous
                    integration adapter.</p>
                </li>

                <li>
                  <p>Request Items Omni Data Transform
                    Name: Name of the omni data transformation (Transform type)
                    for order and fulfillment request items nodes of the request
                    payload.</p>
                </li>

                <li>
                  <p>Request Omni Data Transform Name:
                    Name of the omni data transformation (Extract, Turbo Extract, or
                    Transform type) for request payload by an integration adapter.</p>
                </li>

                <li>
                  <p>Response Attrs Omni Data Transform
                    Name: Name of the omni data transformation (Load type) for
                    attributes of the response payload provided by an external system
                    through an integration adapter.</p>
                </li>

                <li>
                  <p>Response Items Omni Data Transform
                    Name: Name of the omni data transformation (Load type) for
                    order items node of the response payload provided by an external system
                    through an integration adapter.</p>
                </li>

                <li>
                  <p>Response Omni Data Transform Name:
                    Name of the omni data transformation (Load type) for response payload
                    provided by an external system through an integration adapter.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e493 ">
              <p style="margin-bottom:0;">System Interface</p>
            </td>

            <td data-label="What's Changed" class="slds-cell-wrap" style="vertical-align:top;" headers="d347755e499 ">
              <p>We added the following field:</p><a name="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237390000"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_winter__22__uuid-84208ab3-2482-33c1-c4ca-b692a9f169e3_itemizedlist-idm3283268237390000">
                <li>
                  <p>Status</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>