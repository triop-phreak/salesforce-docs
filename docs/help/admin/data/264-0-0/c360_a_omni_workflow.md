---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8264d1b3854066bacb2f337576a111eb202ddde623741c8349d341ee981856c1
title: Omnichannel Journey Solution Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_omni_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_omni_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6155bff7e8e385a34c2d26c3acbef66fb31d78866a714e41d8ed228c64086aa8
description: Review the solution workflow for creating an omnichannel journey in Marketing Cloud Engagement using data from Data 360.
products:
  - Data 360
release: "264"
---
# Omnichannel Journey Solution Workflow

Review the solution workflow for creating an omnichannel journey in Marketing Cloud Engagement using data from Data 360.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d186627e41">Stage Data in <span>Data 360</span></th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d186627e46">Create an Omnichannel Audience in <span>Data 360</span></th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d186627e51">Configure Journey Settings in Marketing Cloud Engagement</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Stage Data in Data 360" class="slds-cell-wrap" style="vertical-align:top;" headers="d186627e41 ">
            <ul>
              <li>Define match rules for Identity Resolution to relate separate Individuals</li>

              <li>To prioritize values for Unified Individual, define Reconciliation Rules</li>

              <li>To select the MobilePush SubscriberKey, create a Calculated Insight </li>

            </ul>
          </td>

          <td data-label="Create an Omnichannel Audience in Data 360" class="slds-cell-wrap" style="vertical-align:top;" headers="d186627e46 ">
            <ul>
              <li>Create a segment to qualify the correct Unified Individuals</li>

              <li>Activate the audience with applicable contact points and attributes </li>

            </ul>
          </td>

          <td data-label="Configure Journey Settings in Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d186627e51 ">
            <ul>
              <li>Update the send relationship on the activated data extension</li>

              <li>Configure journey entry to use the activated data extension audience</li>

              <li>Configure journey settings to use the desired send address</li>

              <li>Add consent or preference filters as needed</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>