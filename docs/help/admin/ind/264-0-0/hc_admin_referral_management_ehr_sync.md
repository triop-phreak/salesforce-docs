---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 749e3f3be0c3b796c35dabed7f1a380db23cbc4b2b2268e7b4788743961f1d38
title: Synchronize Referral Data with External EHR Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_ehr_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_ehr_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b375b2e5670292ef5380cc6570dfbacf42f2f5fd467f97b0b36c455ff555728a
description: The Synchronize Referral Data with External EHR Systems flow writes referral data from a Clinical Service Request (CSR) record back to an external Electronic Health Record (EHR) system when a user sets the CSR status to Accepted. By using the HL7 FHIR R4 ServiceRequest resource, this integration synchronizes care transitions and referral updates in real time between Salesforce Health Cloud and external EHR systems.
products:
  - Health
release: "264"
---
# Synchronize Referral Data with External EHR Systems

The Synchronize Referral Data with External EHR Systems flow writes referral data from a Clinical Service Request (CSR) record back to an external Electronic Health Record (EHR) system when a user sets the CSR status to Accepted. By using the HL7 FHIR R4 ServiceRequest resource, this integration synchronizes care transitions and referral updates in real time between Salesforce Health Cloud and external EHR systems.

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

The Synchronize Referral Data with External EHR Systems flow automates writebacks to external Electronic Health Record (EHR) systems when a user accepts a referral in Health Cloud. When an administrator or user sets the status of a Clinical Service Request (CSR) record to Accepted, the flow triggers and transmits the record details to the external EHR endpoint.

## Flow Execution Logic

To prevent duplicate records and maintain data integrity, the Synchronize Referral Data with External EHR Systems flow evaluates the **SourceChannel** field on the Clinical Service Request object:

- **Create (POST):** If users originated the referral in Health Cloud (where `SourceChannel` does not equal `EHR`), the flow performs a POST request to create a new `ServiceRequest` resource on the external EHR.
- **Update (PUT):** If users originated the referral in the external EHR (where `SourceChannel` equals `EHR`), the flow performs a PUT request to update the existing `ServiceRequest` resource.

## Real-Time Synchronization and Overwrites

FHIR PUT requests perform a full resource replacement rather than a partial update. To avoid data loss on the EHR side, the flow maps and transmits the full payload on every update, preserving all critical reference fields. If a synchronization call fails, the flow executes error handling to flag the record for administrator review.

- **[Set Up Salesforce Referral Writeback to an External EHR System](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_ehr_sync_setup.htm&release=264.0.0&type=5)**  
    Configure the Synchronize Referral Data with External EHR Systems flow to send accepted Clinical Service Requests to an external EHR.