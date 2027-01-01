---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 958d9d08f175f6a0b9ca83e486d7641c6e5dd9fdff6797643fb4f67d4a248ca6
title: Case Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35af4db93ebe3365c57b233d63a84ce31278ec5cab17b46b731231d40ad9a60d
description: Case records contain information about the case progress and its associated records.
products:
  - Service Cloud
release: "264"
---
# Case Fields

Case records contain information about the case progress and its associated records.

### Required Editions

Whether a field is visible or editable, depends on your page layout and field-level security settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Some of these fields aren’t supported in Lightning Experience.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172124e57">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172124e60">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/escalation12.gif" alt="Escalated case"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Indicates that an escalation rule escalated a case. The escalation icon
              disappears when a case is closed or no longer meets escalation rule criteria.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/comment_icon.gif" alt="Comment added by Self-Service user"></span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Indicates that a customer added a comment to a case from a web portal. The icon
              appears until the case owner views the case.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Account Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Name of the account associated with a case’s contact. The name is added when
              you link the case to a contact and save the case. When updating a case, you can add
              a different account. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Asset</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">The customer’s product model. On edit pages, this field shows only assets
              associated with a case’s contact, but you can use inline editing to see a list of
              all assets on a case.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Business Hours</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Indicates the hours at which escalation actions or entitlement processes run on
              a case.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Case Currency</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">The currency for all currency amounts on a case. Amounts display in the case
              currency and are also converted to your personal currency. Only available for
              organizations that use multiple currencies.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Case Division</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">The division to which a case belongs. Division is inherited from a case’s
              contact. If it has no contact, it’s set to the default global division. Only
              available in organizations that use divisions to segment data.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Case Number</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Unique number assigned to the case. Numbers start at 1000 and are read only,
              but administrators can change the format. Case numbers often increase sequentially,
              but sometimes they skip numbers in a sequence.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Case Owner</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">User assigned to own a case.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Case Record Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Field name that determines the picklist values available on a case. Record
              types are often related to a support process.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Case Source</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">
              <p>Polymorphic field used to look up multiple entities based on supported and
                enabled functionality. The feature that triggers Case creation (Social Post, Email
                Message, and so on) auto-populates the field. </p>
              <p style="margin-bottom:0;">All fields related to these
                entities are present during rule creation (Workflow, Assignment, Process,
                Auto-Response, Escalation, and so on), even when null on workflow rule execution.
                Considering that you cannot relate to multiple entities at once, this field
                represents the different relationships between records. Also, their filter
                criteria are the same for every record that yields unexpected results across Case
                records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Closed by Self-Service User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Indicates if a case’s contact closed the case from a web portal. This field is
              read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Closed When Created</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Indicates if a case was closed during creation using the <strong class="uicontrol">Save and
                Close</strong> button. This field is read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Contact Email</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Email address of a case’s contact. The address is added when you add a contact
              to a case. This field is read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Contact Fax</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Fax number of a case’s contact. This number is added when you add a contact to
              a case. This field is read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Contact Mobile</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Mobile phone number of a case’s contact. The number is added when you add a
              contact to a case. This field is read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Contact Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Name of a case’s contact.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Contact Phone</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Phone number of a case’s contact. The number is added when you add a contact to
              a case. This field is read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Created By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">User who created a case, including creation date and time. This field is read
              only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Custom Links</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Lists of custom links for cases created by an administrator.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Date/Time Closed</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Date and time that a case was closed. This field is read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Date/Time Opened</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Date and time that a case was opened. This field is read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Description</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Description of a case,- usually a customer question or feedback. This field can
              store up to 32 KB of data, but only the first 255 characters display in
              reports.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Entitlement Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Name of an entitlement added to a case. Only available if entitlements are set
              up.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Entitlement Process Start Time</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">
              <p>
                <span id="cases_fields__EPstartTime"><a name="cases_fields__EPstartTime"><!-- --></a>The time the case entered an entitlement process. If you have
                  “Edit” permission on cases, you can update or reset the time. When you reset the
                  time:</span>
              </p><a name="cases_fields__StartTimeBullets"><!-- --></a>
              <ul id="cases_fields__StartTimeBullets">
                <li>Completed milestones aren’t affected</li>

                <li>Incomplete milestones are recalculated based on the new start time</li>

              </ul>
              <p style="margin-bottom:0;">If an entitlement process applies to a case, this field appears.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Entitlement Process End Time</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 "><span id="cases_fields__EndTime"><a name="cases_fields__EndTime"><!-- --></a>The time a case exited an entitlement process.</span> If an
              entitlement process applies to a case, this field appears.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Internal Comments</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Internal notes related to a case. Each comment can store up to 4 KB of data and
              appears on the Case Comments related list. Comments marked “public” can appear on
              web portals.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Language</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">The language of the case. This field is available in all Enterprise,
              Performance, and Unlimited orgs with Service Cloud. Out of the box, it's used only
              by Einstein Case Classification.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Milestone Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">A milestone is a step in an entitlement process. If an entitlement process
              applies to a case, this field appears.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Milestone Status Icon</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">
              <p>Indicates a milestone’s status on a case by displaying one of the following
                icons:</p><a name="cases_fields__MilestoneStatusIcons"><!-- --></a>
              <ul id="cases_fields__MilestoneStatusIcons">
                <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/casemilestone_iscompleted.gif" alt="Milestone completed icon"></span> Compliant</li>

                <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/casemilestone_isviolated.png" alt="Milestone open violation icon"></span> Open Violation</li>

                <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/closedviolation.png" alt="Closed violation icon"></span> Closed Violation</li>

              </ul>
              <p style="margin-bottom:0;">If an entitlement process applies to a case, this field appears: This field
                displays only in Salesforce Classic.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Modified By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">User who last changed a case, excluding any changes made to a case’s related
              list items. This field also includes the date and time of the change. This field is
              read only.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Origin</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Source of a case, for example, phone, email, or web. Administrators set field
              values, and each value can have up to 40 characters. When editing a case created
              from an Experience Cloud site with quick actions, add an origin because it isn’t set
              by default.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Parent Case</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">A case above one or more related cases in a case hierarchy. A case number
              identifies a parent case, and a parent case must exist before you can add it to
              another case.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Priority</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Urgency of a case. Administrators set field values, and each value can have up
              to 20 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Product</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Name of a case’s product. This field is only available if entitlements are set
              up to include products.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Question</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">A question on the Q&amp;A tab that is related to a case. This field is
              populated when you create a case from a question or a question is escalated to a
              case. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Reason</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">The reason a case was created. Administrators set field values.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Status of a case, for example, open or closed. Administrators set field
              values.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Stopped</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 "><span id="cases_fields__StoppedDesc"><a name="cases_fields__StoppedDesc"><!-- --></a>Lets you stop an entitlement process on a case, which
                might be necessary if you’re waiting for a customer’s response.</span> You can stop
              an entitlement process up to 300 times. If an entitlement process applies to a case,
              this field appears.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Stopped Since</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 "><span id="cases_fields__StoppedSinceDesc"><a name="cases_fields__StoppedSinceDesc"><!-- --></a>Shows the date and time an entitlement process was
                stopped on a case.</span> If an entitlement process applies to a case, this field
              appears.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Subject</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Brief description of the customer’s question or feedback, for example,
              <samp>Printing Gives Error on Internet Explorer</samp>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Timeline</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">
              <p>
                <span id="cases_fields__TimelineDesc"><a name="cases_fields__TimelineDesc"><!-- --></a>How far along a case is to reaching an entitlement process’s
                  milestones. You can click or hover your mouse pointer over each milestone to view
                  its details. These icons represent milestones: </span>
              </p><a name="cases_fields__MilestoneIcons"><!-- --></a>
              <ul id="cases_fields__MilestoneIcons">
                <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/milestone.png" alt="Completed milestone icon"></span> Completed milestone</li>

                <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/milestone_violated.png" alt="Violated milestone icon"></span> Violated milestone</li>

              </ul>
              <p style="margin-bottom:0;" id="cases_fields__TimelineZoom"><a name="cases_fields__TimelineZoom"><!-- --></a>You can drag the Handle icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/handle.png" alt="Handle icon"></span>) along the Timeline Zoom tool to view past and future milestones. If an
                entitlement process applies to the case, this field appears.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Type of case, for example, question or problem. Administrators set field
              values.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Visible in Self-Service Portal</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Indicates if a case is visible to users in a web portal. If you want
              web-generated cases visible in a portal, include this field in Web-to-Case
              setup.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Web Company</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Company name provided by a customer who created a case from Web-to-Case or
              Email-to-Case.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Web Email</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Email address provided by a customer who created a case from Web-to-Case or
              Email-to-Case.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Web Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Customer’s name as provided by a customer who created a case from Web-to-Case
              or Email-to-Case.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e57 ">
              <samp class="parmname">Web Phone</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172124e60 ">Phone number provided by the customer who created a case from Web-to-Case or
              Email-to-Case.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Guidelines for Working with Cases](https://help.salesforce.com/s/articleView?id=service.cases_edit.htm&release=264.0.0&type=5 "A case is a customer question or feedback, and the customizations and features set up by your admin determine the fields and related lists you see on a case. Learn how you can get the most out of working with cases.")