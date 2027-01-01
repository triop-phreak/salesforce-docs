---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff38f46542dbed63e179bce4dd20a02778dc32fa9fa57d05da40173db55455d6
title: Coterminate Subscription Assets with Contract End Dates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_coterminate_with_contract_end_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_coterminate_with_contract_end_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9df7cfe8e5ba52e7cc49ce69219a2d2694366d9df164f279de4e9cbb8c215f03
description: Synchronize subscription end dates with their corresponding contract end dates to improve accuracy and efficiency in sales and renewal processes. Cotermination reduces manual mistakes, simplifies renewals, and minimizes administrative tasks associated with managing subscription lifecycles.
products:
  - Revenue Cloud
release: "264"
---
# Coterminate Subscription Assets with Contract End Dates

Synchronize subscription end dates with their corresponding contract end dates to improve accuracy and efficiency in sales and renewal processes. Cotermination reduces manual mistakes, simplifies renewals, and minimizes administrative tasks associated with managing subscription lifecycles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237338e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237338e71 ">To use contract cotermination:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237338e71 ">Renew Assets user permission</td>

          </tr>
        </tbody>
      </table>

- **[Considerations for Contract Cotermination](https://help.salesforce.com/s/articleView?id=ind.qocal_coterminate_contract_important_considerations.htm&release=264.0.0&type=5)**  
    Review the limitations and requirements for aligning subscription end dates with contract end dates to ensure successful sales and renewal processes. Reference these specifics when you build or troubleshoot transactions that use cotermination.

## Prerequisites to Use Cotermination

Before you begin, configure Contract Cotermination.

1. In Setup, select **Object Manager**.
2. Search for and select **Contract**.
3. In the Contract Layout, add the Co-termination field to the Contract Detail section.

After you turn on cotermination, API validation prevents saving quote line items (QLIs) or order line items (OLIs) if their end dates don’t align with the contract end date. Sales reps typically operate at the contract level, so synchronized end dates for all subscriptions within a contract facilitate smooth renewal events.

### Perform Contract Cotermination

1. From the App Launcher, search for and select **Contracts**.
2. Select a contract record
3. On the Details tab, select **Contract Cotermination**.
4. Create an initial sale, amendment, or renewal quote or order for that contract.
5. Add termed subscription products to the quote or order.
    
    The quote line item (QLI) or order line item (OLI) end date automatically populates to match the contract end date. The system locks these end dates to prevent manual edits.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

- Consider contract A with a start date of 1/1/2025 and an end date of 12/31/2025 with cotermination enabled.
- User created an initial sale order on 2/1/2025 and assigned the order to contract A.
- User added a product to the order and noted that the OLI's start and end dates are automatically set to 2/1/2025–12/31/2025. With the end date locked, the subscription end date is set to coterminate with the contract end date.
- After the Quote-to-Order process and assetization, the product is created with subscription dates of 2/1/2025–12/31/2025.

Add-on sale order:

- User starts with the same contract A with a start date of 1/1/2025 and an end date of 12/31/2025.
- User adds another product to this contract on 3/1/2025 by creating an initial sale order and linking it to contract A.
- The QLI's start date and end date are automatically set to 3/1/2025–12/31/2025. The subscription end date is set to the contract end date.
- After assetization, the product is created with subscription dates of 3/1/2025–12/31/2025.

Amendment order: A user extends contract A’s end date to 6/30/2026 and then amends a product. The product’s QLI end date automatically adjusts to 6/30/2026.

Renewal order: If you’re renewing a contract where the cotermination flag is set to True, subscription end dates automatically align with the contract renewal date.

Negative amendments with contract date changes: An initial sale of 100 product licenses with a start date 1/1/2025 and an end date 12/31/2025 are under a cotermed contract. Later, if the user extends the contract end date to 6/1/2026 with a negative amendment of 10 licenses, the end dates of the remaining 90 licenses update to 6/1/2026.

### Cotermination Scenarios

Review these examples of how the feature automatically aligns subscription end dates.

1. Initial Order Sale
    
    For a contract with a start date of 1/1/2025 and an end date of 12/31/2025, an initial sale order created on 2/1/2025 automatically sets the OLI start and end dates to 2/1/2025–12/31/2025. After assetization, the product carries these same subscription dates.
2. Add-on Sale Order
    
    Adding another product to the same contract on 3/1/2025 via an initial sale order automatically sets the QLI dates to 3/1/2025–12/31/2025 to match the contract end date.
3. Amendment Order
    
    When a user extends the contract end date to 6/30/2026 and amends a product, the QLI end date automatically adjusts to 6/30/2026.
4. Renewal Order
    
    If you renew a contract with the cotermination flag set to True, subscription end dates automatically align with the contract renewal date.
5. Negative Amendments with Contract Date Changes
    
    If a user extends a contract end date to 6/1/2026 while performing a negative amendment for 10 licenses of an original 100-license sale, the end dates for the remaining 90 licenses update to 6/1/2026.