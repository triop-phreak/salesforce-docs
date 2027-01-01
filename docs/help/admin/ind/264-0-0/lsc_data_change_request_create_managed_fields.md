---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6858b1e77f661d683a4cf529b4f0279bcf6a98845ae3b2988a9e7bfaf82de27
title: Create Life Science Data Change Definition Managed Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request_create_managed_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_create_managed_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f672f9d3dfb027cbb6ed734f247ff05ecc492175b7854409fad9fc31aaf3437
description: Managed fields determine which updates trigger a data change request for supported objects. Creating records for each object makes sure that changes to critical data are reviewed, validated, and approved through the Data Change Request workflow.
products:
  - Life Sciences
release: "264"
---
# Create Life Science Data Change Definition Managed Fields

Managed fields determine which updates trigger a data change request for supported objects. Creating records for each object makes sure that changes to critical data are reviewed, validated, and approved through the Data Change Request workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250781e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250781e66 ">To set up and configure Data Change Request features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250781e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Create managed field records for all the supported Data Change Request objects: Account, HealthcareProvider, HealthcareProviderNpi, HealthcareProviderSpecialty, ContactPointAddress, ContactPointEmail, ContactPointPhone, ContactPointSocial, BusinessLicense, and ProviderAffiliation.

1. From the App Launcher, find and select **Life Science Data Change Definition Managed Fields**.
2. Click **New**.
3. Enter the name of the record.
    
    Use objectname\_fieldname format, for example, HealthCareProvider\_SourceSystemIdentifier.
4. In the Life Science Data Change Definition field, select an object that it applies to.
    
    For example, Account.
5. Enter the Field API name.
6. To apply the data changes immediately, select **Apply Change Immediately**.
    
    This option is relevant when Default Settings is set to Apply changes to each field individually. It makes sure that changes appear on the iPad immediately and a DCR is created. If the changes are later rejected by the approver, those changes are reverted on the iPad after the next sync.
7. Select a validation type.
    
    For example, select **Internal** or **External**.
    
    Make sure that the validation type matches the one configured in the validation types setup in the Admin Console.
8. If needed, search for and select the country.
9. Save your changes.