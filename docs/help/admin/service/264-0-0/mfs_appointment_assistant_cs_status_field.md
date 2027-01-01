---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aec01869267855641ab2d6bce5912c5c4fa908fbb9ed784e8f27aa234c40597
title: Expose the Document Recipient Object’s Status Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_cs_status_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_cs_status_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d585361655f95afe8fd635da5fa70acc3e6c5c26072a9e9ef37e951961ca91f
description: The Document Recipient object’s Status field must be visible for the Contactless Signature flow.
products:
  - Field Service
release: "264"
---
# Expose the Document Recipient Object’s Status Field

The Document Recipient object’s Status field must be visible for the Contactless Signature flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83793e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83793e75 ">To customize field settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83793e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to the Object Manager tab.
2. In the Quick Find box, enter Document Recipient, and then select **Document Recipient**.
3. Click **Fields & Relationships**, and then select **Status**.
4. Click **Set Field-Level Security**, and make the field-level security visible for all profiles.