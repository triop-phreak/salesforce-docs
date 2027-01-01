---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4da1d22d7891346808107a4f1fc0c064dd2da083703778a1a9024c982ca7aec5
title: Configure an Application Record Type for Licensing and Permitting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_configure_application_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_configure_application_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42b7963e60dbdd61f0e095b2564677e142bf1011a66f463540db4942cc296b80
description: Track licensing and permitting applications by usage type, apply the correct fields and validations, and standardize data capture for accurate and compliant decision-making by configuring an application record type.
products:
  - Health
release: "264"
---
# Configure an Application Record Type for Licensing and Permitting

Track licensing and permitting applications by usage type, apply the correct fields and validations, and standardize data capture for accurate and compliant decision-making by configuring an application record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the Dynamic Assessments, Action Plans, and Omnistudio User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156241e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156241e68 ">To create or change record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156241e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create an individual application record type.
    1. From Setup, in Object Manager, select **Individual Application**.
    2. Select **Record Types**.
    3. Click **New**.
    4. Select **Master** as the existing record type.
    5. Enter a record type label, and then press Tab to populate the record type name.
        
        For example, enter LicensingandPermitting
        
        Make a note of the record type label, which is required later in this procedure.
    6. Make the record type active and available to the appropriate profiles and page layouts.
    7. Save your changes.
2. In Setup, find and select **Application RecordType Config**.
3. Click **New Application RecordType Config**.
4. Enter a label for the record.
5. Select **Public Sector Application Forms** as the application usage type.
6. Select **Individual Application** as the object name.
7. In Record Type Name, enter the record type label of the individual application that you created.
8. Save your changes.