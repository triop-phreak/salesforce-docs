---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af7e08653d5ebd1b682ba1ff69fb41233a99f876269c36e3904c3a317d882335
title: Prepare Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_cust_setup_prep_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_setup_prep_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e797df5936f214cf32f9e9b09d69177c2a4de8df16e87970519cd5af73716ebf
description: Provision the required licenses, turn on settings, and create the records that the agent uses.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org

Provision the required licenses, turn on settings, and create the records that the agent uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with the Agentforce for Manufacturing add-on or
                included in Agentforce 1 Manufacturing Edition. Requires each user to have the
                Agentforce for Manufacturing add-on to access the action.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

This agent requires the Industries: Sales Concierge For Experience Cloud org permission, which gates Sales Concierge access for Customer Community Plus users.

1. Provision these add-on and community licenses for your org.
    1. ManufacturingFoundationAddOn
    2. ManufacturingFoundationForExprcCloudAddOn
    3. CriteriaBasedSearchAndFilterAddOn
    4. CriteriaBasedSearchFilterExpCloudAddOn
    5. EinsteinForManufacturingAddOn
    6. UniversalCreditMetering
    7. CustomerCommunityPlus
    8. CustomerCommunityPlusLogin
    9. UnifiedCatalogAddOn
    10. UnifiedCatalogCommunityUserAddOn
    11. IndustriesServiceExcellenceAddOn
    12. EinsteinGPTPlatformAddOn
    13. EinsteinGPTPromptBuilderAddOn
    14. EinsteinGPTFieldGenerationAddOn
    15. EinsteinForSvcinovtAddOn
    16. ContextServiceBaseAddOn
    17. EinsteinGPTCopilotAddOn
    18. ManufacturingPartnerLeadMgmtAddOn
    19. AgentforceServiceAgentAddon
2. To embed the agent in an Experience Cloud site with Messaging for In-App and Web, also provision the messaging and service licenses required for your deployment, such as EmbeddedServiceMessaging and EmbeddedServiceMessagingUserPsl.
3. Turn on these settings.
    1. Setup > Feature Settings > Manufacturing Generative AI
    2. Setup > Feature Settings > Manufacturing Generative AI > Manufacturing Service Agents
    3. Setup > Feature Settings > Appraisal Management Settings > Appraisal Management
    4. Setup > Feature Settings > Criteria-Based Search and Filter Settings > Criteria-Based Search and Filter
    5. Setup > Feature Settings > Quote Settings > Enable Quotes
    6. Setup > Feature Settings > Manufacturing Settings > Partner Lead Management
4. To search for dealers, make sure you have set up criteria-based search and filter configurations for the Dealer Product Searchable Field objects. For more information, see **Set Up Dealer Search**.
5. Create dealer accounts, service territory, and business profile records for the dealers that customers search and book with.
6. Set up products and parts. See **Add Components to Product Bundles**.
7. Create price book and price book entry records, including the standard price book.
8. Set up Seller Product and Service Territory records with valid street, city, and postal code values.
9. Set up required picklist values for Appraisal Management fields in Object Manager. For examples, see **Custom Picklist Values for Appraisal Management**.
10. Set organization-wide defaults to Public Read Only for the objects that Customer Community Plus users access through the service process: Product, Catalog, Product Configuration Flow, Product Configuration Flow Parameter, Product Component Group, Product Component Group Override, Product Related Component Override, Product Configuration Section, Opportunity, and Preferred Seller.
11. Set up sharing settings for Dealer Product Searchable Field, Account and Contract (Read/Write), Product, Opportunity, Operating hours, Service Appointment (Read/Write), Work Type Group, Work Type, Service Resources, and Service Territories. See **Create Sharing Rules**.
    1. In Setup, in the Quick Find box, search for and select **Sharing Settings**.
    2. Under Sharing Rules, click **New** for your object’s Sharing Rules.
    3. Enter the relevant details for your partner users.
    4. Save your changes.