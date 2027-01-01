---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 071a1add361ec2a2568fb8c40e6c655fc3c54f9b010d55fcd04d0f8d0b0310e5
title: Prepare Integration Procedures and Omnistudio Data Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/consumption_framework_prepare_integration_procedures_and_dataraptors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.consumption_framework_prepare_integration_procedures_and_dataraptors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f0257e2850ef10fe58f54f09404300374887bcee5db6519c2aae797573fb41d
description: As a prerequisite to setting up integration definitions, create the Data Mapper and the relevant integration procedures to define the integrations.
products:
  - Financial Services
release: "264"
---
# Prepare Integration Procedures and Omnistudio Data Mapper

As a prerequisite to setting up integration definitions, create the Data Mapper and the relevant integration procedures to define the integrations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d225425e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225425e63 ">To create Omnistudio Data Mapper and Integration Procedures</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225425e63 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225425e63 ">To access and view the Omnistudio Data Mapper and Integration Procedure
              information</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225425e63 ">Omnistudio User</td>

          </tr>
        </tbody>
      </table>

To integrate identity verification systems, create a Data Mapper Extract as an input to the API callout and create an integration procedure by using the Omnistudio Data Mapper. To handle the response from the API callout, create a Data Mapper Load and another Integration Procedure.

#### See Also

- [_Salesforce Help_: Create an Integration Procedure](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&language=en_US)