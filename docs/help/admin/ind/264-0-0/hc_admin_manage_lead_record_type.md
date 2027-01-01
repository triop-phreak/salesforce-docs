---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc9ff8408a3ca501be09ed6aecc294d91e274255538c10cb771afcb728f852e6
title: Manage the Conversion of Lead Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_manage_lead_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_manage_lead_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 187ddc08488d610573a112043297a86944f7e57291b53247074f5264d068a83a
description: When you convert lead records, use the Individual Record Type Mapper to specify which record types are converted to patients and which are converted to other record types.
products:
  - Health
release: "264"
---
# Manage the Conversion of Lead Record Types

When you convert lead records, use the Individual Record Type Mapper to specify which record types are converted to patients and which are converted to other record types.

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

During lead conversion, Health Cloud maps all lead record types to Person accounts. If your company uses lead record types for other purposes, you can use the Individual Record Type Mapper to ensure that those leads convert to your desired record types.

For example, suppose a company uses two Lead record types: Patient and Unaffiliated Provider. They want to convert Patient Lead record types to person account records, and Unaffiliated Provider record types to account records. Using the Individual Record Type Mapper, they create two mapping records.

- The Patient mapping record specifies IndustriesPerson as the Account and Contact record types.
- The Lead1 mapping specifies IndustriesUnaffiliatedProvider for Account and Contact record types.

The default Individual Record Type Mapper record only allows editing of the Lead Record Type and Record Type Namespace (Lead) fields. To create a mapping record for an additional record type, clone an existing record and make your changes:

1. From Setup, enter custom in the Quick Find box, then select **Custom Metadata Types**.
2. Click **Manage Records** next to **Individual Record Type Mapper**.
3. Click **Edit** next to Individual.
4. Complete the Lead Record Type and Record Type Namespace (Lead) fields with the record type you’re mapping to.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you don’t see the Lead Record Type and Record Type Namespace (Lead) fields on the page, add them to the Individual Record Type Mapper page layout using the Quick Access Menu.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Leave the Lead Record Type field blank to use any record type. All available record types are converted to an Individual record type unless there’s another mapping specified.