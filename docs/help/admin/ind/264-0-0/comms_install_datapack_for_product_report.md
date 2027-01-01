---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 693358cda76f4102eaaa3aa7b4ca2693ae4cc5e64dbfacfe44c2caceb76c808c
title: Install DataPack for Product Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_install_datapack_for_product_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d59f1f17c73ea4fc504e8d782a049f7b1a84d7e50ffd886fb1c72cabccaf5a70
description: This section applies to customers who are using OmniStudio for Vlocity from the CME package or OmniStudio Standard with Managed package runtime turned on and Omnistudio Metadata API turned off.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Install DataPack for Product Report

This section applies to customers who are using OmniStudio for Vlocity from the CME package or OmniStudio Standard with Managed package runtime turned on and Omnistudio Metadata API turned off.

See [Export a Product Report in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_t_export_a_product_report_in_product_designer_164974.htm&language=en_US) and [Configure the Product Attributes Report](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_the_product_attributes_report_165052.htm&language=en_US). You must configure the Vlocity Product Designer to add the **Generate Report** button as described in [Configure Vlocity Product Designer for ​Salesforce Industries Communications, Media, and Energy](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_product_designer_for_industries_communicationsmediaandenergy_122260.htm&language=en_US).

If you want to know which OmniStudio objects your Salesforce org is using, see [Does Your Org Use Custom or Standard Objects?](https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&type=5&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44982e59">
              <p style="margin-bottom:0;">Applies to</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44982e65">
              <p style="margin-bottom:0;">Fall '20 and later</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e59 ">
              <p style="margin-bottom:0;">Apex Name</p>
            </td>

            <td data-label="Fall '20 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e65 ">
              <p style="margin-bottom:0;">None. Installs the VlocityDeploy Product Report DataPack.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e59 ">
              <p style="margin-bottom:0;">Where to Run this Job</p>
            </td>

            <td data-label="Fall '20 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e65 ">
              <p style="margin-bottom:0;">CMT Administration tab</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e59 ">
              <p style="margin-bottom:0;">Risks of Running This Job</p>
            </td>

            <td data-label="Fall '20 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e65 ">
              <p style="margin-bottom:0;">Running more than once overwrites the datapacks. If you have modified the associated Omnistudio Data Mappers or Integration Procedures, you'll need to compare the datapacks.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e59 ">
              <p style="margin-bottom:0;">When Not to Run This Job</p>
            </td>

            <td data-label="Fall '20 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e65 ">
              <p style="margin-bottom:0;">If you're using an Org with OmniStudio Standard runtime.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e59 ">
              <p style="margin-bottom:0;">When to Run This Job</p>
            </td>

            <td data-label="Fall '20 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d44982e65 ">
              <p style="margin-bottom:0;">When you are ready to create product reports in Vlocity Product Designer.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Install DataPack for Product Report with OmniStudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report_with_omnistudio_standard_runtime.htm&release=264.0.0&type=5)**  
    This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.