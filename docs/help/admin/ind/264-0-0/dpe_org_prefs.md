---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb835a5a7dba2abde9567cdc1c7bca2870c9aa9097f862991c3a138944e49481
title: Prerequisites for Data Processing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_org_prefs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_org_prefs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbb8cde4e393cd2d316a1081d96a09fc2f2f92da21d05973073312070289415b
description: Configure prerequisite Salesforce products that Data Processing Engine uses to run definitions and to offer generative AI capabilities to users.
products:
  - Cross Cloud
release: "264"
---
# Prerequisites for Data Processing Engine

Configure prerequisite Salesforce products that Data Processing Engine uses to run definitions and to offer generative AI capabilities to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Definition Runtime Platform Requirements

Data Processing Engine supports these definition runtime platforms. Before you start creating and running definitions, make sure that your company's preferred runtime platform is ready.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7962e68">CRM Analytics</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7962e71"><span>Data 360</span></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7962e75">On-Demand</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="CRM Analytics" class="slds-cell-wrap" style="vertical-align:top;" headers="d7962e68 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup_enable.htm&amp;language=en_US" target="_blank">Turn on Data Pipelines</a></td>

            <td data-label="Data 360" class="slds-cell-wrap" style="vertical-align:top;" headers="d7962e71 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&amp;language=en_US" target="_blank">Set Up and Turn On Data 360</a></p>
              <p>AND</p>
              <p>Provide the Data Cloud Architect permission set access to the default data space
                and other data spaces in which definitions are created</p>
              <p>AND</p>
              <p>Provide Data Cloud permission sets access to data spaces, see <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&amp;language=en_US" target="_blank">Associate a Permission Set with a Data
                  Space</a></p>
              <p>AND</p>
              <p style="margin-bottom:0;">Turn on <a href="https://help.salesforce.com/s/articleView?id=ind.change_default_settings_csv_file.htm&amp;type=5&amp;language=en_US" target="_blank">CSV File Import</a> to upload CSV files as
                data sources</p>
            </td>

            <td data-label="On-Demand" class="slds-cell-wrap" style="vertical-align:top;" headers="d7962e75 ">Confirm that your org has the Data Processing Engine On Demand permission set
              license to run <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_on_demand.htm&amp;type=5&amp;language=en_US" target="_blank">on-demand definitions</a>. If your org doesn't
              have the permission set license, contact your Salesforce account executive.</td>

          </tr>
        </tbody>
      </table>

## Generative AI Requirements

To generate field mapping suggestions in Writeback Object nodes, turn on [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_einstein_generative_ai.htm&language=en_US).