---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b214eea82e562d93dc63ca0d5b5aed1cd9d4579938aa7f853cc67603a58086e
title: Work Type Fields for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_type_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_type_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0a4dc9965385b278d6242b385ec4f2844657238ac1c11121bb9736651408342
description: Work types have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Work Type Fields for Field Service

Work types have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.57142857142857%">
        <col style="width:71.42857142857143%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92329e70">Field Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92329e73">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Auto-Create Service Appointment</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">
            <p>Select to automatically create service appointments on work orders or
              work order line items that use the work type. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                  <ul>
                    <li>By default, the Due Date on auto-created service
                      appointments is seven days after the created date. Admins
                      can adjust this offset from the Field Service Settings page
                      in Setup, or by updating the Due Date Offset field on a work
                      type (a Field Service managed package feature).</li>
                    <li>If a work type with the Auto-Create Service Appointment
                      option selected is added to an existing work order or work
                      order line item, a service appointment is only created for
                      the work order or work order line item if it doesn’t yet
                      have one.</li>
                    <li>If someone updates an existing work type by selecting the
                      Auto-Create Service Appointment option, service appointments
                      aren’t created on work orders and work order line items that
                      were already using the work type.</li>
                  </ul>
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">The description of the work type. Try to add details about the task
            or tasks that this work type represents.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Document Template – Service Appointment</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">The document template ID. If
            <samp class="parmname">ServiceDocumentTemplateId</samp> isn’t specified, this
            document template ID determines which service document template is used
            for service documents generated from a service appointment. The ID is 15
            to 18 characters long.
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Document Template – Work Order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">The document template ID. If
            <samp class="parmname">ServiceDocumentTemplateId</samp> isn’t specified, this
            document template ID determines which service document template is used
            for service documents generated from a work order. The ID is 15 to 18
            characters long.
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Document Template – Work Order Line Item</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">The document template ID. If
            <samp class="parmname">ServiceDocumentTemplateId</samp> isn’t specified, this
            document template ID determines which service document template is used
            for service documents generated from a work order line item. The ID is
            15 to 18 characters long.
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Duration Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">The unit of the Estimated Duration: Minutes or Hours.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Estimated Duration</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">The estimated length of the work. The estimated duration is in
            minutes or hours based on the value selected in the Duration Type
            field.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Exact Appointments</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">If selected, service appointment time slots reflect the time needed
            for the work rather than a time window in which the work occurs. This
            setting is useful, for example, for work types such as office or
            showroom visits that have an exact start time. </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Minimum Crew Size</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">
            <p>The minimum crew size allowed for a crew assigned to records using the work
              type.</p>
            <p>If you’re using the Field Service managed package, the Service Crew
              Resources Availability work rule enforces the minimum crew size requirement when
              scheduling and optimizing appointments. For example, if the Minimum Crew Size is set
              to 1, the rule ensures that appointments can be scheduled only to crews, not
              individual resources, unless the 'Assign Service Appointments to Individuals and
              Crews' checkbox is selected. </p>
            <p>If you’re not using the Field Service managed
              package, this field acts as a suggestion rather than a rule, and appointments can be
              scheduled for both individual resources and crews, regardless of the Minimum Crew
              Size. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field is hidden for all users by default. To use it, update its
                  field-level security settings and add it to your work type page
                  layouts.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">The name of the work type. Try to use a name that helps users quickly
            understand the type of work orders that can be created from the work
            type. For example, “Annual Refrigerator Maintenance” or “Valve
            Replacement.” </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Recommended Crew Size</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">
            <p>The recommended number of people on the service crew assigned to the
              record using this work type.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field is hidden for all users by
                  default. To use it, update its field-level security settings and add
                  it to your work type page layouts.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e70 ">Service Report Template</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92329e73 ">
            <p>The service report template associated with the work type.</p>
            <p style="margin-bottom:0;">If you
              choose not to specify a service report template on a work order, it
              uses the service report template listed on its work type. If the
              work type doesn’t list a template or no work type is specified, the
              work order uses the default service report template. The same is
              true for work order line items.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Create Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_work_types.htm&release=264.0.0&type=5 "Chances are, your business performs the same tasks for multiple customers. Work types are templates that save you time and make it easier to standardize your field service work.")
- [Guidelines for Creating Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_type_guidelines.htm&release=264.0.0&type=5 "Work types help you standardize your field service processes. Learn about inherited work type settings, required skills and products, auto-created service appointments, and attaching knowledge articles.")
- [Add Required Skills to Work Orders or Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&release=264.0.0&type=5 "Ensure that every field service appointment is assigned to a service resource with the right skills. Add skill requirements to work types, work orders, and work order line items so they can be checked against a service resource’s assigned skills.")