---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9894bfee0e2c4ac2dd0152fab223a3135d8efbaeddc3ddc8783c4f5a891c77b2
title: Async Engine Architecture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_architecture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_architecture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aa1627551f577d8829e62afd71de70ec577786d58d7a1870576995c57610c3f
description: The Async Engine calls custom processes called async processes, which contain all the details to execute an API request. The Async Engine has important parameters, such as itemsToProcessList and additionalData.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Async Engine Architecture

The Async Engine calls custom processes called async processes, which contain all the details to execute an API request. The Async Engine has important parameters, such as itemsToProcessList and additionalData.

## Structure of Async Engine Processes

- Async Process: a custom process that is called. The process contains all the details required for its execution
    
    - Async Step: a component of an Async Process. Each step contains the custom code that you want to run. The code can be either VIPs or Apex. Each Async Process can have one or more steps.
        
        - StartProcess: (optional) the custom process to prepare the data that ExecuteProcess will use. For example, you can use it to get the list of items that you want to process.
        - ExecuteProcess: (mandatory) the custom process that executes your solution. In this component, specify the actions that you want your solution to complete. Ensure that the code here processes as many items as possible. This ensures that it efficiently uses the governor limit available. Since this component can be called several times, ensure that is optimized and efficient.
        - FinishProcess: (optional) the custom process that performs steps to complete your solution. For example, you can use it to notify other systems or update parent records after ExecuteProcess completes its updates.

![Async Engine Framework diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/async_engine_framework.png)

## Important Parameters for Async Processes

This table lists important concepts to understand when using Async processes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356089e73">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356089e78">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d356089e73 ">
              <p style="margin-bottom:0;">itemsToProcessList</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d356089e78 ">
              <p>A data array that is broken down into smaller arrays. This must be
                provided to each ExecuteProcess.</p>
              <p>The data you provide in this
                array can be any supported JSON value such as boolean, numbers, strings, and
                so on. </p>
              <p>You must provide data with this parameter. You can
                either provide input when creating the async process or provide it with the
                StartProcess. Only the StartProcess can create or modify the
                list.</p>
              <p style="margin-bottom:0;">The list of items is passed on to each step in the
                process. The StartProcess can either return the data or modify it. If the
                process doesn't contain a StartProcess, it is passed on to ExecuteProcess as
                is. </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d356089e73 ">
              <p style="margin-bottom:0;">additionalData</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d356089e78 ">
              <p>An object that provides data to each ExecuteProcess, StartProcess, and
                FinishProcess.</p>
              <p>You can use this parameter to store global
                variables, data or information to pass on to the next custom process. In
                this parameter, you can specify any JSON key/value pair. Note that this
                parameter is optional. The data in this object can be created or modified by
                StartProcess or FinishProcess. However, the ExecuteProcess cannot modify the
                data, but can use the data.</p>
              <p style="margin-bottom:0;">The data in this object is passed to
                each step in the process. </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d356089e73 ">
              <p style="margin-bottom:0;">itemsToProcessPerAsyncJob</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d356089e78 ">
              <p style="margin-bottom:0;">A configurable parameter in ExecuteProcess that sets how many items
                each ExecuteProcess should process in the itemsToProcessList</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d356089e73 ">
              <p style="margin-bottom:0;">executeAsyncJobsInSequence</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d356089e78 ">
              <p style="margin-bottom:0;">A configurable parameter in ExecuteProcess that sets if ExecuteProcess
                should run in sequence or in parallel. Use this parameter when record
                locking is an issue. For example, the custom process that you run locks a
                parent record and another process then can't use the record. </p>
            </td>
          </tr>
        </tbody>
      </table>