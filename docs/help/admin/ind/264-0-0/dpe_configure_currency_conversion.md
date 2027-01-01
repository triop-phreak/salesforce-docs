---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41e07fbf9f30182f38b23399b25968d4077e56243a085529de8ce3a94cea773e
title: Configure Currency Conversion for a Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_configure_currency_conversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_configure_currency_conversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2e41d2203008ac1634026d2bf000400027c6fde8128f065470fd7bdfe60b6f2
description: Set the currency conversion preference for a definition in the Data Processing Engine builder. Turn conversion on to consolidate amounts into a single currency, or turn it off to keep the original currencies. For the Data 360 runtime, select the target currency.
products:
  - Cross Cloud
release: "264"
---
# Configure Currency Conversion for a Definition

Set the currency conversion preference for a definition in the Data Processing Engine builder. Turn conversion on to consolidate amounts into a single currency, or turn it off to keep the original currencies. For the Data 360 runtime, select the target currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3052e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3052e63 ">To configure currency conversion for a definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3052e63 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&amp;release=264.0.0&amp;type=5" title="Assign users system permissions, object access, and permission sets that they require to manage, run, and monitor Data Processing Engine (DPE) definitions. User permissions for Data Processing Engine vary based on the runtime platform your company uses to run definitions.">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

Before you configure currency conversion, confirm that:

- Multi-currency is enabled for your org.
- Your definition uses the CRM Analytics or Data 360 runtime.
- Your data sources include currency values.
- The writeback user's currency matches the integration user's currency for definitions with CRM Analytics runtime.

You set the currency conversion preference when you build a definition. The definition honors your preference each time it runs. To use currency conversion in an existing definition, edit the definition and set your preference.

1. In the Data Processing Engine builder, open the definition that you want to configure.
2. In the left panel ![Left panel icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_leftpanel_icon.png), find the **Currency Settings** section.
3. Set the **Currency Conversion** toggle.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d3052e149-option" id="d3052e153">On</th><td style="vertical-align:top;" headers="d3052e149-desc d3052e153">Converts currency fields to a single target currency during the run.</td></tr><tr class=""><th style="vertical-align:top;" headers="d3052e149-option" id="d3052e162">Off</th><td style="vertical-align:top;" headers="d3052e149-desc d3052e162">Keeps currency fields in their original currency.</td></tr></tbody></table>
    
    ![Curreny Settings in DPE](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_currency_setting.png)
4. **Optional:** For a Data 360 definition with the toggle on, in **Currency**, search for and select the target currency ISO code, such as USD, EUR, or GBP.
    
    For the CRM Analytics runtime, no dropdown appears because amounts convert to the integration user's currency. By default, the first available currency value is selected.
5. Add your data sources and select the currency fields you want to process.
6. Add the transformation and writeback nodes. Optionally, if Currency Conversion is Off, map the currency ISO code field in the writeback nodes where currency fields are mapped.
7. Save the definition.

For CRM Analytics runtime definitions, run a full sync after transformation on the local datasets created during the initial sync. The full sync updates those datasets with the latest converted currency values.