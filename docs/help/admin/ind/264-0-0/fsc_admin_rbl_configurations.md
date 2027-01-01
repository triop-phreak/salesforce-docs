---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d8c17007eca643788064ce9dbe89133b79a607a4ecbcbd83e97d0ee901fa137
title: Rollup By Lookup Configuration and Criteria Fields (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rbl_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06af371d4f1193df216068687ac7d5abab72a1b6c98c840268e2c79b3de42417
description: Use Rollup By Lookup Configuration and Rollup By Lookup Criteria fields to control when RBL rules are triggered.
products:
  - Financial Services
release: "264"
---
# Rollup By Lookup Configuration and Criteria Fields (Managed Package)

Use Rollup By Lookup Configuration and Rollup By Lookup Criteria fields to control when RBL rules are triggered.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Changes in records don’t always trigger active RBLs rules. Three general conditions are evaluated.

1. Are the **Enable Group Record Rollups** and **Enable Rollup Summary** Wealth Management Config custom settings selected for the user who made the change?
2. Is the record type ID for the affected record included in the RBL?
3. If there’s a Where Clause, does it evaluate to true?

When all three conditions are true, either the appropriate RBL rules are triggered to run or an Apex job that will trigger the appropriate rules is queued.

RBL rules are made up of two Financial Services Cloud objects: Rollup By Lookup Configuration and Rollup By Lookup Filter Criteria. Rollup By Lookup Configurations define rules for calculating rollup fields. Rollup By Lookup Filter Criteria define criteria for calculating rollups.

![Rollup By Lookup Configuration Modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_RBL_config.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Rollup By Lookup Configuration Fields">
      <caption>Rollup By Lookup Configuration Fields</caption>
      <colgroup>
        <col style="width:17.006802721088434%">
        <col style="width:30.102040816326532%">
        <col style="width:52.89115646258503%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50319e124">Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50319e127">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50319e130">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">Active</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">Indicates whether the rule is active.</td>


          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e130 ">When the rule is active and all conditions are true, the rule is triggered to run or
            will queue an Apex job.</td>


        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">Field to Rollup From</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">The field to aggregate.</td>

          <td data-label="Example" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d50319e130 ">
            <p>RBLforAUMClientPrimaryOwner can be triggered when a change is made to
              either the Managed__c or the Balance__c fields on a financial account,
              RBLforAUMClientPrimaryOwner rolls up the Balance__c on all related financial accounts with a
              record type of InvestmentAccount. It does this for the primary owner, and writes the result
              to the TotalAUMPrimaryOwner__c field of the primary owner’s account record
            </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> RBLforAUMClientPrimaryOwner, RBLforAUMHH, and RBLForFARforAUMClientPrimaryOwner all
                  roll up to the TotalAUMPrimaryOwner__c field on the Account object so activate only one of
                  the three rules.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">From Object</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">The source object that provides the Lookup Field and, for all objects except Financial
            Account Role, the Field to Rollup From. For Financial Account Role objects, the Field to
            Rollup From is on the financial account records related to the financial account role
            record.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">From Record Type </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">The specific source object record types to aggregate (if specified).</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">Lookup Field</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">
            <p>The type of rollup to do. Rollup types include:</p>
            <ul>
              <li>Group-level household lookup on Assets and Liabilities, Claims, Financial Accounts, and
                Insurance Policies objects. Lookup Field is set to Household__c.</li>
              <li>Client-level lookup on Financial Account and Assets and Liabilities objects. Lookup
                Field is set to PrimaryOwner__c for the primary owner lookup and JointOwner__c for the
                joint owner lookup. </li>
              <li>Client-level lookup on Financial Account Role objects. Lookup Field is set to
                PrimaryOwner__c for the primary owner lookup and JointOwner__c for the joint owner
                lookups.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">Rollup Operation</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">
            <p>Specifies the type of operation for the aggregation. Valid operations are:.</p>
            <ul>
              <li>Sum</li>
              <li>Max</li>
              <li>Min</li>
              <li>Avg</li>
              <li>Count</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">Field to Roll Up To</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">The target object field to update with the aggregated information.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">To Object</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">The target object for the aggregated information. All packaged RBLs update a field on
            the Account object.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">Fields Triggering Update </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">The fields on the source object that can trigger an update. When left blank, any edit
            on the source object can invoke a rollup recalculation.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e124 ">Where Clause</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e127 ">The filter criteria clause. The clause can also be a logic statement with two or more
            filter criteria. When left blank, any changes to the source object or the specified
            triggering fields can invoke a rollup recalculation.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e130 ">RBLforAUMClientPrimaryOwner has one filter criteria that’s defined in the A-05 rollup
            by lookup filter criteria record.</td>

        </tr>
      </tbody>
    </table>

![Rollup By Lookup Configuration Modal Related and Rollup By Lookup Filter Criteria Modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_rbl_criteria.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Rollup By Lookup Filter Criteria Fields">
      <caption>Rollup By Lookup Filter Criteria Fields</caption>
      <colgroup>
        <col style="width:17.006802721088434%">
        <col style="width:30.102040816326532%">
        <col style="width:52.89115646258503%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50319e286">Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50319e289">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50319e292">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e286 ">Field Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e289 ">The field to evaluate. </td>

          <td data-label="Example" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d50319e292 ">In <span>Financial Services Cloud</span>, the Managed__c indicates whether a financial
            account is managed. RBLforAUMClientPrimaryOwner can only be triggered for managed financial
            accounts. In this case RBLforAUMClientPrimaryOwner is only triggered when Managed__c must
            equals true</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e286 ">Operator</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e289 ">The operation for the criteria.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e286 ">Field Value</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e289 ">The value used to evaluate the criteria.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e286 ">Parent Configuration</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50319e289 ">The Rollup By Lookup Configuration that the filter criteria applies to.</td>

        </tr>
      </tbody>
    </table>