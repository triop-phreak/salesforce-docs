---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46f4f81d2e946af02daf54ace77cc97d203ea09290893b14f513856676316831
title: Segment Membership DMO Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segment_membership_dmo_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segment_membership_dmo_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 174a927526c12b6395e021a196aa4f6b4fd5435425f9d7526a7d3010ffea3eb9
description: The segment membership DMO has these object-level and field-level schema attributes. These fields are available in the latest and history segment membership DMOs.
products:
  - Data 360
release: "264"
---
# Segment Membership DMO Schema

The segment membership DMO has these object-level and field-level schema attributes. These fields are available in the latest and history segment membership DMOs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42820e38">Object Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42820e41">Value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42820e44">Examples</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e38 "> Object Label </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e41 ">
            <p>Dynamically generated</p>
            <p style="margin-bottom:0;"> '[SegmentOnProfileDMOLabel] - [Member DMO Type]'</p>
          </td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e44 ">
            <p>Individual - Latest </p>
            <p style="margin-bottom:0;">Unified Individual - History</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e38 "> API Name </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e41 ">
            <p>Dynamically generated</p>
            <p style="margin-bottom:0;">'[SystemGeneratedDMOName]_[DMOType]__dlm'</p>
          </td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e44 ">
            <p>Individual_Unified_SM_dlm</p>
            <p style="margin-bottom:0;"> Individual_Unified_SMH__dlm </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e38 "> Category</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e41 ">SEGMENT_MEMBERSHIP</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e44 ">–</td>

        </tr>
        <tr class="">
          <td data-label="Object Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e38 "> Type </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e41 ">Segment_Membership</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e44 ">–</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42820e126">Field Attribute </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42820e129">Field API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42820e132">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42820e135">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e126 ">Id </td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e129 ">Id__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e132 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e135 ">Foreign key to the identifier of the segment-on profile DMO (for example,
            Individual.Id__c) </td>

        </tr>
        <tr class="">
          <td data-label="Field Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e126 ">Key Qualifier Id</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e129 ">KQ_Id__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e132 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e135 ">Key qualifier of the Segment On target object</td>

        </tr>
        <tr class="">
          <td data-label="Field Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e126 "> Segment Id </td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e129 ">Segment_Id__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e132 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e135 ">ID of the processed or published segment</td>

        </tr>
        <tr class="">
          <td data-label="Field Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e126 ">Snapshot Type </td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e129 ">Snapshot_Type__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e132 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e135 ">Method used to evaluate membership (F = Full Snapshot) </td>

        </tr>
        <tr class="">
          <td data-label="Field Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e126 ">Delta Type</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e129 ">Delta_Type__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e132 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e135 ">
            <p>The Delta Type is available only for the history segment membership DMO and compares
              whether a member was added, removed, or persisted between the previous and most recent
              publish events.</p>
            <ul>
              <li>New–The profile wasn’t in the previous snapshot.</li>
              <li> Existing–The profile was included in the previous snapshot.</li>
              <li> Removed–The profile is no longer a member of the segment but was present in the
                previous snapshot. </li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e126 ">Timestamp </td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e129 ">Timestamp__c </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e132 ">DateTime</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e135 ">Date and time when the segment was last run</td>

        </tr>
        <tr class="">
          <td data-label="Field Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e126 ">Version Stamp</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e129 "> Version_Stamp__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e132 ">DataTime</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42820e135 ">Version of the segment definition at the time of the last run</td>

        </tr>
      </tbody>
    </table>