---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a20f0d8f56173b6ba27f70b63f8f1f5765e5faecdbae902b97d01a3bcd620f0a
title: Prepare Your Org for Agentforce for Industries Sales Concierge for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_partners_setup_prep_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_partners_setup_prep_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d113e39b0717daddec974b41c948ae32ce8aa2791e619425998e527e415cd1
description: Before you get started with Agentforce for Industries Sales Concierge for Partners, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org for Agentforce for Industries Sales Concierge for Partners

Before you get started with Agentforce for Industries Sales Concierge for Partners, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the
                Agentforce for Manufacturing add-on or included in Agentforce 1 Manufacturing Edition.
                Requires each user to have the Agentforce for Manufacturing add-on to access the
                action.</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure your org is provisioned with these licenses.

- - ManufacturingFoundationAddOn
    - ManufacturingFoundationForExprcCloudAddOn
    - CriteriaBasedSearchFilterAddOn
    - CriteriaBasedSearchFilterExpCloudAddOn
    - InventorySearchAndTransferAddOn
    - ManufacturingPartnerLeadMgmtAddOn
    - EinsteinForManufacturingAddOn
    - UniversalCreditMetering
    - PartnerCommunity
    - PartnerCommunityLogin
    - ProductCatalogManagementAddOn

Make sure these features are enabled.

- Setup> Feature Settings> Manufacturing Generative AI
- Setup> Feature Settings> Manufacturing Generative AI> Manufacturing Agents
- Setup> Feature Settings> Appraisal Management Settings> Appraisal Management
- Setup> Feature Settings> Manufacturing> Partner Lead Management
- Setup> Feature Settings> Criteria-Based Search and Filter Settings> Criteria-Based Search and Filter
- Setup> Feature Settings> Quote Settings> Enable Quotes (Don’t select "Create Quotes Without a Related Opportunity")

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US).

1. To search for dealers, make sure you have set up criteria-based search and filter configurations for the Dealer Product Searchable Field objects. For more information, see [Set Up Dealer Search](https://help.salesforce.com/s/articleView?id=ind.mfg_manage_dealers_for_manufacturing_products.htm&type=5&language=en_US).
2. Set up products and parts, see [Add Components to Product Bundles](https://help.salesforce.com/s/articleView?language=en_US&id=ind.auto_product_related_component.htm&type=5).
3. Set up Seller Product and Service Territory records with valid address values for street, city, and postal code.
4. Set up sharing settings for Dealer Product Searchable Field, Account and Contract (Read/Write), Product, Opportunity, Operating hours, Service Appointment Read/Write), Work Type Group, Work Type, Service Resources, Service Territories. See [Create Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&language=en_US&type=5).
    1. In Setup, in the quick find box, search for and select **Sharing Settings**.
    2. Under Sharing Rules, click **New** for your object’s Sharing Rules.
    3. Enter the relevant details for your partner users.
    4. Save your changes.