---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd9c023d380377d875cc1ace347f1658a3534d00500f045a124011da8a1e8174
title: Prospect, Lead, Contact, or Related Record Change Automation Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_event_individual_related_record_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_individual_related_record_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8016b5cb897af75b9f9cdf87a2a7722f1959a124510290f7d853175cd77d61fa
description: Run the automation event-triggered flow when a prospect, lead, contact, or a record that's related to a prospect, lead, or contact is created or updated and meets the specified conditions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Prospect, Lead, Contact, or Related Record Change Automation Event

Run the automation event-triggered flow when a prospect, lead, contact, or a record that's related to a prospect, lead, or contact is created or updated and meets the specified conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Configure Trigger

 
| Field | Description |
| --- | --- |
| **Object** | Select the object of the record that triggers the flow. Valid objects include Prospect, Lead, and Contact, or objects related to the Prospect, Lead, or Contact object. Only objects that you have access to are available. |
| **Related Individual** | If the selected object isn't Prospect, Lead, or Contact, select the Prospect, Lead, or Contact object that's related to the triggering object. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The flow runs only for records that the user who activated the flow can access.

## Specify When to Trigger

Select when the flow is triggered based on changes to the record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105231e146">Field </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105231e149">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e146 "><strong class="uicontrol">When to Trigger</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e149 ">
              <p>Select one of these record changes:</p><a name="automate_flow_ref_event_individual_related_record_event__ul_mdy_trs_kdc"><!-- --></a>
              <ul id="automate_flow_ref_event_individual_related_record_event__ul_mdy_trs_kdc">
                <li>Created</li>

                <li>Updated</li>

                <li>Created or Updated</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Set Entry Conditions

Add one or more conditions by using fields from the triggering object. The flow runs only when these conditions are met.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105231e202">Field </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105231e205">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e202 ">
              <strong class="uicontrol">Condition Requirements</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e205 ">
              <p>Select the logic that evaluates conditions. </p><a name="automate_flow_ref_event_individual_related_record_event__ul_ik1_dsn_ldc"><!-- --></a>
              <ul id="automate_flow_ref_event_individual_related_record_event__ul_ik1_dsn_ldc">
                <li>To run the flow when all of the specified criteria are met, select <strong class="uicontrol">All
                    Conditions Are Met (AND)</strong>. </li>

                <li> To run the flow when any of the specified criteria is met, select <strong class="uicontrol">Any
                    Condition Is Met (OR)</strong>.</li>

                <li> To run the flow when specified criteria is met, select <strong class="uicontrol">Custom Condition
                    Logic Is Met</strong>.</li>

                <li> To run the flow when a formula evaluates to true, select <strong class="uicontrol">Formula Evaluates
                    to True</strong>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e202 "><strong class="uicontrol">Field</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e205 ">The field on the triggering object that's evaluated by this condition.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e202 "><strong class="uicontrol">Operator</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e205 ">The method used to evaluate field values. For example, Equals or Does Not Equal. The
              available operators depend on the data type of the specified object field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e202 "><strong class="uicontrol">Value</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105231e205 ">The field value. Field and Value in the same row must have compatible data
              types.</td>

          </tr>
        </tbody>
      </table>