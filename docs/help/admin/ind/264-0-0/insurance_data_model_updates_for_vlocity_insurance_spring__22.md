---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e1587677072410f6b52663eb02b71fa6042db0c0d3e50e1fe04b482abaf6e9e
title: Data Model Updates for Vlocity Insurance Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_vlocity_insurance_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_vlocity_insurance_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 921b3fadfd74a1e76cf747903bbed84cd2c50a99ac6dfe77af61df32664765b9
description: This section provides a list of new data model objects and enhanced data model objects for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Vlocity Insurance Spring '22

This section provides a list of new data model objects and enhanced data model objects for this release.

## New Data Model Object

We added this new object to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406658e42">
              <p style="margin-bottom:0;">New Data Model Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406658e48">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e42 ">
              <p style="margin-bottom:0;">Orchestration Item Log</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e48 ">
              <p>Represents orchestration item callout attempts.
                OrchestrationItemLog__b is a large object that includes orchestration item
                requests and responses.</p>
              <p>This object includes the following new
                fields:</p>
              <ul>
                <li>
                  <p>Actual Number Of Retries: The
                    number of orchestration retries initiated by the orchestration
                    item.</p>
                </li>

                <li>
                  <p>Orchestration Item: The
                    orchestration item associated with the orchestration item log.</p>
                </li>

                <li>
                  <p>Orchestration Item Type: The type
                    of orchestration item. Possible values include Callout, Push Event, Auto
                    Task, Milestone, Manual Task.</p>
                </li>

                <li>
                  <p>Request: The orchestration item
                    request JSON or XML data.</p>
                </li>

                <li>
                  <p>Response: The orchestration item
                    response JSON or XML data.</p>
                </li>

                <li>
                  <p>State: The state of the
                    orchestration item.</p>
                </li>

                <li>
                  <p>System Interface: The system
                    interface associated with the orchestration item log.</p>
                </li>

                <li>
                  <p>Timestamp (Completed): The date and
                    time at which the orchestration item was moved to the Completed
                    state.</p>
                </li>

                <li>
                  <p>Timestamp (Ready): The date and
                    time at which the orchestration item was moved to the Ready
                    state.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406658e156">
              <p style="margin-bottom:0;">Enhanced Data Model Objects</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406658e162">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e156 ">
              <p style="margin-bottom:0;">Async Process</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e162 ">
              <p>This object includes the following new fields:</p>
              <ul>
                <li>
                  <p>Last Step Finish Process Additional
                    Data: The AdditionalData returned by the finishProcess last
                    executed.</p>
                </li>

                <li>
                  <p>Technical Message: Technical details
                    about the Async Engine execution.</p>
                </li>

                <li>
                  <p>UUID: Universally unique
                    identifier.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e156 ">
              <p style="margin-bottom:0;">Async Process Job</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e162 ">
              <p>This object includes the following new field:</p><a name="insurance_data_model_updates_for_vlocity_insurance_spring__22__uuid-9e562a30-6077-d2b9-7db0-8201b233cd19_itemizedlist-idm3283290013266144"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_spring__22__uuid-9e562a30-6077-d2b9-7db0-8201b233cd19_itemizedlist-idm3283290013266144">
                <li>
                  <p>Technical Message: Technical details
                    about the Async Engine execution.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e156 ">
              <p style="margin-bottom:0;">Async Process Step</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e162 ">
              <p>This object includes the following new field:</p><a name="insurance_data_model_updates_for_vlocity_insurance_spring__22__uuid-9e562a30-6077-d2b9-7db0-8201b233cd19_itemizedlist-idm3283290013350616"><!-- --></a>
              <ul id="insurance_data_model_updates_for_vlocity_insurance_spring__22__uuid-9e562a30-6077-d2b9-7db0-8201b233cd19_itemizedlist-idm3283290013350616">
                <li>
                  <p>Technical Message: Technical details
                    about the Async Engine execution.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e156 ">
              <p style="margin-bottom:0;">Attribute Assignment</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e162 ">
              <p>This object includes the following new field:</p>
              <ul>
                <li>
                  <p>Override Context: Path and other
                    override information that helps to uniquely identify and match an override
                    Attribute Assignment record while migrating data between orgs using the
                    IDX tool.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e156 ">
              <p style="margin-bottom:0;">Cached API Response</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e162 ">
              <p>This object includes the following new field:</p>
              <ul>
                <li>
                  <p>Status: Validity of cache
                    records.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e156 ">
              <p style="margin-bottom:0;">Order Group</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e162 ">
              <p>This object includes the following new field:</p>
              <ul>
                <li>
                  <p>Selected Assets Common Configuration:
                    Common configuration JSON object related to selected assets in group
                    members.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e156 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e162 ">
              <p>This object includes the following new field:</p>
              <ul>
                <li>
                  <p>Force Supplementals: An internal flag
                    for accepting Order changes after the Point Of No Return (PONR).</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e156 ">
              <p style="margin-bottom:0;">Quote Group</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406658e162 ">
              <p>This object includes the following new fields:</p>
              <ul>
                <li>
                  <p>Opportunity Group: Specifies the
                    corresponding Opportunity Group from which this record is created.</p>
                </li>

                <li>
                  <p>Selected Assets Common Configuration:
                    Specifies the common configuration JSON object related to selected assets
                    in group members.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>