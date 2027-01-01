---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c775d0d3c5576c86b167fe20da4b396da6c33c5be7de1d49fce3a1918dab42a7
title: Extend Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_deep_clone_extend_context_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_extend_context_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbe682e38ec7b10f0b7d9680715a06523a03295179dabeddcbed2181db18c8f1
description: Extend the Out-Of-The-Box (OOTB) context to create a custom context definition with additional attributes, without modifying existing ones. Similarly, you can extend the mapping to include additional mappings, without changing the existing ones.
products:
  - Manufacturing
release: "264"
---
# Extend Context Definition

Extend the Out-Of-The-Box (OOTB) context to create a custom context definition with additional attributes, without modifying existing ones. Similarly, you can extend the mapping to include additional mappings, without changing the existing ones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101911e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101911e72 ">To clone and edit context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101911e72 ">
              <p style="margin-bottom:0;">Context Service Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Ensure that you've set up the Context Service in Setup. To learn more, see [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. On the Standard Definitions tab, find SalesAgreementDeepClone, click the dropdown menu, and select **Extend**.
    
    The Context Definition page appears.
3. Enter a name for the custom context, and Click **Next** .
4. Save your changes.
    
    The new context definition is created and listed on the Custom Definitions tab with its status set to Inactive.
5. On the Custom Definitions tab, open the custom definition you created.
6. Go to the Map Data tab.
    
    By default, an extension of the OOTB context mapping (SalesAgreementDeepCloneMapping) is listed.
7. From the dropdown menu for the SalesAgreementDeepCloneMapping, select **Edit SObject Mapping**.
    
    The Edit Mapping page appears.
8. Select the **Mark as Default** check box and then click **Map**.
    
    The Context Mapping’s builder page opens in a new tab.
9. Link the new or existing unmapped attributes on the Structure tile to the corresponding entity fields on the Connect Objects tile. First, select the attribute, then select the entity field.
    
    You can map the fields only if the parent node level maps to the corresponding entity. These mappings are provided by default as this mapping extends the OOTB context mapping.
10. Map attributes to entity fields within foreign key references in the parent entity.
    1. Click the Add icon next to the foreign key field.
    2. Select an appropriate field from the list.
    3. Make sure the entity field path is correct, doesn’t contain repeated characters, and then map the desired attribute to this field.
    4. Save your changes.
11. On the Context Definitions page, go to the Custom Definitions tab.
12. From the dropdown menu for the context definition you created, select **Activate**.
    
    The status of the context definition changes to Active.