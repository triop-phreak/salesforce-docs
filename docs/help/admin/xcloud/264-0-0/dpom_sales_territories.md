---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b724b386981cf8cf0ae6d4e08616370361603c43613cf0d72cc88dfe4f8f0e9
title: Set Up Sales Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_sales_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_sales_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db85f3b5f0356ad846daa7b5a52fd3e5159bc54cf53ee1c372d6086c05b883b2
description: Use Sales Territories (formerly known as Enterprise Territory Management) to model your multi-tier distribution network hierarchy and control visibility of Purchase Orders and Goods Received Notes across distributors and subdistributors.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Set Up Sales Territories

Use Sales Territories (formerly known as Enterprise Territory Management) to model your multi-tier distribution network hierarchy and control visibility of Purchase Orders and Goods Received Notes across distributors and subdistributors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

Sales Territories lets you build territory hierarchies, assign accounts using rules or manual mapping, and assign users to manage those territories. With Sales Territories, sharing, visibility, and forecasting automatically roll up through the hierarchy.

For distributors, this capability is critical because distribution networks are rarely flat. Products typically flow from master distributors at the country level to regional subdistributors, and then further to state or pin code-level subdistributors before reaching end customers. Sales Territories models this multi-tier structure and gives suppliers complete visibility into downstream sales activity.

Key capabilities for distributor management include:

- End-to-End Channel Visibility: Track orders and purchase orders from master distributors through subdistributors to end customers across all tiers.
- Distributor-Level Accountability: Each partner sees only their own business, while the supplier has visibility into activity across the entire distribution network.

Considerations and requirements:

- You can set up any number of hierarchies within standard platform guardrails and territory limits.
- Each distributor can only see and manage customers assigned to their territory.
- The hierarchy structure lets parent distributors and the supplier roll up visibility automatically without custom code or complex sharing rules.
- Accounts can be assigned to territories using rules or manual mapping on individual Account pages.

1. Enable Sales Territories. From Setup, search for **Territory Settings**, and turn on Sales Territories.
2. Define territory types that match your business structure (for example, Master Distributor, Subdistributor, Regional).
3. Build the territory model. Navigate to Territory Models, click **New**, and build your hierarchy.
4. Assign accounts and users. Use rules or manual assignment to add accounts to territories, and assign users who manage each territory.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-distributor_po_management-264-0-0-production-enus/0f39f907-44d1-47a0-b99d-9940e2f2f9b9/images/icon_example.png)

Example

This example shows how a supplier uses Sales Territories to manage a multi-tier distribution channel with master distributors and subdistributors.

At the top of the hierarchy is the supplier (Empower Beverages), which has full visibility into:

- Orders and Purchase Orders sent from master distributors to their subdistributors.
- Orders placed by end customers through those subdistributors.

The supplier manages two primary distribution channels in this setup:

- Apex Channel (Master Distributor)
- Metro Channel (Master Distributor)

Each of these master distributors has its own subdistributors mapped to it in the hierarchy.

**Scenario 1: Master Distributor Territory**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1070e187">Details</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1070e190">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d1070e187 ">
                  <ul>
                    <li>Territory Name: Metro Channel</li>

                    <li>Territory Type: Master Distributor</li>

                    <li>Assigned User: John Clark (manages all accounts in this channel)</li>

                  </ul>
                </td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d1070e190 ">
                  <ul>
                    <li>Assign the user (John Clark) who manages the Metro Channel.</li>

                    <li>Map customers at the master level who are directly managed by this
                      territory.</li>

                    <li>All orders placed at this level are for accounts assigned to this master
                      territory.</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

**Scenario 2: Subdistributor Territory**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1070e249">Details</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1070e252">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d1070e249 ">
                  <ul>
                    <li>Territory Name: Metro Regional Subdistributor</li>

                    <li>Territory Type: Subdistributor</li>

                    <li>Parent Territory: Metro Channel</li>

                    <li>Assigned User: [Regional User]</li>

                  </ul>
                </td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d1070e252 ">
                  <ul>
                    <li>Create a child territory under the Metro Channel master distributor.</li>

                    <li>Set the territory type to Subdistributor.</li>

                    <li>Assign the regional user who manages this subdistributor territory.</li>

                    <li>Map accounts to this subdistributor territory level.</li>

                    <li>All orders placed at this level are for accounts assigned to this
                      subdistributor.</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

With this multi-tier hierarchy:

- Subdistributors: Each subdistributor can see and create orders only for the customers they directly manage.
- Parent Distributors: Parent distributors (Metro Channel, Apex Channel) get full access to activity across their subdistributors.
- The supplier: Empower Beverages sees all activity across the entire distribution channel.

For detailed setup instructions, see [Sales Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_intro.htm&language=en_US&type=5).