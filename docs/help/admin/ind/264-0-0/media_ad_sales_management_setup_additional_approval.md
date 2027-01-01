---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f149c249fcc032ab75b9868b2a5a78a6f6bfe84e12a8f69ffbf6e0875a4f599c
title: Advanced Approvals for Your Advertising Sales Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_additional_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_additional_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ab8c1855682aa20a97a4cb89032b776b8db3e112baf7f257e32f357b5d99395
description: Admins can utilize the capabilities of Advanced Approvals to automate the process of managing internal approvals for media plans from departments such as the finance team or the legal team.
products:
  - Media
release: "264"
---
# Advanced Approvals for Your Advertising Sales Business

Admins can utilize the capabilities of Advanced Approvals to automate the process of managing internal approvals for media plans from departments such as the finance team or the legal team.

## Learn about Advanced Approvals

Use these resources to familiarize yourself with how to set up and managed approval processes with Advanced Approvals:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58870e47">Resource</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58870e50">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e47 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_approvals_personas.htm&amp;language=en_US" target="_blank">Advanced
                Approvals Personas</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e50 ">Learn about the key personals involved in setting up Advanced
              Approvals and managing approvals, and the permissions that each
              persona required.</td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e47 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_types_of_approvals.htm&amp;language=en_US" target="_blank">Types of Approval
                    Workflows</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_building_blocks_of_advanced_approvals.htm&amp;language=en_US" target="_blank">Building Blocks of
                    Advanced Approvals</a></li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e50 ">Learn about types of approvals that you design and the key
              concepts of Advanced Approvals.</td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e47 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_design_advanced_approvals.htm&amp;language=en_US" target="_blank">Design Advanced
                Approvals</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e50 ">Understand how you can design flows that automate the process of
              managing the lifecycle of media plan approvals.</td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e47 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_manage_advanced_approvals.htm&amp;language=en_US" target="_blank">Manage Advanced
                Approvals</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e50 ">Acquaint yourself with how sales reps and media plan approvers
              can use the Approvals app to track approval requests.</td>

          </tr>
        </tbody>
      </table>

## Common Approval Process Scenarios for Ad Sales Businesses

 
| Use Case | example |
| --- | --- |
| The different members of the finance department must approve the media plan based on the budget of the media plan. | Create an approval process that routes media plans to different approvers in the finance team based on the budget of media plans. |
| The creative team has to approve ad placements that require new creative assets. | Use a custom field on the Quote Line Item object to indicate if ad placements require new creative assets. Create an approval process that routes the media plan along with the details of the ad placements that require new creatives to the creative team. |
| The legal team must approve ad placements where the targeting criteria uses protected characteristics such as gender. | Create an approval process that filters media plans based on related Ad Quote Line Target Value records that consist of target values related to gender identification and send the media plans along with the related account, opportunity, and targeting value information to the legal team for review. |
| The approval workflow follows an organization hierarchy where the finance team must approve media plans before they go to the legal team's approval. | Create a serial approval process that chains the approval steps in the hierarchical sequence. |
| The approval workflow follows parallel workflow where media plans are sent to the finance team and the legal team at the same time for approval. | Create a parallel approval process that has unique parallel stages for each of the approvers. |

![Example of Media Plan Approval Process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example of Media Plan Approval Process

Gotham Media wants to ensure that all media plans are sent to the finance team for a budgetary audit. In the finance team, media plans with a budget of US $10,000 is sent to budget analysts and media plans with a budget of above $10,000 is sent to the financial controller. When the status of media plans are set the Sent for Approval, the approval process is launched. Here's a high-level steps involved in setting up the approval process based on Gotham Media's requirements:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58870e212">Sequence Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58870e215">Step</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e212 ">1</td>

                <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e215 ">Add a picklist value named Sent for Approval on the Status field
                  of the Quote object.</td>

              </tr>
              <tr class="">
                <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e212 ">2</td>

                <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e215 ">
                  <p>Create and activate an autolaunched flow to get the details of
                    the media plan from objects such as Quote, Ad Quote Line, and Ad
                    Quote Line Target Value based on the information that's required by
                    the approver.</p>
                  <p style="margin-bottom:0;">Use output type variables to store media plan
                    details that you require in the approval workflow such as
                    budget.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e212 ">3</td>

                <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e215 ">
                  <p>Create and activate a Record-Triggered Flow Approval Process type
                    flow to send media plans for approval with these configurations:</p>
                  <ul>
                    <li>Configure the flow start criteria to ensure that the flow is
                      executed when the status of quotes are set updated to Sent
                      for Approval.</li>

                    <li>Add a Stage element with a step of the type Background Step
                      and select the autolaunched flow that you activated in the
                      previous step to get the quote details.</li>

                    <li>Add a Decision element to configure the conditions using the
                      output variables from the autolaunched flow that decide
                      whether media plans are routed to budget analysts or
                      financial controller for approval.</li>

                    <li>Add Stage element with a step of the type Approval Step for
                      each decision path and configure details such as which user
                      to send the approval requests to and the email content.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e212 ">4</td>

                <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58870e215 ">
                  <p>Create and activate triggered flow to notify media planners and
                    sales reps when a media plan is approved with these configurations:</p>
                  <ul>
                    <li>Configure the flow start criteria to ensure that the flow is
                      executed when the status of a approval work items are
                      updated to Sent for Approved.</li>

                    <li>Configure elements in the flow that notify media planners or
                      sales reps to inform them that their media plans have been
                      approved.</li>

                  </ul>
                  <p style="margin-bottom:0;">You can also customize the flow to inform users in case if
                    their media plan approval is rejected.</p>
                </td>

              </tr>
            </tbody>
          </table>