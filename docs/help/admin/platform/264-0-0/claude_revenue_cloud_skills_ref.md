---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b0f876bfd236c1d3468845240bd834f67aface57df388e4ffdf2711638f3c47
title: "Skills Reference for Salesforce in Claude: Revenue"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/claude_revenue_cloud_skills_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.claude_revenue_cloud_skills_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d82007226cf4c81333d541faf7ca226ed0ed33116a9c7f1846157d1c4a81bbb1
description: Browse the skills for Revenue teams available in Salesforce in Claude, organized by use case.
products:
  - Platform
release: "264"
---
# Skills Reference for Salesforce in Claude: Revenue

Browse the skills for Revenue teams available in Salesforce in Claude, organized by use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

Skills are prebuilt prompts that specify exactly what data to pull and what action to take. Claude automatically matches your request to the right skill. You don't need to know a skill's name, but you can run a skill directly by typing "/" followed by the skill ID. See [How Skills Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.how_skills_work.htm&release=264.0.0&type=5 "Learn how skills automatically match your requests to the right action in Salesforce in Claude.").

These skills require Revenue Cloud Advanced. Each skill works only with the Revenue Cloud features that your org has licenses for and that you have access to.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Skills marked with an asterisk (\*) can create and update records. Your admin decides whether Salesforce in Claude can change records. See [How Record Creation and Updates Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.salesforce_in_claude_record_crud.htm&release=264.0.0&type=5 "Learn how record creation, editing, permissions, and validation rules function when managing records in Salesforce in Claude.").

Jump to category:

- [Product Catalog](#claude_revenue_cloud_skills_ref__product_catalog)
- [Quotes and Orders](#claude_revenue_cloud_skills_ref__quotes_and_orders)
- [Approvals and Assets](#claude_revenue_cloud_skills_ref__approvals_and_assets)

## Product Catalog

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.809523809523814%">
          <col style="width:42.85714285714287%">
          <col style="width:33.333333333333336%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e136">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e139">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e142">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e136 ">Manage Product Catalog * (<code>revenue-catalog-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e139 ">Create or update products, selling models, and prices in the product catalog from a CSV or JSON table.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e142 ">
              <ul>
                <li><q>Import the product and prices from this CSV file.</q></li>

                <li><q>Add an annual termed selling model for the Lumenix product and price it at $150.</q></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Quotes and Orders

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.809523809523814%">
          <col style="width:42.85714285714287%">
          <col style="width:33.333333333333336%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e198">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e201">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e204">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e198 ">Manage Quotes * (<code>revenue-quote-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e201 ">Create a quote with priced lines; add, update, or delete lines; and reprice a quote.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e204 ">
              <ul>
                <li><q>Create a quote for Acme and name it as Quantum Bit Q3 Initial Sale.</q></li>

                <li><q>Suggest Quantum Bit products to add to this quote.</q></li>

                <li><q>Add products Quantum Bit Full Solution, 25 Quantum Bit User Licenses, Quantum Bit Analytics, Quantum Support Plus, and Quantum Bit Onboarding.</q></li>

                <li><q>Reprice this quote.</q></li>

                <li><q>Apply a 5% discount on Quantum Bit Analytics.</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e198 ">Manage Orders * (<code>revenue-order-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e201 ">Convert an accepted quote into draft orders, create an order, edit lines, reprice, and activate.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e204 ">
              <ul>
                <li><q>Convert the Quantum Bit quote to an order.</q></li>

                <li><q>Yes, activate this order.</q></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Approvals and Assets

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.809523809523814%">
          <col style="width:42.85714285714287%">
          <col style="width:33.333333333333336%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e298">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e301">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1293e304">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e298 ">Manage Approvals * (<code>approvals-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e301 ">Submit or recall an approval request and approve or reject a work item.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e304 ">
              <ul>
                <li><q>Submit this quote for approval.</q></li>

                <li><q>Show me my pending approval work items.</q></li>

                <li><q>Yes, approve this approval work item.</q></li>

                <li><q>Show me the status of the Quantum Bit approval submission.</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e298 ">Manage Assets * (<code>revenue-asset-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e301 ">View assets, provision assets from an activated order, and amend, renew, or cancel assets.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d1293e304 ">
              <ul>
                <li><q>Show me the assets for the Acme account.</q></li>

                <li><q>Make a renewal quote for Quantum Bit Full Solution.</q></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>