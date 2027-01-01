---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e53cd7dad2b7831aa43f8ae7b9076b9467848eab8ca748f4319267b9a4a4900
title: Process Fundraising Records Automatically with Batch Management in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_process_records_automatically_with_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_process_records_automatically_with_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9927d85452d1694af30507434a3423bdd73c9966a38564de11087c24f8f6926
description: Set up Batch Management to streamline your fundraising operations. Batch Management lets you automate record processing in scheduled flows, so you can manage a high volume of standard and custom object records efficiently. Create batch jobs and set filter criteria to select records for processing. Track the progress and status of batch jobs and their components after execution.
products:
  - Nonprofit
release: "264"
---
# Process Fundraising Records Automatically with Batch Management in Nonprofit

Set up Batch Management to streamline your fundraising operations. Batch Management lets you automate record processing in scheduled flows, so you can manage a high volume of standard and custom object records efficiently. Create batch jobs and set filter criteria to select records for processing. Track the progress and status of batch jobs and their components after execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33815e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33815e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33815e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33815e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33815e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33815e82 ">To set up Batch Management:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d33815e85 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
          </td>

        </tr>
      </tbody>
    </table>

To automate the processing of records in scheduled flows, set up [Batch Management](https://help.salesforce.com/s/articleview?id=ind.concept_batch_management.htm&type=5).