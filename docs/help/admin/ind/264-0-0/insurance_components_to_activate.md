---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 622244dffbdd871de725962412ba284ed24b9416d5da59cce8354b42b43da9dd
title: Components to Activate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_components_to_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_components_to_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2e2316974d35d33f995dc73b9697d4f7d5edc3d450800eb1180b035d9f9b8c4
description: Activate the required OmniScripts, FlexCards, flows, and batch jobs for enrollment, termination, and quoting processes.
products:
  - Insurance
release: "264"
---
# Components to Activate

Activate the required OmniScripts, FlexCards, flows, and batch jobs for enrollment, termination, and quoting processes.

Here's a list of components you must activate:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244762e43">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244762e46">Component Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244762e49">Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244762e52">API Name</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d244762e43 ">Large Group Enrollment</td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">Flow</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">LG Enrollment Flow</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">LG_Enrollment_Flow</td>

        </tr>
        <tr class="">
          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">Batch Job</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">Insurance Enrollment</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">Insurance_Enrollment</td>

        </tr>
        <tr class="">
          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">OmniScript</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">LGE/enrollmentProcess</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">NA</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d244762e43 ">Large Group Quoting</td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">Flow</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">Large Group Quoting Census Rating</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">Large_Group_Quoting_Census_Rating</td>

        </tr>
        <tr class="">
          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">Flow</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">Finish Processing Large Group Quote Census Rating</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">Finish_Processing_Large_Group_ Quote_Census_Rating</td>

        </tr>
        <tr class="">
          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">Batch Job</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">Census Rating</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">CensusRating</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e43 ">Contract Creation</td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">OmniScript</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">InsGVB/CreateContract</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">NA</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d244762e43 ">New Hire Enrollment</td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">Flow</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">LG Enrollment Flow</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">LG_Enrollment_Flow</td>

        </tr>
        <tr class="">
          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">Batch Job</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">Insurance Enrollment</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">Insurance_Enrollment</td>

        </tr>
        <tr class="">
          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e46 ">OmniScript</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e49 ">LGE/newHireEnrollmentProcess</td>

          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d244762e52 ">NA</td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip Even after activating these components, if one of the processes does not run as expected, try deactivating the existing component and activate it again.