---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05538d4614e70aefa4115d6df4d7ce9b9b8ad4b1dd146e4db818ec8652ca6d22
title: Create an Integration Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a1b1453753fc5a695db98c079f0226ee917105466abe7e784343ee99dc9f4b4
description: Use integration definitions to quickly set up integrations with different external endpoints by using a low-code interface. Create integration definitions for Apex classes used to integrate with third-party systems.
products:
  - Life Sciences
release: "264"
---
# Create an Integration Definition

Use integration definitions to quickly set up integrations with different external endpoints by using a low-code interface. Create integration definitions for Apex classes used to integrate with third-party systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76221e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76221e68 ">To create an integration definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76221e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you create an integration definition, make sure your named credential is set up. This named credential is typically auto-created as part of the MuleSoft integration and Connected App setup. Find the named credential in the {MuleSoft Application Name}\_provider-services-impl format.

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **New**.
3. For Type, select **Apex Defined**.
4. For Name, enter the name of the integration definition.
    
    The Developer Name is auto-populated.
5. For Apex Class, select **lsc4ce.ExternalSearchCalloutService**.
6. For Attribute Value, enter the API Name of your named credential.
7. Click **Save and Activate**.