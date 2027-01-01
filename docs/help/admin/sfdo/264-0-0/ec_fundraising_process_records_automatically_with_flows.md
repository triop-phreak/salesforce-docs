---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56a540669ce6beb1f18690c3c51fa15e7d874e88e7087b9a8572029ffe25c832
title: Process Fundraising Records Automatically with Batch Management in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_process_records_automatically_with_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_process_records_automatically_with_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1cfadd82a55619b1d0f0b591801701bd9e574b8842afd13c19ccb76c470c308
description: Set up Batch Management to streamline your fundraising operations. Batch Management lets you automate record processing in scheduled flows, so you can manage a high volume of standard and custom object records efficiently. Create batch jobs and set filter criteria to select records for processing. Track the progress and status of batch jobs and their components after execution.
products:
  - Education Cloud
release: "264"
---
# Process Fundraising Records Automatically with Batch Management in Education

Set up Batch Management to streamline your fundraising operations. Batch Management lets you automate record processing in scheduled flows, so you can manage a high volume of standard and custom object records efficiently. Create batch jobs and set filter criteria to select records for processing. Track the progress and status of batch jobs and their components after execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65394e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d65394e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d65394e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65394e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65394e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65394e85 ">To set up Batch Management:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d65394e88 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

To automate the processing of records in scheduled flows, set up [Batch Management](https://help.salesforce.com/s/articleview?id=ind.concept_batch_management.htm&type=5).