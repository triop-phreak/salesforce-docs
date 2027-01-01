---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efa753bd188ecb97de78499f0549df43938747c1d323ece94dadbffc692a87d0
title: Set Up Insurance Coexistence with Salesforce Go
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_coexistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_coexistence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e714d536360a833fbbb232b2fe5c6e2be8fba58154eb228a76c9dd8fe5661bc
description: Configure your org for the coexistence of Digital Insurance with the Insurance manage package or Insurance CRM.
products:
  - Insurance
release: "264"
---
# Set Up Insurance Coexistence with Salesforce Go

Configure your org for the coexistence of Digital Insurance with the Insurance manage package or Insurance CRM.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance, and Insurance CRM or the Insurance Industries and Insurance Industries Extension managed packages.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d231493e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231493e68 ">To turn on features in Salesforce Go:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231493e68 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231493e68 ">To view Salesforce Go:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231493e68 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. Select **Salesforce Go** from the gear menu or from the main Setup menu.
2. To configure your org for the coexistence of Digital Insurance with the Insurance package, search for and select the **Coexistence for Insurance Managed Package** feature.
    1. On the feature page, click **Get Started**.
    2. Turn on coexistence for the Insurance managed package.
    3. Complete the configuration steps.
3. To configure your org for the coexistence of Digital Insurance with Insurance CRM, search for and select the **Coexistence for Insurance CRM** feature.
    1. On the feature page, click **Get Started**.
    2. Turn on coexistence for the Insurance CRM.
    3. Complete the configuration steps.

- **[Create Product Record Types for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_product_record_types.htm&release=264.0.0&type=5)**  
    Create unique record types for the Product object to use in Digital Insurance workflows. The unique record types ensure Digital Insurance products are excluded from Insurance managed package UI components and workflows that filter by record type. You can also use the record types to customize the record pages for users.
- **[Create Record Types for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_record_types.htm&release=264.0.0&type=5)**  
    Create unique record types for the Quote, Insurance Policy, and Claim objects to use in Digital Insurance workflows. Use the record types to customize record pages and build custom automations for Digital Insurance.
- **[Set Up Page Layouts and Record Pages for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_page_layouts.htm&release=264.0.0&type=5)**  
    Customize the page layouts and record pages for Quote, Insurance Policy, and Claim so that users see only the fields, actions, and components that they need for Digital Insurance. Assign the page layouts and record pages to the Digital Insurance record types.
- **[Create List Views for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_list_view_filters.htm&release=264.0.0&type=5)**  
    Create custom list views for Quote, Insurance Policy, and Claim to segregate records based on whether they were created using Digital Insurance, Insurance managed package, or Insurance CRM workflows. Without the custom list views, users see all the records irrespective of the originating solution and could try to perform an invalid action on a record.
- **[Create and Update Sharing Rules for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_sharing_settings.htm&release=264.0.0&type=5)**  
    Create and edit sharing rules for Product, Quote, Insurance Policy, and Claim to add the record type or the value of the Record Source field to the sharing criteria. The updated criteria ensures users have access to only the records they need.
- **[Update Custom Triggers for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_custom_triggers.htm&release=264.0.0&type=5)**  
    Update the triggers that you use with the Insurance managed package or Insurance CRM workflows to exclude Digital Insurance records.
- **[Add a Filter Condition in the Bulk Policy Renewal Batch Job for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_bulk_renewal_batch_job_definition.htm&release=264.0.0&type=5)**  
    In the batch job for bulk renewal of policies, add a filter to process only the insurance policies issued for Digital Insurance products.
- **[Add or Update Filter Conditions in Flows for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_filters_in_flows.htm&release=264.0.0&type=5)**  
    Update your existing flows that automate actions in Insurance CRM workflows to exclude Digital Insurance records. In the flows you create for Digital Insurance records, add filter conditions to exclude Insurance CRM records.
- **[Add or Update Filter Conditions in Omnistudio Data Mappers for Insurance Coexistence](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_filters_in_data_mappers.htm&release=264.0.0&type=5)**  
    Update your existing Omnistudio Data Mappers that process Insurance CRM records to exclude Digital Insurance records. In the Data Mappers that you build for Digital Insurance, add filters to exclude Insurance CRM records.

#### See Also

- [Discover and Set Up Features with Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&language=en_US)