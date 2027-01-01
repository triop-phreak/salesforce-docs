---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0422866039e56878caecc6a06c8f3a134c2fd6ddee50096d44c89658925735d
title: Integration Procedure Event Tracking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedure_event_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_event_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c56a55b512b2d5abac5cc8a40561ec489f983dbee0d9aaada4461d774acffeb
description: For the managed package runtime, for Integration Procedures, the following events are tracked. When one Integration Procedure calls another, and you enable tracking only in the calling Integration Procedure, events in the called Integration Procedure are also tracked.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Event Tracking (Managed Package)

For the managed package runtime, for Integration Procedures, the following events are tracked. When one Integration Procedure calls another, and you enable tracking only in the calling Integration Procedure, events in the called Integration Procedure are also tracked.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28288e47">
              <p style="margin-bottom:0;">Tracking Event</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28288e53">
              <p style="margin-bottom:0;">Data Tracked</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Tracking Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e47 ">
              <p style="margin-bottom:0;">All Integration Procedure Events</p>
            </td>

            <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e53 ">
              <ul>
                <li>
                  <p>CpuTotal</p>
                </li>

                <li>
                  <p>DMLRowsTotal</p>
                </li>

                <li>
                  <p>DMLStatementsTotal</p>
                </li>

                <li>
                  <p>HeapSizeTotal</p>
                </li>

                <li>
                  <p>OmniScriptId: The Id of the OmniScript__c sObject containing the
                    definition of the Integration Procedure</p>
                </li>

                <li>
                  <p>OmniScriptType</p>
                </li>

                <li>
                  <p>OmniScriptSubType</p>
                </li>

                <li>
                  <p>OmniScriptVersion</p>
                </li>

                <li>
                  <p>ParentInteractionToken: The VlocityInteractionToken from the
                    calling Omniscript or parent Integration Procedure.</p>
                </li>

                <li>
                  <p>QueriesTotal</p>
                </li>

                <li>
                  <p>QueryRowsTotal</p>
                </li>

                <li>
                  <p>SoslQueriesTotal</p>
                </li>

                <li>
                  <p>TestBatchUniqueKey: identifier for a group of test invoked
                    together, with Preview suffix if run in Preview, included only for
                    test procedures </p>
                </li>

                <li>
                  <p>TestUniqueKey: identifier for a single test invocation, included
                    only for Test Procedures</p>
                </li>

                <li>
                  <p>TrackingService: set to IntProc</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tracking Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e47 ">
              <p style="margin-bottom:0;">Test Procedure events if <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_debugging_data_to_test_procedure_event_trackingvlocity.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, when you run a Test Procedure in the Preview tab, JSON data for debugging is included in the Errors/Debug Output pane. To include this debugging data in VlocityTrackingEntry__c object records under the StepDebugInfo JSON node, you can set the value of the OmniAnalyticsTrackingDebug custom setting to True.">OmniAnalyticsTrackingDebug</a> is true</p>
            </td>

            <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e53 "><a name="os_integration_procedure_event_tracking__UUID-80b054fd-27cc-8327-0280-4ef48b41284f_itemizedlist-idm263193632188548"><!-- --></a>
              <ul id="os_integration_procedure_event_tracking__UUID-80b054fd-27cc-8327-0280-4ef48b41284f_itemizedlist-idm263193632188548">
                <li>
                  <p>Error Code</p>
                </li>

                <li>
                  <p>Error Message</p>
                </li>

                <li>
                  <p>Error Occurred</p>
                </li>

                <li>
                  <p>Request Payload</p>
                </li>

                <li>
                  <p>Response Payload</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tracking Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e47 ">
              <p style="margin-bottom:0;">OmniAnalytics Integration Procedure Events</p>
            </td>

            <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e53 ">
              <ul>
                <li>
                  <p>Action Container Type</p>
                </li>

                <li>
                  <p>Action Container SubType</p>
                </li>

                <li>
                  <p>Action Element Name</p>
                </li>

                <li>
                  <p>Action Element Label</p>
                </li>

                <li>
                  <p>Action Execution Mode</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tracking Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e47 ">
              <p>Assert</p>
              <p style="margin-bottom:0;">(Only tracked for Test Procedures)</p>
            </td>

            <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e53 ">
              <ul>
                <li>
                  <p>assertConditionalFormula</p>
                </li>

                <li>
                  <p>assertFailureMessage</p>
                </li>

                <li>
                  <p>assertResult</p>
                </li>

                <li>
                  <p>ElementName</p>
                </li>

                <li>
                  <p>StepDebugInfo: included if the OmniAnalyticsTrackingDebug custom
                    setting is set to true</p>
                </li>

                <li>
                  <p>variableData: data that is compared with the
                    assertConditionalFormula</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tracking Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e47 ">
              <p style="margin-bottom:0;">Error</p>
            </td>

            <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e53 "><a name="os_integration_procedure_event_tracking__UUID-80b054fd-27cc-8327-0280-4ef48b41284f_itemizedlist-idm263190739336312"><!-- --></a>
              <ul id="os_integration_procedure_event_tracking__UUID-80b054fd-27cc-8327-0280-4ef48b41284f_itemizedlist-idm263190739336312">
                <li>
                  <p>Action</p>
                </li>

                <li>
                  <p>assertConditionalFormula: included only for Test Procedures</p>
                </li>

                <li>
                  <p>assertFailureMessage: included only for Test Procedures</p>
                </li>

                <li>
                  <p>assertResult: included only for Test Procedures</p>
                </li>

                <li>
                  <p>ErrorTime</p>
                </li>

                <li>
                  <p>StepDebugInfo: included if the OmniAnalyticsTrackingDebug custom
                    setting is set to true</p>
                </li>

                <li>
                  <p>variableData: data that is compared with the
                    assertConditionalFormula, included only for Test Procedures</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tracking Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e47 ">
              <p style="margin-bottom:0;">StepActionTime</p>
            </td>

            <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e53 ">
              <ul>
                <li>
                  <p>ElapsedTime</p>
                </li>

                <li>
                  <p>ElementName</p>
                </li>

                <li>
                  <p>ElementResult</p>
                </li>

                <li>
                  <p>ElementStepNumber</p>
                </li>

                <li>
                  <p>ElementType</p>
                </li>

                <li>
                  <p>StepResult</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tracking Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e47 ">
              <p>TestResult</p>
              <p style="margin-bottom:0;" id="os_integration_procedure_event_tracking__UUID-80b054fd-27cc-8327-0280-4ef48b41284f_para-idm263192130215472"><a name="os_integration_procedure_event_tracking__UUID-80b054fd-27cc-8327-0280-4ef48b41284f_para-idm263192130215472"><!-- --></a>(Only tracked for Test Procedures)</p>
            </td>

            <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d28288e53 ">
              <ul>
                <li>
                  <p>TestStatus: Success or Failed</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Add Debugging Data to Test Procedure Event Tracking (Vlocity) (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_debugging_data_to_test_procedure_event_trackingvlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when you run a Test Procedure in the Preview tab, JSON data for debugging is included in the Errors/Debug Output pane. To include this debugging data in `VlocityTrackingEntry__c` object records under the `StepDebugInfo` JSON node, you can set the value of the OmniAnalyticsTrackingDebug custom setting to `True`.