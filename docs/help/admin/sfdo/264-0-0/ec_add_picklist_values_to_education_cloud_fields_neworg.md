---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acaa83bf453e6067590e9d8c281ebf1bd1e09f8ee9a13b105573561ec088a3f6
title: Add Picklist Values to Education Cloud Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_add_picklist_values_to_education_cloud_fields_neworg.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_add_picklist_values_to_education_cloud_fields_neworg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb62ab5c29be6f5476d6b1c72c16814848c92363086500b704903d6ecf5ba51d
description: Ensure that the picklist values in the source fields are available in the target (Education Cloud) fields. If the picklist values aren't available, add the missing values manually.
products:
  - Education
release: "264"
---
# Add Picklist Values to Education Cloud Fields

Ensure that the picklist values in the source fields are available in the target (Education Cloud) fields. If the picklist values aren't available, add the missing values manually.

Add these required picklist values:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d99596e37">Domain &amp; Cluster</th>
            <th class="slds-cell-wrap" scope="col" id="d99596e40">Target Object API Name</th>
            <th class="slds-cell-wrap" scope="col" id="d99596e43">Field API Name</th>
            <th class="slds-cell-wrap" scope="col" id="d99596e46">Picklist Value</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Domain &amp; Cluster" headers="d99596e37">Domain 1 DPE 2</td>
            <td class="slds-cell-wrap" data-label="Target Object API Name" headers="d99596e40">PersonLanguage</td>
            <td class="slds-cell-wrap" data-label="Field API Name" headers="d99596e43">SpeakingProficiencyLevel</td>
            <td class="slds-cell-wrap" data-label="Picklist Value" headers="d99596e46">None</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Domain &amp; Cluster" headers="d99596e37">Domain 1 DPE 2</td>
            <td class="slds-cell-wrap" data-label="Target Object API Name" headers="d99596e40">PersonLanguage</td>
            <td class="slds-cell-wrap" data-label="Field API Name" headers="d99596e43">WritingProficiencyLevel</td>
            <td class="slds-cell-wrap" data-label="Picklist Value" headers="d99596e46">None</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Domain &amp; Cluster" headers="d99596e37">Domain 3 DPE 1</td>
            <td class="slds-cell-wrap" data-label="Target Object API Name" headers="d99596e40">Learning</td>
            <td class="slds-cell-wrap" data-label="Field API Name" headers="d99596e43">DurationUnit</td>
            <td class="slds-cell-wrap" data-label="Picklist Value" headers="d99596e46">Credit Hours</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Domain &amp; Cluster" headers="d99596e37">Domain 3 DPE 1</td>
            <td class="slds-cell-wrap" data-label="Target Object API Name" headers="d99596e40">Learning</td>
            <td class="slds-cell-wrap" data-label="Field API Name" headers="d99596e43">Type</td>
            <td class="slds-cell-wrap" data-label="Picklist Value" headers="d99596e46">
              <p>Learning Course</p>
              <p>Learning Program</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Domain &amp; Cluster" headers="d99596e37">Domain 5 DPE 1</td>
            <td class="slds-cell-wrap" data-label="Target Object API Name" headers="d99596e40">CaseParticipant</td>
            <td class="slds-cell-wrap" data-label="Field API Name" headers="d99596e43">Status</td>
            <td class="slds-cell-wrap" data-label="Picklist Value" headers="d99596e46">Active</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Domain &amp; Cluster" headers="d99596e37">Domain 6 DPE 2</td>
            <td class="slds-cell-wrap" data-label="Target Object API Name" headers="d99596e40">PersonExamination</td>
            <td class="slds-cell-wrap" data-label="Field API Name" headers="d99596e43">SubjectName</td>
            <td class="slds-cell-wrap" data-label="Picklist Value" headers="d99596e46">Overall</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Domain &amp; Cluster" headers="d99596e37">Not Applicable</td>
            <td class="slds-cell-wrap" data-label="Target Object API Name" headers="d99596e40">RecordAlert</td>
            <td class="slds-cell-wrap" data-label="Field API Name" headers="d99596e43">Severity</td>
            <td class="slds-cell-wrap" data-label="Picklist Value" headers="d99596e46">
              <p>Error</p>
              <p>Warning</p>
              <p>Info</p>
              <p>Low</p>
              <p>Medium</p>
              <p>High</p>
              <p>Urgent</p>
              <p>Normal</p>
            </td>
          </tr>
        </tbody></table>

SEE ALSO:

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)