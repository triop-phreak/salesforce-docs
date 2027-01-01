---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c0e4c0b1a3694afbb112150e32ad1b3922c5ab261b1ba2d39372232e8236b2
title: Create Custom Context Definition and Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_create_custom_defintion_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_create_custom_defintion_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92b540dbc4d7e1e8d206c41f25afc480cbdca4534685beea98da1a2b5dfb92c3
description: Customise the InsBrokeragePolicyContext context definition to meet your business requirements.
products:
  - Insurance
release: "264"
---
# Create Custom Context Definition and Mapping

Customise the InsBrokeragePolicyContext context definition to meet your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d317338e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d317338e71 ">To create custom context definitions and mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d317338e71 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

See [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US) for more information on how to create, activate, extend, upgrade, and clone a context definition.

1. In Setup, find and select **Context Definitions**.
2. Click the action menu for InsBrokeragePolicyContext context definition and select **Extend**.
3. Enter a name and save your changes.
    
    The context definition extension is an asynchronous process and may take some time to complete. The extended definition gets created and appears under the Custom Definitions, and it inherits the entire structure and mapping from the standard context definition.
4. To add new context mapping, follow [these](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US) instructions.
    
    Deactivate the context definition before adding any mappings. Ensure not to select the Automatic Salesforce object mapping checkbox because the automatic mapping is not supported for Insurance Brokerage.
    
    Ensure that the Required fields are mapped during the manual mapping to avoid unknown errors when performing policy lifecycle operations.
5. Activate the context definition.