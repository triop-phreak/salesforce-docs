---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abe410e20929a8747022134927d297f36dbba4adc46bdc16baf7aa1775c97636
title: Services for Individual Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_services_for_individual_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_services_for_individual_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86c434bc742c230e8412a168012c539bd9e4791bd843f968c83ba76a6ea14a25
description: Use these services to configure the workflow for individual enrollment, or use custom implementation according to your business requirement.
products:
  - Insurance
release: "264"
---
# Services for Individual Enrollment

Use these services to configure the workflow for individual enrollment, or use custom implementation according to your business requirement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171413e38">Functionality Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171413e41">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171413e44">Service To Use</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Functionality Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e38 ">Get Member Information</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e41 ">Get the existing personal information, selected plans, and coverages of the group census members.</td>

          <td data-label="Service To Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e44 ">
            <code>InsCensusServiceStd.getMembersWithPlans</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Functionality Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e38 ">Get Eligible Plans for Selection</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e41 ">Get the eligible plans for a member based on the contract and the group class assigned to the member.</td>

          <td data-label="Service To Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e44 ">
            <code>InsGroupClassService.GetGroupClassesByContract</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Functionality Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e38 ">Add a Dependent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e41 ">Add a new dependent to the primary member.</td>

          <td data-label="Service To Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e44 ">
            <code>InsCensusServiceStd.addMembers</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Functionality Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e38 ">Delete a Dependent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e41 ">Delete any existing dependent member along with the dependent member’s selected plans.</td>

          <td data-label="Service To Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e44 ">
            <code>InsCensusServiceStd.deleteMembersWithPlans</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Functionality Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e38 ">Update Dependent Information</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e41 ">Update the personal information of an existing dependent member.</td>

          <td data-label="Service To Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e44 ">
            <code>InsCensusServiceStd.updateMembersWithPlans</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Functionality Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e38 ">Get Member-level Premium</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e41 ">Rate the selected plan based on the coverage selection for each member along with employee and employer contribution.</td>

          <td data-label="Service To Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e44 ">
            <code>InsEnrollmentServiceStd.getRatedGroupProducts</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Functionality Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e38 ">Save Member Plans and Coverage Selections</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e41 ">
            <p>Add or update the plans selected by the group census members. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You must save the plans before calling the enrollment functionality.</div>
              </div>
            </div>
          </td>

          <td data-label="Service To Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e44 ">
            <code>InsCensusServiceStd.updateMembersWithPlans</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Functionality Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e38 ">Enroll a Family</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e41 ">Enroll the group census members and associated dependents, and then issue the policy.</td>

          <td data-label="Service To Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d171413e44 ">
            <code>InsEnrollmentServiceStd.enrollFamily</code>
          </td>

        </tr>
      </tbody>
    </table>