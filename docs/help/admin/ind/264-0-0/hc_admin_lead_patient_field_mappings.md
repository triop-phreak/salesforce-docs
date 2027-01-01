---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b15d796d5ede53bc78941537200a532e11d4ded3412ffb63c029af1da3d7dd5
title: Map Your Custom Lead Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_lead_patient_field_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_lead_patient_field_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 189d60c049565e876e1fed2220cd4789fc9dbcfe38e9167095677b5f500205c2
description: If you have custom lead fields, map them to fields on account, contact, or opportunity to make them available in Health Cloud after lead conversion.
products:
  - Health
release: "264"
---
# Map Your Custom Lead Fields

If you have custom lead fields, map them to fields on account, contact, or opportunity to make them available in Health Cloud after lead conversion.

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

Health Cloud automatically handles the mappings for custom fields on lead records that are part of Health Cloud. Those field mappings support duplicate record checking during conversion.

Map custom lead fields that you create to their corresponding fields on account, contact, or opportunity to retain your custom data after lead conversion. For example, if you have a custom lead field called Health Goals, map it to the custom field on account or contact where you want to store Health Goals information.

1. From the object management settings for Leads, go to **Fields & Relationships**, then select **Map Lead Fields**.
2. For each custom lead field, choose the field on account, contact, or opportunity into which you want the information inserted when you convert a lead.
3. Save your work.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Altering the field name or label for these delivered fields can cause unexpected results during the conversion process.

- Birth Date
- Care Coordinator Contact
- Care Coordinator User
- Created from Lead
- Current Generator(s)
- IsMarkedForPatientConversion
- MedicalRecordNumber
- Number of Locations
- Primary
- Product Interest
- SIC Code
- Source System
- Source System ID