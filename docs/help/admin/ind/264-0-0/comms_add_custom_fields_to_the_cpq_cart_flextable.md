---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b4ca7358449885e8ada47f6cf9a5154218b06eb8aca723ce309952121b04f21
title: Add Custom Fields to the CPQ Cart FlexTable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_custom_fields_to_the_cpq_cart_flextable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_custom_fields_to_the_cpq_cart_flextable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7299abb46b3ae95647ce53d556f07aed2c851488259230c091de017feb7303bd
description: Extend the CPQ cart to display custom fields by updating the cpqCartFlexTable FlexCard and configuring event listeners on the global header FlexCards for Opportunity, Quote, and Order.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Custom Fields to the CPQ Cart FlexTable

Extend the CPQ cart to display custom fields by updating the cpqCartFlexTable FlexCard and configuring event listeners on the global header FlexCards for Opportunity, Quote, and Order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for CME Managed Package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d241866e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d241866e69 ">To enable CPQ Cart FlexCard</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241866e69 ">CME Managed Package license</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241866e69 ">Agentforce for CME Managed Package</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Creating a new version of a managed FlexCard does not affect the active version until you explicitly activate it. Test your changes in a sandbox before activating in production.

Before you begin ensure you have access to OmniStudio FlexCards in your org and the necessary permissions to create new versions of managed FlexCards.

1. Log in to your Salesforce org with your credentials.
2. Navigate to OmniStudio and open FlexCards.
3. Search for and open the cpqCartFlexTable FlexCard.
4. Click Create New Version to create a working copy.
5. Add your custom fields to the FlexCard canvas and configure their data source bindings.
6. Add Custom Attributes for each custom field you added, mapping the attribute name and value as required.
7. Activate the new version of the FlexCard.
8. Search for and open the cpqGlobalHeaderOpportunity FlexCard. Repeat this step for the Quote header FlexCard and the Order header FlexCard.
9. Click Create New Version for each header FlexCard.
10. Click the gear icon on the right side of the FlexCard editor to open the FlexCard properties.
11. Under Event Listeners, click Add and enter the required event listener values.
12. Under the event listener, click Add Input Parameters and configure the input parameter name-value pairs as required. Refer to the input parameters shared here.
    
    ![Editable CPQ Felxcards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/editableCPQflexcards.png)
13. Save and activate each updated header FlexCard version.

Your custom fields appear in the CPQ cart, and the Opportunity, Quote, and Order header FlexCards are configured to listen for and pass the required events and parameters to the cart.