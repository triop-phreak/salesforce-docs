---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc2d02d373a92125779640b6d914fbfa23b890c85a8ccc2e649e93945c7a2473
title: Set Up a TPM Account Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_account_plan_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_account_plan_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1329d09ba1f3d37f89b4d6257d0be9679d8d389372e9b02db738fcdcf35bed1c
description: Before your KAMs can create a customer’s account plan view, ensure that you’ve completed the prerequisite tasks.
products:
  - Consumer Goods
release: "264"
---
# Set Up a TPM Account Plan

Before your KAMs can create a customer’s account plan view, ensure that you’ve completed the prerequisite tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51516e66">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51516e66 ">To set up an account plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51516e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Here are the prerequisite tasks that you must complete so that your KAMs can create account plan views.

![Account plan configuration process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_account_plan_configuration_process.png)

1. To enable account planning for a customer, in the customer’s Customer Extensions related list, select **Plan** for the Account Plan Type .
    
    See [Create a Customer](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_customer.htm&release=264.0.0&type=5 "When you create a customer by using a customer template, they inherit the metadata of the sales organization associated that’s with the template.").
2. Configure the KPIs to be used in the account plan view.
    
    1. Create a KPI set with the Usage field set to Plan.
        
        See [Create KPI Sets](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_sets.htm&release=264.0.0&type=5 "Create a KPI set and add KPI definitions to the KPI set based on the object scope of the KPI.").
    2. Create KPI definitions, and then add them to the KPI set. If you set Value Type to Percentage for KPIs that are of the percentage type, then the KPI values are shown with a % symbol in the account plan grid.
        
        See [Create KPI Definitions](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_definitions.htm&release=264.0.0&type=5 "Create KPI definitions, ensuring that each KPI is tailored to specific business needs and accurately reflects performance metrics.").
    3. Specify the subset that each KPI definition belongs to. Add the KPIs that KAMs can edit in the customer business plan to the Baseline Management KPI subset.
        
        See [Create KPI Sets](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_sets.htm&release=264.0.0&type=5 "Create a KPI set and add KPI definitions to the KPI set based on the object scope of the KPI.").
    
    Create at least two account plan KPI sets. One for defining promotion-dependent KPIs (for example, Actual Volume and ROI), and the other for defining promotion-independent KPIs (for example, Baseline).
3. In the Plan Dependent KPI Set field of a customer template, add the KPI set.
    
    See [Create a Customer Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_customer_template.htm&release=264.0.0&type=5 "A customer template is the blueprint to create customer records. A customer template has reference to a sales organization, and therefore contains the metadata that defines the specifics of a process for the sales organization.").
4. To specify the levels of the product hierarchy to be shown in the account plan view, edit the customer template and specify the product levels.
    
    The account plan shows the levels configured in the customer template in addition to the default product level. See [Create a Customer Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_customer_template.htm&release=264.0.0&type=5 "A customer template is the blueprint to create customer records. A customer template has reference to a sales organization, and therefore contains the metadata that defines the specifics of a process for the sales organization.").
5. In the KPI Subsets field in User Settings, assign one or more KPI subsets to the KAM.
    
    Only the KPI subsets that are assigned to the user are available for selection while filtering account plans and they consequently appear in the account plan. See [Create User Settings](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_user_settings.htm&release=264.0.0&type=5 "Create a user setting to control which customers and product categories an individual user can view or edit, and at what access level.").
6. Update your sales organization to include these settings.
    
    1. In Account Product List Type, select the type of the account product list used for promotion planning and account planning.
    2. In Used Reference Date, select the date that's used as a reference to resolve the product hierarchy in the account plan view. This filter is used to select a specific date to determine the product hierarchy to identify the conditions that are applicable for account plan calculation.
    3. To identify the volume and condition tables in processing services (from which a batch process fetches products to create the account product list), specify the measure codes.
    
    See [Create a Sales Organization](https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_create_sales_org.htm&release=264.0.0&type=5 "Use a sales organization to segment your data according to geography, product division, or account team. For example, you can create a sales organization for each country that you do business in and define the details, such as currency, language, and products.").