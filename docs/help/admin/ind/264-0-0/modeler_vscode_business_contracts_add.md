---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e9bdea619e62653e8594a90a2d016f426ef40f7e4e9b76d5a31254c027c11e1
title: Create a Business Object Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_contracts_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_contracts_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dba862693b4b00960c01d7ee9d6e9b1efac3041558a9bcb2e19bb87647859e14
description: Create a BO for a new object record.
products:
  - Consumer Goods
release: "264"
---
# Create a Business Object Contract

Create a BO for a new object record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52740e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52740e54 ">To create a business object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52740e54 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

You can individually create BusinessObject, ListObject, and LookUp contracts. You can create a BO for an existing module or for custom modules.

1. To add a business object to a module, run: `sf modeler workspace add`
2. Select `business object` from the list of resource types.
3. Specify a unique name for the business object.
    
    Use a minimum of 3 and a maximum of 26 characters containing alphanumeric and the underscore symbol. Avoid using 'My' in name.
4. Select the module that you want to create the business object for.
    
    The business object contract and its corresponding datasource contract and method (bl.js) files are created in the specified module.
    
    ![business\_contracts\_add](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_vscode_business_contracts_add.png)