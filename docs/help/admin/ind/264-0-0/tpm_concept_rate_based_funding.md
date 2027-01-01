---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fcfcfcbca89a573ab01d7143265c15f34d874f3552614ef78ea018224acfa3d
title: Rate-Based Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_rate_based_funding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_rate_based_funding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d301566fc82d7e396f53197cb5c5194f8ab2782b0c3daffc73274ce664eca45
description: Rate-based funds (RBFs) generate funding for a customer based on planned volume or revenue, using a rate type such as currency per case, percent of revenue, or fixed distribution.
products:
  - Consumer Goods
release: "264"
---
# Rate-Based Funds

Rate-based funds (RBFs) generate funding for a customer based on planned volume or revenue, using a rate type such as currency per case, percent of revenue, or fixed distribution.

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
    </table>

To set up flexible funds that depend on the volume and revenue planned for a customer, create rate-based funds (RBFs). Every RBF is linked to a customer and a fund type.

The fund type of an RBF is determined from the RBF template that’s used to create the RBF. View the sum of the actual and the remaining RBF funds for a customer in a customer’s fund.

For example, create a fund template (CDF) and then create a fund (CDF FY24) using the fund template with Account 1 as the anchor customer for the fund. Create an RBF template (CDFBaseRPC), and add CDF as the fund type. Then, create three rate-based funds using the RBF template (CDFBaseRPC), and add Account 1 as customer for two of these rate-based funds. In the CDF FY24 fund, the actual and remaining funds show the sum of actual and remaining funds of the rate-based funds associated with Account 1, and not the sum of all rate-based funds created using the CDFBaseRPC template.

The rate types of an RBF reflect the calculation methods that are used to generate funds during promotional activities. Possible rate types are:

- Currency per case: The system credits the RBF with the defined amount for every case of the product sold.
- Percent of Revenue: The system credits the RBF with the defined percentage of product, brand, or category revenue.
- Fixed: The system distributes the total funding across the product hierarchy.

An RBF page shows a product hierarchy grid. The Account Product List Type configured for the sales organization of the RBF template determines the products shown in the grid. If Global Account Product List is selected for the sales organization, the grid shows all categories, brands, and products (standard and BOM header products). If Time-Dependent Account Product List is selected for the sales organization, the grid shows only the products that are added to the customer’s assortments.

KPIs shown in the grid depend on the KPI set added to the associated RBF template.

- **[Create a Rate-Based Fund Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_an_rbf_template.htm&release=264.0.0&type=5)**  
    A rate-based fund (RBF) template is the blueprint to create a rate-based fund, and determines the fund type of the associated RBF.
- **[Create a Rate-Based Fund](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_rate_based_funding.htm&release=264.0.0&type=5)**  
    A rate-based fund (RBF) is a flexible amount that is allocated to an account based on the volume or revenue planned for the customer.
- **[Submit a Rate-Based Funding for Approval](https://help.salesforce.com/s/articleView?id=ind.tpm_task_submit_rate_based_fundings_for_approval.htm&release=264.0.0&type=5)**  
    If an approval process is configured for rate-based funding (RBF), submit the RBF for approval.
- **[Stop Transactions on Rate-Based Funding Records](https://help.salesforce.com/s/articleView?id=ind.tpm_task_stop_transactions_on_rbf_records.htm&release=264.0.0&type=5)**  
    You can stop transactions for a rate-based fund if the RBF is active and approved.
- **[Distribute a Rate-Based Fund](https://help.salesforce.com/s/articleView?id=ind.tpm_task_distribute_rate_based_funding.htm&release=264.0.0&type=5)**  
    Distribute a rate-based fund from the top of a customer hierarchy to create matching funds and copy rates to every account beneath it, instead of creating one RBF per customer.
- **[Override a Distributed Rate-Based Fund](https://help.salesforce.com/s/articleView?id=ind.tpm_task_manually_override_distribute_rbf.htm&release=264.0.0&type=5)**  
    If the rate-based fund (RBF) rates for an account within a customer hierarchy differ from the other accounts in the hierarchy, you can override the rate. Overriding the RBF rate is possible only if the Manual Override check box is selected for the parent RBF.