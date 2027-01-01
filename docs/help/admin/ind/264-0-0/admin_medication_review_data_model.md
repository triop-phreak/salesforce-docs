---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de8cc41a00faade58b3d7f6e847d698adb387bd8bf5d98179e881e01d35328e2
title: Objects Used in Medication Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_review_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a7b2cf2fa2b5ee0a57f0caff3fcc9662535cce97f97ba96cc4b6bf2e168914b
description: Medication Review uses objects from the Health Cloud Clinical data model to store medication-related information. The Clinical data model must be enabled for your org if you want to use Medication Review.
products:
  - Health
release: "264"
---
# Objects Used in Medication Review

Medication Review uses objects from the Health Cloud Clinical data model to store medication-related information. The Clinical data model must be enabled for your org if you want to use Medication Review.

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

Here’s the list of objects that Medication Review uses and the required permissions for your clinicians. The Health Cloud Foundation permission set provides Read access to these objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:26.666666666666668%">
        <col style="width:53.333333333333336%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d197077e69">Object</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d197077e72">Purpose</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d197077e75">Access</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Account</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">
            <ul>
              <li>Create business accounts for medication manufacturers</li>

              <li>View person account records for patients</li>

            </ul>
          </td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Code Set</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">
            <ul>
              <li>Create code set records by using data imported by RxNorm to represent medication
                codes</li>

              <li>Find and add appropriate code sets to medication-related records</li>

            </ul>
          </td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>View All Records</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Code Set Bundle</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">
            <ul>
              <li>Create code set bundle records using data imported by RxNorm to represent medication
                codes</li>

              <li>Find and add appropriate code set bundles to medication-related records</li>

            </ul>
          </td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>View All Records</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Medication</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">Create medication records using data imported by RxNorm</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>View All Records</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Medication Dispense</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">Create medication dispense records by using the data entered by the clinician in the
            Medication Dispense Details section</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Medicinal Ingredient</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">Specify ingredients of medications using data imported by RxNorm</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>View All Records</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Medication Request</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">Create medication request records by using the data entered by the clinician in the
            Medication Request Details section</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Medication Statement</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">Create medication statement records by using the data entered by the clinician in the
            Additional Details section</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Medication Statement Detail</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">Create medication statement detail records by using the data entered by the clinician
            in the Additional Details section</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e69 ">Patient Medication Dosage</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e72 ">Create Patient Medication Dosage records by using the data entered by the clinician in
            the Dosage Details section</td>

          <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197077e75 ">
            <ul>
              <li>Create</li>

              <li>Read</li>

              <li>Update</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

These objects reference other objects in the Clinical data model. For instance, Patient Medication Dosage references Activity Timing, and Medication Statement references Care Observation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Make sure that you add all the appropriate code set and code set bundle values in your org for your clinicians. These code sets and code set bundles are required to enter medication-related information for their patients.

#### See Also

- [Health Cloud Developer Guide: Medication Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_medication_review_data_model.htm)
- [Health Cloud Developer Guide: Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm)