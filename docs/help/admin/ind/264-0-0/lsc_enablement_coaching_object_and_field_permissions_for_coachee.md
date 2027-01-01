---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef18e8212ced8cddf04ebc90f965c1ff00d4c213499c38c01605b6db96ff6b6a
title: Object and Field Permissions for a Coachee
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_object_and_field_permissions_for_coachee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_object_and_field_permissions_for_coachee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c4d020ba9bda85ac00d38330700d000e44c68bb5ce8bac2064d1bb52316d513
description: Grant coachees access to the objects and fields required to view events, complete self-evaluations, and acknowledge coaching feedback.
products:
  - Life Sciences
release: "264"
---
# Object and Field Permissions for a Coachee

Grant coachees access to the objects and fields required to view events, complete self-evaluations, and acknowledge coaching feedback.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To quickly configure these object and field permissions for a coachee, [assign the required permission sets](https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_configure_access.htm&release=264.0.0&type=5 "Provide business admins, coaches, and coachees with the role-specific access required to participate in enablement coaching events. Create coach access from the standard field sales representative permission set so that only designated users can create and manage coaching events.") .

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:22.580645161290324%">
        <col style="width:19.35483870967742%">
        <col style="width:41.93548387096775%">
        <col style="width:16.12903225806452%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158259e81">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158259e84">Object Permission</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158259e87">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158259e90">Field Permission</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e81 ">Assessment</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e84 ">Read, Create, Edit</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Assessment Language</p>
              </li>

              <li>
                <p>Assessment Staged Data</p>
              </li>

              <li>
                <p>Assessment Status</p>
              </li>

              <li>
                <p>Completed Date</p>
              </li>

              <li>
                <p>Identifier</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Omni Process</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

              <li>
                <p>Parent Assessment</p>
              </li>

              <li>
                <p>Response Context</p>
              </li>

              <li>
                <p>Score</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Assessment Definition</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Effective Date</p>
              </li>

              <li>
                <p>Expiration Date</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Saved For Later</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Assessment Definition</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Active</p>
              </li>

              <li>
                <p>Approval Date</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Display Type</p>
              </li>

              <li>
                <p>Effective From</p>
              </li>

              <li>
                <p>Effective To</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Last Revised Date</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Omni Process</p>
              </li>

              <li>
                <p>Performer Type</p>
              </li>

              <li>
                <p>Publisher</p>
              </li>

              <li>
                <p>Purpose</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Assessment Question</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Active Question Version</p>
              </li>

              <li>
                <p>Category</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Data Type</p>
              </li>

              <li>
                <p>Description</p>
              </li>

              <li>
                <p>Developer Name</p>
              </li>

              <li>
                <p>Formula Response Data Type</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Namespace</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

              <li>
                <p>Question Text</p>
              </li>

              <li>
                <p>Related Question</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Assessment Question Assignment</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Assessment Question</p>
              </li>

              <li>
                <p>Assessment Question Set</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e81 ">Assessment Question Response</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e84 ">Read, Create</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Assessment</p>
              </li>

              <li>
                <p>Assessment Question Version Choice</p>
              </li>

              <li>
                <p>Boolean Value</p>
              </li>

              <li>
                <p>Choice Value</p>
              </li>

              <li>
                <p>Currency Value</p>
              </li>

              <li>
                <p>Date Time Value</p>
              </li>

              <li>
                <p>Date Value</p>
              </li>

              <li>
                <p>Decimal Response Value</p>
              </li>

              <li>
                <p>Integer Response Value</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

              <li>
                <p>Parent Assessment Question Version</p>
              </li>

              <li>
                <p>Question</p>
              </li>

              <li>
                <p>Respondent Timezone</p>
              </li>

              <li>
                <p>Response Comment</p>
              </li>

              <li>
                <p>Response Text</p>
              </li>

              <li>
                <p>Response Type</p>
              </li>

              <li>
                <p>Response Value</p>
              </li>

              <li>
                <p>Response Value Score</p>
              </li>

              <li>
                <p>Time Value</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Enablement Coaching</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Assessment Question Set</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Developer Name</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Namespace</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Assessment Staged Data</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read, Create, Edit</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">None</td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Assessment Question Version</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Activation Date</p>
              </li>

              <li>
                <p>Active</p>
              </li>

              <li>
                <p>Assessment Question</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Data Type</p>
              </li>

              <li>
                <p>Description</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Option Source</p>
              </li>

              <li>
                <p>Response Value</p>
              </li>

              <li>
                <p>Question Text</p>
              </li>

              <li>
                <p>Response Values</p>
              </li>

              <li>
                <p>Status</p>
              </li>

              <li>
                <p>Version Number</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Assessment Question Version Choice</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Assessment Question Version</p>
              </li>

              <li>
                <p>Choice Description</p>
              </li>

              <li>
                <p>Choice Score</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Display Order</p>
              </li>

              <li>
                <p>Key</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e81 ">Enablement Coaching</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e84 ">Read, Edit</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Planned Start Date Time</p>
              </li>

              <li>
                <p>Status</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Acknowledgement Enabled</p>
              </li>

              <li>
                <p>Assessment Definition</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Logged In Attendee Role</p>
              </li>

              <li>
                <p>Planned End Date Time</p>
              </li>

              <li>
                <p>Previous Enablement Coaching</p>
              </li>

              <li>
                <p>Self Evaluation Enabled</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e81 ">Enablement Coaching Attendee</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e84 ">Read, Edit</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Acknowledged Date</p>
              </li>

              <li>
                <p>Attendee</p>
              </li>

              <li>
                <p>Attendee Role</p>
              </li>

              <li>
                <p>Comments</p>
              </li>

              <li>
                <p>Enablement Coaching</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e81 ">Enablement Coaching Session</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Enablement Coaching Related Record</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Omni Process</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Active</p>
              </li>

              <li>
                <p>AI Generated Description</p>
              </li>

              <li>
                <p>Description</p>
              </li>

              <li>
                <p>Designer Customization Type</p>
              </li>

              <li>
                <p>Discovery Framework Usage Type</p>
              </li>

              <li>
                <p>Embedding Payload</p>
              </li>

              <li>
                <p>Integration Procedure</p>
              </li>

              <li>
                <p>Integration Procedure Input</p>
              </li>

              <li>
                <p>Integration Procedure Output</p>
              </li>

              <li>
                <p>Integration Procedure Signature Available</p>
              </li>

              <li>
                <p>Language</p>
              </li>

              <li>
                <p>Last Preview Page</p>
              </li>

              <li>
                <p>Managed Using Standard Designer</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Namespace</p>
              </li>

              <li>
                <p>Omni Process Key</p>
              </li>

              <li>
                <p>Omni Process Type</p>
              </li>

              <li>
                <p>Override Key</p>
              </li>

              <li>
                <p>Owner</p>
              </li>

              <li>
                <p>Property Set Configuration</p>
              </li>

              <li>
                <p>Required Permission</p>
              </li>

              <li>
                <p>Response Cache Type</p>
              </li>

              <li>
                <p>Sub Type</p>
              </li>

              <li>
                <p>Type</p>
              </li>

              <li>
                <p>Unique Name</p>
              </li>

              <li>
                <p>Version Number</p>
              </li>

              <li>
                <p>Web Component Key</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Omni Process Assessment Question Version</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Assessment Question Version</p>
              </li>

              <li>
                <p>Created By</p>
              </li>

              <li>
                <p>Created Date</p>
              </li>

              <li>
                <p>Last Modified By</p>
              </li>

              <li>
                <p>Last Modified Date</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Omni Process</p>
              </li>

              <li>
                <p>Omni Process Element</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

              <li>
                <p>Prefill Question Weight</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">Omni Process Element</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Active</p>
              </li>

              <li>
                <p>API Name</p>
              </li>

              <li>
                <p>Description</p>
              </li>

              <li>
                <p>Designer Customization Type</p>
              </li>

              <li>
                <p>Discovery Framework Usage Type</p>
              </li>

              <li>
                <p>Level</p>
              </li>

              <li>
                <p>Omni Process</p>
              </li>

              <li>
                <p>Omni Process Version Number</p>
              </li>

              <li>
                <p>Parent Element</p>
              </li>

              <li>
                <p>Parent Element Name</p>
              </li>

              <li>
                <p>Parent Element Type</p>
              </li>

              <li>
                <p>Property Set Configuration</p>
              </li>

              <li>
                <p>Sequence Number</p>
              </li>

              <li>
                <p>Type</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e81 ">OmniScript Saved Session</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e84 ">Read, Create, Edit</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e87 ">
            <ul>
              <li>
                <p>Content Encoded</p>
              </li>

              <li>
                <p>Last Saved Date Time</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>OmniScript</p>
              </li>

              <li>
                <p>OmniScript Locale Code</p>
              </li>

              <li>
                <p>OmniScript Sub Type</p>
              </li>

              <li>
                <p>OmniScript Type</p>
              </li>

              <li>
                <p>OmniScript Version Number</p>
              </li>

              <li>
                <p>Owner</p>
              </li>

              <li>
                <p>Related Record</p>
              </li>

              <li>
                <p>Related Type</p>
              </li>

              <li>
                <p>Relative Resume URL</p>
              </li>

              <li>
                <p>Resume URL</p>
              </li>

              <li>
                <p>Saved Session Key</p>
              </li>

              <li>
                <p>Status</p>
              </li>

              <li>
                <p>Status Category</p>
              </li>

              <li>
                <p>Web Component Enabled</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d158259e90 ">Read, Edit</td>

        </tr>
      </tbody>
    </table>