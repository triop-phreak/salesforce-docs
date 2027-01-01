---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 916d403f86cfaa95d940f310e8e425f76c962fca2b31101d48f376a9c1229c1d
title: Create Supplier Recovery Claims in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_supplier_recovery_claims_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_supplier_recovery_claims_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 210c978c415ae8d888bcfef2918883f42fde59cfa3884753125dcd965bfb9fd6
description: Supplier recovery specialists capture details about the expenses incurred due to defects that arise in parts and components procured from suppliers. Create the supplier recovery claims from corresponding warranty claims.
products:
  - Automotive
release: "264"
---
# Create Supplier Recovery Claims in Automotive Cloud

Supplier recovery specialists capture details about the expenses incurred due to defects that arise in parts and components procured from suppliers. Create the supplier recovery claims from corresponding warranty claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131190e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e63 ">To create supplier recovery claims</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e63 ">Warranty Lifecycle Management and Claims Management Foundation</td>

          </tr>
        </tbody>
      </table>

Ensure that your admin adds the relevant fields and the Create Supplier Recovery Claim action to the page layout for the Claim object. Also, ensure that you have the required field-level permissions.

You can create a supplier recovery claim for each causal part in a warranty claim. The information in the supplier claim is derived from the warranty claim. Here's how the records are created:

- Claim: The information from the warranty claim record is replicated in the supplier recovery claim record.
- Claim Item: The information from the warranty claim item record is replicated in the supplier recovery claim item record.
- Claim Coverage: A claim coverage record in the warranty claim represents a causal part. A supplier recovery claim coverage record is created for each causal part in the warranty claim.
- Claim Coverage Payment Details: For each supplier recovery claim coverage, the supplier recovery claim coverage payment detail records are created according to two key values. These key values are defined in the contract terms as the expense recovery type and the replacement part.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.65384615384615%">
          <col style="width:32.05128205128205%">
          <col style="width:34.294871794871796%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d131190e120">Key Values For Claim Coverage Payment Detail
              Records</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131190e126">Expense RECOVERY type of the sales contract line</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d131190e129">replacement part</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Expense RECOVERY type of the sales contract line" class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e126 ">&nbsp;</td>

            <td data-label="replacement part" class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e129 ">Same as Causal Part</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e129 ">Not the same as Causal Part</td>

          </tr>
          <tr class="">
            <td data-label="Expense RECOVERY type of the sales contract line" class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e126 ">
              <strong class="uicontrol">Part Expense</strong>
            </td>

            <td data-label="replacement part" class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e129 ">
              <p>The claim coverage payment detail record is created.</p>
              <p style="margin-bottom:0;">Claimed Amount = Quantity x Unit Price in Sales Contract Line</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e129 ">The claim coverage payment detail record isn’t created.</td>

          </tr>
          <tr class="">
            <td data-label="Expense RECOVERY type of the sales contract line" class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e126 ">
              <strong class="uicontrol">Total Expense</strong>
            </td>

            <td data-label="replacement part" class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e129 ">
              <p>The claim coverage payment detail record is created.</p>
              <p style="margin-bottom:0;">Claimed Amount =
                Quantity x Unit Price in Sales Contract Line</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131190e120 d131190e129 ">
              <p>The claim coverage payment detail record is created without a claimed amount. </p>
              <p style="margin-bottom:0;">Claimed Amount = To be specified by the manufacturer</p>
            </td>

          </tr>
        </tbody>
      </table>

If there are multiple suppliers for a causal part, the account name and claimed amount in the claim coverage payment detail records are not prefilled by Salesforce. Specify this information manually. You can also manually create claim coverage payment detail records for other expenses that can be covered by the supplier based on the contract terms.

Create a supplier recovery claim record.

1. From the App Launcher, find and select **Claims**.
2. From the list, open the warranty claim record for which you want to raise a supplier recovery claim.
3. In the quick action menu, click **Create Supplier Recovery Claims**.
4. Review the records and edit the fields, if necessary.
5. To submit a claim to the supplier, select **Submitted** in the Status field and save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

Jiyoo Group is a supplier for Neo Motors, an automotive Original Equipment Manufacturer. They supply the products, Neo Battery and Neo Spark Plug.

Neo Motors and Jiyoo Group enter into a contract.

- Contract Number: 0001
- Account Name: Rayler Parts
- Status: Activated
- Contract Start Date: August 16, 2024
- Contract Term (months): 12

The contract includes these sales contract line items.

     
| Name | Product | Quantity | Unit Price | Expense Recovery Type | Part Return |
| --- | --- | --- | --- | --- | --- |
| SalesContractLine0001 | Neo Battery | 50 | US$2,000 | Part Expense | True |
| SalesContractLine02 | Neo Spark Plug | 100 | US$800 | Total Expense | False |

Neo Motors receives a warranty claim from Dream Dealers, a partner dealership, that includes Neo battery and Neo spark plug as two causal parts for the Neo Sedan NXi vehicle.

The supplier recovery specialist at Neo Motors raises supplier recovery claims from the warranty claim to reimburse the expenses incurred on these parts provided by Jiyoo Group. Two claim records of the type Supplier Recovery Claim are created, one for each causal part. Each claim record has a claim item record. The claim item records contain information about the defective asset and the causal parts. Each claim item record has these claim coverage records.

- A claim coverage named "Overheating Battery" for the causal part, Neo Battery S0S5
- A claim coverage named "Defective Spark Plug" for the causal part, Spark Plug 200I

Let's look at these claim coverage payment details.

For the Overheating Battery claim coverage record, these are the claim coverage payment detail records.

- Replaced Part charges for one battery replacement with claimed amount: 1 x $2,600 = $2,600
- Labor charges for replacing defective battery: $500

The unit price in the contract is $2,000, so Salesforce calculates the claim amount as $2,000 + $500 = $2,500. As the contract only covers parts expense, Neo Motors has to manually remove the labor charges from the claim coverage record before submitting the supplier recovery claim. This brings the total claimed amount for the supplier recovery claim to $2,000.

For the Defective Spark Plug claim coverage record, these are the claim coverage payment detail records.

- Replaced parts expense for one spark plug replacement with claimed amount: 1 x $800 = $800
- Travel expense for replacing defective spark plug: $100

Since the contract covers total expense, Jiyoo Group covers the travel expense claimed by Neo Motors as well. So, the total claimed amount for the supplier recovery claim is $900.