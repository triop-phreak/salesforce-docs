---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52c5ef39344c1227825526fb82a83f1af6ae4658fc0cdac45f6aff135f44be9b
title: Configure Your Custom Metadata Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_custom_metadata_types_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_custom_metadata_types_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81b8d0555832d9538451a31a13271f7360578b6fc9c5522d0eed72bcdc0e92b6
description: Create a custom metadata type to house your field mappings. These field mappings are required for all the additional fields you want to include in your tax callouts. Associate your custom metadata type with your tax engine provider so it's aware of the fields used in the request and response.
products:
  - Revenue Cloud
release: "264"
---
# Configure Your Custom Metadata Types

Create a custom metadata type to house your field mappings. These field mappings are required for all the additional fields you want to include in your tax callouts. Associate your custom metadata type with your tax engine provider so it's aware of the fields used in the request and response.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75816e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e72 ">To create custom metadata types and tax engine providers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e72 ">
              <p>Billing Admin permission set</p>
              <p> OR </p>
              <p style="margin-bottom:0;">Tax Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

- Verify your [tax setup prerequisites](https://help.salesforce.com/s/articleView?id=ind.billing_tax_configuration_prerequisites.htm&type=5&language=en_US).
- [Create the necessary custom fields on the applicable objects](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US). Tax callout extensions are supported for the Invoice, Invoice Line, Invoice Line Tax, Credit Memo, Credit Memo Line, and Credit Memo Line Tax objects.

1. Create a [custom metadata type](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_ui_create.htm&language=en_US).
2. Click **New** in the Custom Fields section and add these fields exactly as shown here.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:27.10027100271003%">
              <col style="width:30.62330623306233%">
              <col style="width:42.27642276422765%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75816e150">Field Label</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75816e153">API Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75816e156">Field Type</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e150 ">Entity Field Name</td>

                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e153 ">Entity_Field_Name__c</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e156 ">Metadata Relationship (Field Definition)</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e150 ">Entity Name</td>

                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e153 ">Entity_Name__c</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e156 ">Metadata Relationship (Entity Definition)</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e150 ">Request/Response</td>

                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e153 ">Request_Response__c</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e156 ">Text</td>

              </tr>
              <tr class="">
                <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e150 ">Tax Field Name</td>

                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e153 ">Tax_Field_Name__c</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75816e156 ">
                  <p>Picklist</p>
                  <p style="margin-bottom:0;">Add the values Request, Response, and Request and Response to
                    the Request/Response picklist.</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Save the changes. Here’s how a configured custom metadata type appears.![Custom Metadata Types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_custommetadataconfig_custommetadata.png)
4. To define records, click **Manage \[Your Custom Metadata Type Label\]**.
5. To add your custom field mappings, click **New**.
6. For each field mapping, provide the entity name, entity field name, tax field name, and request/response field values.
7. Save the changes. Here’s how a configured tax mapping appears.![Tax Mappings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_custommetadataconfig_taxmapping.png)
    
    For the API response, make sure your tax response field names match the API names as mentioned in the custom metadata type and defined in the custom mappings.
8. Associate the [custom metadata type with your tax engine provider](https://help.salesforce.com/s/articleView?language=en_US&id=ind.billing_tax_engine_and_engine_providers_create.htm).

After you configure the tax mappings and when a tax call is triggered, the system extends the API request and response with your custom data.![API Request and Response](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_custommetadataconfig_responserequest.png)

For the API request, the tax request sent to your provider includes a custom tax attributes section. This section contains the fields you mapped to the tax engine provider that’s part of the request. The Tax Field Name from your mapping becomes the key, and the value is dynamically pulled from the corresponding Salesforce record.

For the API response and storing the response values, when your tax provider's response includes the custom fields, the system uses your mappings with the response to save the data. The values provided by the tax engine for the tax field name are automatically saved on the mapped field of the correct Salesforce object record.

#### See Also

- [Tax Mappings for Invoices and Credits](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/billing_tax_contract_mappings_for_invoices_and_credits.htm)