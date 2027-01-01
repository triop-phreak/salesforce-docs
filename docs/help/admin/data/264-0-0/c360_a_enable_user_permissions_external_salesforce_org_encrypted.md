---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5a7dc392269c02b94431e2274b445b370a1111070599ce51ce9c33f387f84e0
title: Enable Permissions to Ingest Salesforce Classic Encrypted Salesforce CRM Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_enable_user_permissions_external_salesforce_org_encrypted.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org_encrypted.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a423c295e9f260183550e31fd1a19768df2416a1c75360e155ff8c1cbb72c47
description: Values in Salesforce Classic custom encrypted fields ingested from connected Salesforce CRM org are masked in Data 360 by default. You can opt to ingest them as unmasked values instead.
products:
  - Data 360
release: "264"
---
# Enable Permissions to Ingest Salesforce Classic Encrypted Salesforce CRM Objects and Fields

Values in Salesforce Classic custom encrypted fields ingested from connected Salesforce CRM org are masked in Data 360 by default. You can opt to ingest them as unmasked values instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242141e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242141e66 ">To ingest objects and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242141e66 ">
              <p>Data Cloud Architect permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Records and Read
                permission on the object being ingested</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242141e66 ">To ingest Classic encrypted fields with unmasked values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242141e66 ">
              <p>Data Cloud Salesforce Connector permission set in the connected
                org</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Encrypted Data permission</p>
            </td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)

Warning If you choose to ingest Classic encrypted fields and wish to unmask values, remember values are stored unmasked everywhere in Data 360.

To ingest Classic encrypted fields with unmasked values, update your permissions in each Salesforce org from which you will ingest encrypted fields.

1. From Setup in the Quick Find box, enter Permission, and select **Permission Sets**.
2. Select the **Data Cloud Salesforce Connector** permission set.
    
    The permission set is available after you connect your CRM org to Data 360. For deployed orgs that haven’t been updated recently, the Data Cloud Salesforce Connector permission set is listed as Salesforce CDP Salesforce Connector Integration, Customer Data Platform Salesforce Connector Integration, or Customer 360 Audiences Salesforce Connector Integration.
3. Select **System Permissions**.
4. Click **Edit**, then add **View Encypted Data**.
5. Click **Save**.
6. Assign the **Data Cloud Salesforce Connector** permission set to the users who need it.

Repeat these steps for any Salesforce CRM orgs where you want to ingest Classic encrypted fields as unmasked values.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip Each Salesforce CRM org connected to Data 360 can have its own permission settings for Classic encrypted fields.

Changes made toData Cloud Salesforce Connector permission set are honored at the next full refresh of the data stream. Full refresh happens:

- The first time the data stream is deployed.
- When a data stream is edited, such as when a source or formula field is added.
- If you contact Salesforce Customer Support and log a case.

#### See Also

- [_Salesforce Help_: Enable Object and Field Permissions to Access Salesforce CRM in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&release=264.0.0&type=5 "When you connect to an org, the Data Cloud Salesforce Connector permission set is created to allow access to Data 360 objects and fields. You can edit the Data Cloud Salesforce Connector permission set to meet your organization’s needs.")
- [_Salesforce Help_: Data Stream Schedule in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_schedule.htm&release=264.0.0&type=5 "Data streams can operate on different refresh schedules. Learn more about how and when these data streams update.")
- [_Salesforce Help_: Classic Encryption for Custom Fields](https://help.salesforce.com/s/articleView?id=platform.fields_about_encrypted_fields.htm&type=5&language=en_US)