---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f9953ab7d88f38bea6b7837bab4be56ca8f48f0ccf96d23fda954e7ceed25e1
title: Data Model Updates for Insurance Winter '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6730fadcf45f3084ef0cc1291c8197c16bf3cdb14b43217d1162b47a1c981cf4
description: Explore new and enhanced data model objects for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance Winter '23

Explore new and enhanced data model objects for this release.

## New Data Model Object

We added this new object to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204007e44">
              <p style="margin-bottom:0;">New Data Model Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204007e50">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e44 ">
              <p style="margin-bottom:0;">Configuration Snapshot</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e50 ">
              <p>Allows you to track or manage multiple versions of cacheable datasets linking to snapshot ID with varying effectivity.
                Supports zero downtime during cache generation for the APIs using cached datasets.</p>
              <p>This object includes these new
                fields:</p>
              <ul>
                <li>
                  <p>Configuration Snapshot Id: Auto generated number to represent the cached dataset.</p>
                </li>

                <li>
                  <p>Effective End Date: End date of the linked cached dataset through snapshot ID.</p>
                </li>

                <li>
                  <p>Effective Start Date: Start date of the linked cached dataset through snapshot ID.</p>
                </li>

                <li>
                  <p>Status: Status of the configuration snapshot, which helps to track the status of cached/caching dataset with following states. Possible values: Processing, Ready, Active, Expired, Aborted</p>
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
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204007e129">
              <p style="margin-bottom:0;">Enhanced Data Model Objects</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204007e135">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e129 ">
              <p style="margin-bottom:0;">CachedAPIResponse__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e135 ">
              <p>This object includes the following new field:</p><a name="insurance_data_model_updates_for_winter_23__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3284959669557033"><!-- --></a>
              <ul id="insurance_data_model_updates_for_winter_23__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3284959669557033">
                <li>
                  <p>ConfigurationSnapshotId: Auto generated number to represent the cached dataset.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e129 ">
              <p style="margin-bottom:0;">FulfilmentRequestLine__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e135 ">
              <p>This object includes the following new fields:</p>
              <ul>
                <li>
                  <p>Attribute Selected Values: Use this field when JSONAttribute V2 feature is turned on. It contains the attribute values of the line item encoded in a JSON format. </p>
                </li>

                <li>
                  <p>Is Migrated: Indicates whether a migration process is applied or not for a specific fulfillment request line.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e129 ">FulfilmentRequestLineDecompRelationship__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e135 ">
              <p>This object includes the following new field:</p>
              <ul>
                <li>
                  <p>Decomposition Relationship Metadata: Decomposition relationship metadata for this fulfillment request line.</p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e129 ">
              <p style="margin-bottom:0;">InventoryItem__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e135 ">
              <p>
                This object includes the following new fields:
              </p><a name="insurance_data_model_updates_for_winter_23__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3283306446371356"><!-- --></a>
              <ul id="insurance_data_model_updates_for_winter_23__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3283306446371356">
                <li>
                  <p>Attribute Selected Values: Use this field when JSONAttribute V2 feature is turned on. It contains the attribute values of the line item encoded in a JSON format. </p>
                </li>
                <li>
                  <p>Is Migrated: Indicates whether a migration process is applied or not for a specific fulfillment request line. </p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e129 ">Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e135 ">
              <p>This object includes the following new field:</p>
              <ul>
                <li>
                  <p>Orchestration Method: The method used for order management decomposition and orchestration.</p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e129 ">ProductRequirement__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d204007e135 ">
              <p>This object includes the following new fields:</p>
              <ul>
                <li>
                  <p>False Action: The Vlocity Action associated with the Product Requirement. This action executes when the underwriting rule is false.</p>
                </li>
                <li>
                  <p>False Message: The message presented when the underwriting rule is false.</p>
                </li>
                <li>
                  <p>Rule Scope: The insured item types on which the rule executes.</p>
                </li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>