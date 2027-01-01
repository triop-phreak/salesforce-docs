---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9feacf2524a295e0f792f4949ab972c57af7b36cd0cce0b47fec527e7088f3e
title: Medication Management Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_management_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_management_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3748cbec0c8083a00bf9ac5a9a9e0165d2565a6c85f6e280b0b037b73a8efe82
description: Before you can use the Medication Management data model in your org, you must enable the FHIR R4-aligned Clinical data model and configure the Medication Review feature.
products:
  - Health
release: "264"
---
# Medication Management Data Model

Before you can use the Medication Management data model in your org, you must enable the FHIR R4-aligned Clinical data model and configure the Medication Review feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

The Medication Management data model includes objects to help your users perform medication reconciliation and medication therapy reviews.

The Medication Reconciliation for Medication Management permission set includes these objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:26.666666666666668%">
        <col style="width:53.333333333333336%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d106096e72">Object</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d106096e75">Purpose</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d106096e78">Access</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e72 ">Medication Reconciliation</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e75 ">Create medication reconciliation records when your clinician starts a reconciliation
            from the Medication Reconciliation tab.</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e78 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

              <li>Delete</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e72 ">Medication Reconciliation Recommendation</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e75 ">Create medication reconciliation recommendation records by using the data entered by
            the clinician in the Medication Reconciliation tab.</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e78 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

              <li>Delete</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e72 ">Medication Reconciliation Statement Recommendation</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e75 ">Create medication reconciliation statement recommendation records by using the data
            entered by the clinician in the Medication Reconciliation tab.</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e78 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

              <li>Delete</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

The Medication Therapy Review for Medication Management permission set includes these objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:26.666666666666668%">
        <col style="width:53.333333333333336%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d106096e187">Object</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d106096e190">Purpose</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d106096e193">Access</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e187 ">Medication Therapy Review</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e190 ">Create medication therapy review records by using the data entered by the clinician in
            the Comprehensive Medication Review and Targeted Medication Review tabs.</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e193 "><a name="admin_medication_management_data_model__ul_uz4_nkb_qcc"><!-- --></a>
            <ul id="admin_medication_management_data_model__ul_uz4_nkb_qcc">
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

              <li>Delete</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e187 ">Medication Therapy Statement Review</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e190 ">Create medication therapy statement review records by using the data entered by the
            clinician in the Comprehensive Medication Review and Targeted Medication Review tabs.</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e193 "><a name="admin_medication_management_data_model__ul_vz4_nkb_qcc"><!-- --></a>
            <ul id="admin_medication_management_data_model__ul_vz4_nkb_qcc">
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

              <li>Delete</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e187 ">Medication Therapy Statement Review Issue</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e190 ">Create medication therapy statement review issue records by using the data entered by
            the clinician in the Comprehensive Medication Review and Targeted Medication Review
            tabs.</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106096e193 "><a name="admin_medication_management_data_model__ul_wz4_nkb_qcc"><!-- --></a>
            <ul id="admin_medication_management_data_model__ul_wz4_nkb_qcc">
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

              <li>Delete</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Health Cloud Developer Guide: Medication Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_medication_review_data_model.htm)
- [Health Cloud Developer Guide: Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm)