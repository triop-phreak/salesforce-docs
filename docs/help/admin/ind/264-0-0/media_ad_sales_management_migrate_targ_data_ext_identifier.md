---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b4009f9b8da0407a23ec901a83863b62b5d3ae0c07edb12b70ee4724b8b4f50
title: Create an External Identifier for Media Targeting Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_migrate_targ_data_ext_identifier.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_ext_identifier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a25da39ff9f77cfcb2695ecf7001ffb2955a3eb8625f68067c00846c8ae645c0
description: To protect your data integrity during migration, create a unique external identifier field. Create this field on the Ad Available Target Segment object before you clone the mapping template.
products:
  - Media
release: "264"
---
# Create an External Identifier for Media Targeting Migration

To protect your data integrity during migration, create a unique external identifier field. Create this field on the Ad Available Target Segment object before you clone the mapping template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114327e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114327e60 ">To create an external identifier:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114327e60 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, click the **Object Manager**, and select **Ad Available Target Segment**.
2. Click **Fields & Relationships**, and then click **New**.
3. For the field type, select **Text**, and then click **New**.
4. In the New Custom Field page, create a custom field with these details:
    
    - Field Label: External Identifier
    - Length: 255
        
        The system populates the field API name automatically.
    
    Select **Do not allow duplicate values** and **Set this field as the unique record identifier from an external system**.