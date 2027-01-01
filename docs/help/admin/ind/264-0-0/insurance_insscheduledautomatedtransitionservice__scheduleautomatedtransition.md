---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16e73533e43ef2dd1d5cce0180612c538f33603329be5edc1622a1f7d7507e1b
title: InsScheduledAutomatedTransitionService:scheduleAutomatedTransition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insscheduledautomatedtransitionservice__scheduleautomatedtransition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insscheduledautomatedtransitionservice__scheduleautomatedtransition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 868bf18d88a907c7aee12e2b1d4a16bfc4ce1501852a3e9cbee377788ad54878
description: Use this service to automate the state transition by scheduling an object state transition, from an origin state to a target state (Vlocity States), using hourly, daily, or weekly patterns.
products:
  - Insurance
release: "264"
---
# InsScheduledAutomatedTransitionService:scheduleAutomatedTransition

Use this service to automate the state transition by scheduling an object state transition, from an origin state to a target state (Vlocity States), using hourly, daily, or weekly patterns.

Class: `InsScheduledAutomatedTransitionService`

Method: `scheduleAutomatedTransition`

## How It Works

This transition is for Vlocity State Model workflows. Complex scheduling patterns (every two days, every first Monday of the month, etc.) are not supported.

1. With the objectName and fieldName (and the optional typeName and typeValue) inputs, the specific Vlocity State Model Version that represents the workflow is determined.
2. With the fromState and toState inputs, the specific Vlocity State Transition within that workflow, i.e, within the Vlocity State Model Version from the previous step, is determined. The schedule inputs provide information on how often and when to run a Salesforce scheduled job that would perform the automated state transition, from the 'fromState' to 'toState'. Every time the scheduled job runs, it performs these actions:
    
    1. Retrieve up to 5 instances of the type represented by 'objectName', where the value of the field represented by 'fieldName' = the value represented by 'fromState'. This ensures that only those object instances that are currently in the state represented by the 'fromState' are picked for performing the transition.
    2. All the configured Vlocity State Transition rules for the specified Vlocity State Transition (as determined from Step 2 above) are executed.
    3. If the overall result from the rule execution (which is governed by the Transition Completion Criteria set on the Vlocity State Transition) is true, such as the rule execution passed, the object instance's state is updated to the state and represented by the 'toState'.
    4. If the overall result from the rule execution is false, i.e. the rule execution failed, then the object instance's state is updated to the Alternate state configured in the Vlocity State Transition if it exists.
    5. If the object instance's state gets updated to a new state (either 'toState' or the Alternate state for the specified Transition), the corresponding Vlocity Actions configured for that state (i.e. the 'To State' field in Vlocity Action) are executed.
    6. The number of object instances whose state was updated to 'toState' is returned in 'noOfUpdatedRecords'. The number of object instances whose state was updated to the Alternate state is returned in 'noOfUpdatedRecordsToAlternateStates'.
    7. If no transition was performed, the object instance remains in the 'fromState'.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d416580e124">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d416580e130">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>objectName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Object API name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>fieldName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Field API name that hosts the state
                value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>fromState</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">From State (origin) field value of the state
                transition.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>toState</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">To State (target) field value of the state
                transition.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>typeName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;"><code>typeName </code>represents the value for
                the<code>typeFieldName_c</code>field from Vlocity State Model. This is the name of a field from another
                object for which a given Vlocity State Model
                instance is being configured for. For example, this could be set as
                'Type__c' field for the object 'Application__c'.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>typeValue</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>Optional.</p>
              <p><code>typeValue</code>represents the value for
                the<code>typeFieldValue_c</code>field from Vlocity State Model. This is a specific value for the field
                represented by the 'typeName' input. The combination of &lt;typeName,
                typeValue&gt; is used to select a specific Vlocity State Model.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>For example, with typeName = 'Type__c' and typeValue = 'Individual
                      Provider', a specific Vlocity State Model
                      configured for Application__c object will be used.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>schedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p style="margin-bottom:0;">A map object that contains <code>pattern</code>,
                <code>startTime</code>, and <code>dayOfTheWeek</code> keys (see below)
                to schedule when the transition will execute.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>schedule.pattern</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>Required.</p>
              <p>String value</p>
              <p style="margin-bottom:0;"><code>HOURLY</code>,
                <code>DAILY</code>, or <code>WEEKLY</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>schedule.startTime</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>Format: HH:MM, military time.</p>
              <p style="margin-bottom:0;">Not required if
                <code>schedule.pattern</code> = <code>HOURLY</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e124 ">
              <p style="margin-bottom:0;">
                <code>schedule.dayOfTheWeek</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416580e130 ">
              <p>String value.</p>
              <p>Acceptable values: <code>SUN</code>,
                <code>MON</code>,<code>TUE</code>, <code>WED</code>, <code>THU</code>,
                <code>FRI</code>, or <code>SAT</code>.
              </p>
              <p>Days can also be
                represented numerically, from 1 to 7, where Sunday = <code>1</code>,
                Monday = <code>2</code>, etc.</p>
              <p style="margin-bottom:0;">Required if
                <code>schedule.pattern</code> = <code>WEEKLY</code>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's an example of the input JSON whose schedule pattern is weekly at 13:30 every Monday:

```
{ 
   	"objectName":"prefix__Application__c",
  	"fieldName":"prefix__Status__c",
	"fromState":"New",
	"toState":"Submitted",
	"schedule":{
		"pattern":"WEEKLY",
		"startTime":"13:30",
		"dayOfTheWeek":"MON"
	}
}
```

## Output JSON

The output JSON shows the number of records updated (maximum five) and lists any exceptions.

```
{
"noOfRecordsForProcessing": <Number of records for processing from a search, max=5>,
"noOfUpdatedRecords": <Number of records that have successful 'from state' to 'to state' transition>,
"noOfUpdatedRecordsToAlternateStates": <Number of records that have successful 'from state' to 'alternate state' transition>,
"errors":<Consolidated error mapping between record ID and error detail. This is null when there's no error.>
}
```