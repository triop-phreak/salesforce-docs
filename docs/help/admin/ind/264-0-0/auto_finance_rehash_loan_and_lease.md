---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dfcd00007070251327bfd5feb20fa7a1a6fb6dddd567b8af1f8ecc4a168b420
title: Rehash Vehicle Loan and Lease Proposals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_rehash_loan_and_lease.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_rehash_loan_and_lease.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8979b4a5651b78f8f481ac5affe8d3736f942cf01859d5800521e4366e410629
description: On an Experience Cloud site, dealers can rehash the final proposals that are shared by underwriters for their review. They can change the payment structure and the selected vehicle in the proposal based on customer needs. The underwriter revisits these proposals for further review, and shares these proposals with the dealer with additional stipulations or for final approval.
products:
  - Automotive
release: "264"
---
# Rehash Vehicle Loan and Lease Proposals

On an Experience Cloud site, dealers can rehash the final proposals that are shared by underwriters for their review. They can change the payment structure and the selected vehicle in the proposal based on customer needs. The underwriter revisits these proposals for further review, and shares these proposals with the dealer with additional stipulations or for final approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93094e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93094e69 ">To rehash proposals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93094e69 ">Vehicle and Asset Lending for Partners permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that your admin adds the Application Form Product as a menu item on the Experience Cloud site. See [Navigation Menu](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&type=5&language=en_US).

Make sure that your admin configures these fields in the product configurator.

- LoanTerm
- DownPayment
- LoanAmount
- MSRP

See [Set Up Product Configurator for Rehashing Loans or Leases](https://help.salesforce.com/s/articleView?id=ind.auto_finance_rehash_prod_config_setup.htm&release=264.0.0&type=5 "Set up attributes and pricing procedures to rehash your loan or lease.").

1. Log in to the Experience Cloud site.
2. Select **Application Form Product** from the menu.
3. On the Application Form Products list view page, select a record.
4. Go to the Proposals tab.
    
    All proposals that are either active and in the prequalified or final stage, or inactive and in the final stage are shown. Inactive prequalified proposals aren't shown.
5. In the Currently Selected Proposal section, click **Rehash Proposal**.
6. In the Change The Payment Structure section, enter the new down payment amount and term for the loan or lease.
7. To choose a different vehicle, in the Change The Vehicle section, click **Change Vehicle**.
    
    Use the criteria fields to search for a different vehicle and select the vehicle from the results. The criteria fields, result fields, and the action to select a vehicle depend on the search criteria configuration set up by your admin. See [Configure Criteria-Based Search and Filter for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_rehash_cbsf_setup.htm&release=264.0.0&type=5 "On behalf of the customers, dealers can rehash an active loan or lease proposal by changing the selected vehicle on the application. They can request a different vehicle to meet customer requirements, by using Criteria-Based Search and Filter. Create a search criteria configuration to simplify the experience of searching for a new vehicle."). The Proposed Changes section shows the modified vehicle and the updated down payment amount and term as pills.
8. To generate the values for the calculated fields based on the logic of the product configurator, in the Proposed Changes section, click **Apply Changes**.
9. To create a proposal based on the changes, click **Calculate**.
10. To update the application form record, review the changes and click **Update Application**.
11. Click **Yes**.

The proposal submitted by the dealer is marked as Applicant Revised and sent to the underwriter for review.