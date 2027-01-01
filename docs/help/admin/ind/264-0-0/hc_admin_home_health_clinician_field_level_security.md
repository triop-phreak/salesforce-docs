---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bbbf1d0ea0a45b2b841e817bf355c25bae6a27d99bd66bc9f49ae1b3a18b6bf
title: Field-Level Access for Clinicians, Caregivers, and Schedulers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_clinician_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_clinician_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a1da9b978b67626cba2110f51d130b9cd4493ae4f6367c2942b874454981c45
description: Enable the field level access for these fields when you set up the permissions for your clinicians, caregivers, and schedulers.
products:
  - Health
release: "264"
---
# Field-Level Access for Clinicians, Caregivers, and Schedulers

Enable the field level access for these fields when you set up the permissions for your clinicians, caregivers, and schedulers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Access for Clinicians

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Account Number</p>
              <p>Account Owner</p>
              <p>Ownership</p>
              <p>Phone</p>
              <p style="margin-bottom:0;">Operating Hours</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Birthdate</p>
              <p>Email</p>
              <p>Gender</p>
              <p>Gender Identity</p>
              <p>Home Phone</p>
              <p>Mobile</p>
              <p>Phone</p>
              <p>Pronouns</p>
              <p style="margin-bottom:0;">Title</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Care Request</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Name</p>
              <p>Member</p>
              <p>Admission Type </p>
              <p>Actual Admission Date</p>
              <p style="margin-bottom:0;">Current Level Of Care</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Allergy Intolerance</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Category</p>
              <p style="margin-bottom:0;">Code</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Clinical Encounter</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Patient</p>
              <p style="margin-bottom:0;">Service Type</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Patient Medical Procedure</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Code</p>
              <p style="margin-bottom:0;">Start Date</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Medication Statement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Medication Request</p>
              <p>Medication Reason</p>
              <p>Medication Reason Code</p>
              <p>Statement Source</p>
              <p>Delivery Setting</p>
              <p>Status Reason Code</p>
              <p>Start Date</p>
              <p style="margin-bottom:0;">End Date</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Medication</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Medication Category</p>
              <p>Medication Form</p>
              <p>Medication Code</p>
              <p style="margin-bottom:0;">Status</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Medication Administration</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Medication</p>
              <p>Patient</p>
              <p>Start Date</p>
              <p>End Date</p>
              <p style="margin-bottom:0;">Status</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Patient Medication Dosages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Additional Instruction</p>
              <p>Dosage Quantity Type</p>
              <p>Dosage Quantity Numerator</p>
              <p>Dosage Quantity Denominator</p>
              <p>Route</p>
              <p style="margin-bottom:0;">Patient Instruction</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Medication Statement Details</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Detail Record</p>
              <p style="margin-bottom:0;">Detail Type</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Medication Dispense</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Dispense Type Code</p>
              <p>Dispensed Date </p>
              <p>Healthcare Facility</p>
              <p>Quantity</p>
              <p>Quantity Unit</p>
              <p>Status</p>
              <p style="margin-bottom:0;">Supply Days Count</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Medication Request</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Prescribed Date</p>
              <p>Prescription Period Start</p>
              <p>Prescription Period End</p>
              <p>Requester</p>
              <p>Refills Allowed </p>
              <p style="margin-bottom:0;">Priority</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Medicinal Ingredients</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Active</p>
              <p>Ingredient</p>
              <p style="margin-bottom:0;">Parent Record</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Resource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Capacity-Based</p>
              <p style="margin-bottom:0;">Active</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Appointment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Contact</p>
              <p>Scheduled Start</p>
              <p>Scheduled End</p>
              <p>Status Category</p>
              <p style="margin-bottom:0;">Address</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Omni Processes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Omni Process Type</p>
              <p>Designer Customization
                Type</p>
              <p>Active</p>
              <p>Name</p>
              <p>Type</p>
              <p>Sub
                Type</p>
              <p>Language</p>
              <p>Description</p>
              <p>Unique Name</p>
              <p>Property Set
                Configuration</p>
              <p style="margin-bottom:0;">Web Component Key</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Omni Process Assessment Question Versions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Omni Process</p>
              <p>Prefill</p>
              <p style="margin-bottom:0;">Assessment Question Version</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Omni Process Elements</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>API Name</p>
              <p>Omni Process</p>
              <p>Level</p>
              <p>Sequence Number</p>
              <p>Type</p>
              <p>Parent Element</p>
              <p>Property Set Configuration</p>
              <p style="margin-bottom:0;">Active</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Assessment Question Versions </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Data Type</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Assessments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Name</p>
              <p>Assessment Status</p>
              <p>Account</p>
              <p style="margin-bottom:0;">Response Context</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Assessment Question</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Provide View All access to the object. No field-level permissions are
              required.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Assessment Staged Data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Provide View All access to the object. No field-level permissions are
              required.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Omniscript Saved Session</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Provide View All and Modify All access to the object. No field-level
              permissions are required.</td>

          </tr>
        </tbody>
      </table>

## Access for Caregivers

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Account Number</p>
              <p>Account Owner</p>
              <p>Ownership</p>
              <p>Phone</p>
              <p style="margin-bottom:0;">Operating Hours</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Gender</p>
              <p>Pronouns</p>
              <p>Title</p>
              <p>Email</p>
              <p>Phone</p>
              <p style="margin-bottom:0;">Mobile</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Medication Administration</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Medication</p>
              <p>Patient</p>
              <p>Start Date</p>
              <p>End Date</p>
              <p style="margin-bottom:0;">Status</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Resource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Capacity-Based</p>
              <p style="margin-bottom:0;">Active</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Appointment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Contact</p>
              <p>Scheduled Start</p>
              <p>Scheduled End</p>
              <p>Status Category</p>
              <p style="margin-bottom:0;">Address</p>
            </td>

          </tr>
        </tbody>
      </table>

## Access for Schedulers

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Care Request Item</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Approved Quantity</p>
              <p style="margin-bottom:0;">Clinical Service Request</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note By default, access to these fields is enabled in the Manage Home Health permission set for schedulers. However, we recommend verifying and enabling access manually if needed.