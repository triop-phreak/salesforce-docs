---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7be431dc4748430ee8a62f8d6f3a4f6115475d29571586775dd30cbec2df8458
title: Object and Field Permissions for a Business Admin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_object_and_field_permissions_for_business_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_object_and_field_permissions_for_business_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ac425a862549023ceed638e5ddbb3422ad72df1a0ef667ec3c2de077a6c83ba
description: Grant business admins access to the objects and fields required to configure assessments, workflows, and Enablement Coaching experiences.
products:
  - Life Sciences
release: "264"
---
# Object and Field Permissions for a Business Admin

Grant business admins access to the objects and fields required to configure assessments, workflows, and Enablement Coaching experiences.

### Required Editions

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51824e68">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51824e71">Object Permission</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51824e74">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51824e77">Field Permission</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Assessment</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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
                <p>Effective Date</p>
              </li>

              <li>
                <p>Expiration Date</p>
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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
                <p>Saved For Later</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Assessment Definition</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Active</p>
              </li>

              <li>
                <p>Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Assessment Question</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Active Question Version</p>
              </li>

              <li>
                <p>Category</p>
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
                <p>Name</p>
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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
                <p>Namespace</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Assessment Question Assignment</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Assessment Question</p>
              </li>

              <li>
                <p>Assessment Question Set</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Assessment Question Response</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Developer Name</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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
                <p>Namespace</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Assessment Question Set</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Developer Name</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Owner Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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
                <p>Namespace</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Assessment Question Version</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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
                <p>Data Type</p>
              </li>

              <li>
                <p>Description</p>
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
                <p>Version Number</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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
                <p>Status</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Assessment Question Version Choice</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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
                <p>Display Order</p>
              </li>

              <li>
                <p>Key</p>
              </li>

              <li>
                <p>Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Enablement Coaching</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, View All Records</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Acknowledgement Enabled</p>
              </li>

              <li>
                <p>Actual End Date Time</p>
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
                <p>Enablement Plan Comments</p>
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Enablement Coaching Attendee</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, View All Records</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Attendee</p>
              </li>

              <li>
                <p>Attendee Role</p>
              </li>

              <li>
                <p>Enablement Coaching</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Acknowledged Date</p>
              </li>

              <li>
                <p>Comments</p>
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

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Enablement Coaching Session</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, View All Records</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Enablement Coaching Related Record</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Omni Process</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Active</p>
              </li>

              <li>
                <p>Custom HTML Templates</p>
              </li>

              <li>
                <p>Custom JavaScript</p>
              </li>

              <li>
                <p>Description</p>
              </li>

              <li>
                <p>Designer Customization Type</p>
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
                <p>Omni Process Key</p>
              </li>

              <li>
                <p>Omni Process Type</p>
              </li>

              <li>
                <p>OmniScript Embeddable</p>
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
                <p>Web Component Enabled</p>
              </li>

              <li>
                <p>Web Component Key</p>
              </li>

              <li>
                <p>Version Number</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Discovery Framework Usage Type</p>
              </li>

              <li>
                <p>Namespace</p>
              </li>

              <li>
                <p>Unique Name</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Omni Process Assessment Question Version</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Assessment Question Version</p>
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e68 ">Omni Process Compilation</td>

          <td data-label="Object Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Content</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Omni Process</p>
              </li>

              <li>
                <p>Sequence</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e68 ">Omni Process Element</td>

          <td data-label="Object Permission" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d51824e71 ">Read, Create, Edit, Delete</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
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

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read, Edit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e74 ">
            <ul>
              <li>
                <p>Discovery Framework Usage Type</p>
              </li>

            </ul>
          </td>

          <td data-label="Field Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d51824e77 ">Read</td>

        </tr>
      </tbody>
    </table>