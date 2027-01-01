---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bced7c552d1c36d34543d27d8901a32f5f004d3e185ee74a22f55b952bd7a059
title: Configure Picklist Values for Service Information Response Resource URL Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp_resource_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp_resource_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca3695abba8d55ee211d2f07030e7f4dbd83cdc0714b8c4463e7c3a2348618ac
description: Configure the picklist values for the Type field in the Service Information Response Resource URL object. The resource URL type indicates whether the URL is an absolute URL.
products:
  - Health
release: "264"
---
# Configure Picklist Values for Service Information Response Resource URL Fields

Configure the picklist values for the Type field in the Service Information Response Resource URL object. The resource URL type indicates whether the URL is an absolute URL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37206e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37206e68 ">To use Clinical Decision Support:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37206e68 ">Manage Clinical Decision Support </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37206e68 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37206e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Find and select **Service Information Response Resource URL**, then click **Fields & Relationships**.
3. Click **Type**.
4. In the Type Picklist Values related list, click **New**.
5. Follow FHIR specifications to add the picklist values. For example, add absolute to indicate that the URL is an absolute URL and should be treated as is.
6. Save your work.