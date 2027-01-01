---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4f36918034abcece18585a49080fd95bc7d81aa3b173324d24cab73dc890e76
title: "Skills Reference for Salesforce in ChatGPT: Revenue Cloud (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/chatgpt_revenue_cloud_skills_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.chatgpt_revenue_cloud_skills_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 238c0b91f93a055610d61f3060f816dba640b750333def4671952f0a894698cd
description: Browse the skills for Revenue teams available in Salesforce in ChatGPT, organized by use case.
products:
  - Platform
release: "264"
---
# Skills Reference for Salesforce in ChatGPT: Revenue Cloud (Beta)

Browse the skills for Revenue teams available in Salesforce in ChatGPT, organized by use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Revenue Cloud Advanced license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires ChatGPT Business or ChatGPT Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Skills are prebuilt prompts that specify exactly what data to pull and what action to take. ChatGPT automatically matches your request to the right skill, so you don't need to know a skill's name. See [How Skills Work in Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_how_skills_work.htm&release=264.0.0&type=5 "Skills are built-in instructions that tell ChatGPT what Salesforce data to access and what to do with it. Ask in your own words, and ChatGPT picks the right skill.") and [Use AI Skills for Salesforce Development](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) for more details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Skills marked with an asterisk can create and update records. Your admin decides whether Salesforce in ChatGPT can change records or stays read only. See [Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&release=264.0.0&type=5 "Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.").

Jump to category:

- [Product Catalog](https://help.salesforce.com/s/articleView?id=platform.chatgpt_revenue_cloud_skills_ref.htm&release=264.0.0&type=5)
- [Quotes and Orders](https://help.salesforce.com/s/articleView?id=platform.chatgpt_revenue_cloud_skills_ref.htm&release=264.0.0&type=5)
- [Approvals and Assets](https://help.salesforce.com/s/articleView?id=platform.chatgpt_revenue_cloud_skills_ref.htm&release=264.0.0&type=5)

## Product Catalog

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:44.44444444444444%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e140">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e143">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e146">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e140 ">Manage Product Catalog * (<code>revenue-catalog-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e143 ">Create or update products, selling models, and prices in the product catalog from a
              CSV or JSON table.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e146 ">
              <ul>
                <li>"Import the product and prices from this CSV file."</li>

                <li>"Add an annual termed selling model for the Lumenix product and price it at $150."</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Quotes and Orders

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:44.44444444444444%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e200">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e203">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e206">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e200 ">Manage Quotes * (<code>revenue-quote-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e203 ">Create a quote with priced lines; add, update, or delete lines; and reprice a
              quote.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e206 ">
              <ul>
                <li>"Create a quote for Acme and name it as Quantum Bit Q3 Initial Sale."</li>

                <li>"Suggest Quantum Bit products to add to this quote."</li>

                <li>"Add products Quantum Bit Full Solution, 25 Quantum Bit User Licenses, Quantum Bit
                  Analytics, Quantum Support Plus, and Quantum Bit Onboarding."</li>

                <li>"Reprice this quote."</li>

                <li>"Apply a 5% discount on Quantum Bit Analytics."</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e200 ">Manage Orders * (<code>revenue-order-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e203 ">Convert an accepted quote into draft orders, create an order, edit lines, reprice, and
              activate.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e206 ">
              <ul>
                <li>"Convert the Quantum Bit quote to an order."</li>

                <li>"Yes, activate this order."</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Approvals and Assets

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:44.44444444444444%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e293">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e296">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9688e299">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e293 ">Manage Approvals * (<code>approvals-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e296 ">Submit or recall an approval request and approve or reject a work item.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e299 ">
              <ul>
                <li>"Submit this quote for approval."</li>

                <li>"Show me my pending approval work items."</li>

                <li>"Yes, approve this approval work item."</li>

                <li>"Show me the status of the Quantum Bit approval submission."</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e293 ">Manage Assets * (<code>revenue-asset-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e296 ">View assets, provision assets from an activated order, and amend, renew, or cancel
              assets.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d9688e299 ">
              <ul>
                <li>"Show me the assets for the Acme account."</li>

                <li>"Make a renewal quote for Quantum Bit Full Solution."</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>