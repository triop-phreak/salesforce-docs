---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0834154f42884d36293f1a4139274363e630e49717aa745fba80a29873562d0
title: Add Data Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_data_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_data_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d618ce73c6b3cb84b4a46b0ad37a9d963ea4019acc67fd5c3924cc6335a694b6
description: You can create data attributes to store information from a client. The Request Insurance Proof service process has predefined data attributes. Create more data attributes to suit your business requirements.
products:
  - Insurance
release: "264"
---
# Add Data Attributes

You can create data attributes to store information from a client. The Request Insurance Proof service process has predefined data attributes. Create more data attributes to suit your business requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To set up the Request Insurance Proof service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case,
                Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension OR FSC Sales</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To use Request Insurance Proof service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case,
                Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension OR FSC Sales </p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Service Process Studio, and then select **Service Process Studio**.
2. Edit a service process or create one.
3. Select **Data Attributes**, and then click **New Data Attribute**.
4. Enter an attribute name and an API name.
5. Select an attribute type.
6. Select a data type.
7. If needed, select a parent attribute.
8. If needed, enter a default value and description.
9. To make this attribute mandatory for record creation, select **Required**.
10. Click **Add**.
11. Save your changes.