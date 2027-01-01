---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d907f2784ac081984702abce1d3684610f25fec4cc6c1952d61f8f20be1cb6
title: Add Custom Personalization Interactions for Bulk Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_add_custom_personalization_interactions_for_bulk_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_custom_personalization_interactions_for_bulk_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cd8193bcfcdcdf6c862c21064f44c8542827c29c72f7d1f053f1ddc092eb65b
description: You can make custom personalization interaction tabs available in the Bulk Send workflow, including Auto Send. To extend Distributed Marketing interactions, create an Apex class. Then register the new Apex class, a custom interaction Lightning component, with Distributed Marketing. Optionally, name the new tab in Distributed Marketing Administration. Custom personalization interactions can be approved individually or for all quick sends.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add Custom Personalization Interactions for Bulk Sends

You can make custom personalization interaction tabs available in the Bulk Send workflow, including Auto Send. To extend Distributed Marketing interactions, create an Apex class. Then register the new Apex class, a custom interaction Lightning component, with Distributed Marketing. Optionally, name the new tab in Distributed Marketing Administration. Custom personalization interactions can be approved individually or for all quick sends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13081e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13081e38 ">To add custom personalization interactions for Bulk Sends:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13081e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
        </tbody>
      </table>

The Custom Personalization Interaction for Bulk Send workflow accepts input on the front end using a customer-defined Lightning Component. This front-end input gets passed to the back end in the customer-defined Apex class. Implement the Apex class in the Distributed Marketing (mcdm\_15) BulkSendPlugin interface. After the CPI component is registered as a Bulk Send Plugin, it processes on the back end even when no input is provided on the front end. The customer’s defined class determines how to process the data. Back-end processing executes in the order that the CPI components are registered. Each successive component processing class can access the previously processed data.

- **[Create an Apex Class to Process Custom Personalization Information Input](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_apex_class_to_process_cpi_input.htm&release=264.0.0&type=5)**  
    For every Custom Personalization Interaction component that’s registered, you must provide an Apex class, which implements the Distributed Marketing (mcdm\_15) BulkSendPlugin interface.
- **[Configure an External Integration Component for Bulk Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_configure_external_integration_for_bulk_sends.htm&release=264.0.0&type=5)**  
    To create an interaction for bulk sends in Distributed Marketing, configure an external integration component.
- **[Register Component with Distributed Marketing for Bulk Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_register_component_for_bulk_sends.htm&release=264.0.0&type=5)**  
    To see your component on the personalization window, register your Custom Integration Component with Distributed Marketing after building it.
- **[Custom Personalization Interaction Examples for Bulk Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_cpi_bulk_sends_examples.htm&release=264.0.0&type=5)**  
    Use these common use case examples to guide your custom personalization interaction setup for bulk sends.