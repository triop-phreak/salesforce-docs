---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e50cd26e82bf6676e0abb3fab7339076f0f035e425e905328dc0a5ebb8cf520c
title: Recommended Customizations for Experience Cloud Sites for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_experience_cloud_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bce74b02aae928a859bddb73bb51cbc702e5ee5f719c82d945da0ed9b39bae3
description: Customize your Experience Cloud site for Manufacturing to collaborate with partner users on sales agreements, forecasts, assets, warranties, and so on. You can also customize the site to help customer users track the details on their fleets, cases, work orders, and so on.
products:
  - Manufacturing
release: "264"
---
# Recommended Customizations for Experience Cloud Sites for Manufacturing

Customize your Experience Cloud site for Manufacturing to collaborate with partner users on sales agreements, forecasts, assets, warranties, and so on. You can also customize the site to help customer users track the details on their fleets, cases, work orders, and so on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To learn how to style your site, create and customize pages, add branding, and create role-based experiences, see [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&type=5&language=en_US).

Here are the recommended customizations for Experience Cloud sites for Manufacturing for some example use cases.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:36.496350364963504%">
          <col style="width:63.503649635036496%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47739e76">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47739e79">Recommended Customizations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Collaborate on run-rate business and sales agreements with partners</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>If you use the Manufacturing template to create your site, partner users can view a
                list of sales agreements on the Sales Agreements tab on the site. </p>
              <p style="margin-bottom:0;">If you don’t use the
                Manufacturing template, you can add a menu item for the Sales Agreement object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Show partners advanced account forecasts on sales, demand, manufacturing programs,
              service part inventory, and so on</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>If you use the Manufacturing template to create your site, partner users can view
                forecasts on the Advanced Account Forecasts tab on the site.</p>
              <p style="margin-bottom:0;">If you don’t use the Manufacturing template, you can add a menu item for the Advanced
                Account Forecast Set Use or Advanced Account Forecast Set Partner objects. You can also add
                a menu item for the Manufacturing Program object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Show partners information on rebate programs and ship and debit programs, and capture
              rebate and ship and debit claims</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>If you use the Manufacturing template to create your site, partner users can view rebate
                programs, proofs of sale, and payout details on the My Programs, My Documents, and My
                Payouts tabs on the site.</p>
              <p style="margin-bottom:0;">If you don’t use the Manufacturing template, you can add a menu item for the Rebate
                Program Member, Received Document, and Rebate Program Member Payout objects. You can also
                add menu items for the Rebate Program, Rebate Partner Special Pricing Term, Rebate Partner
                Special Pricing Term Benefit, Rebate Claim, Rebate Claim Adjustment, Rebate Program Member
                Payout, Received Document, and Transaction Journal objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Show partners and customers information about the assets they own</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>To show asset information on the site, add a menu item for the Asset object. Partner
                users can view related lists for asset warranties, cases, work orders, claim items, asset
                account participants, and asset contact participants on the Related tab on an Asset record
                page.</p>
              <p>Add the Timeline component to the Asset record page to show a chronological, interactive
                list of work orders, claim items, or other records related to an asset.</p>
              <p style="margin-bottom:0;">Add the ARC Graph component to the Asset record page to show a visual representation of
                the relationships between the asset warranties, cases, claim items, and other records
                related to an asset.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Show distributors and partners warranty terms and service standards</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>To show warranty term, warranty term coverage, code set, and code set relationship
                information on the site, add menu items for the Warranty Term, Warranty Term Coverage, Code
                Set, and Codeset Relationship objects.</p>
              <p>Partner users can view related lists for product warranty terms, asset warranties, and
                warranty term coverages on the Related tab on a Warranty Term page. They can also view
                related lists for claim coverage payment details on the Related tab on a Claim Coverage
                page.</p>
              <p style="margin-bottom:0;">You can also add Record Information tabs or Record Related List components to the record
                page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Capture warranty claims from distributors and partners</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>To capture claim and claim coverage information on the site, add menu items for the Claim
                and Claim Coverage objects.</p>
              <p>Partner users can view related lists for claim items, claim coverages, and claim
                participants on the Related tab on a Claim record page. They can also view related lists
                for claim coverage payment details on the Related tab of a Claim Coverage page.</p>
              <p style="margin-bottom:0;">You can also add Record Information tabs or Record Related List components to the record
                page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Help suppliers review and adjudicate supplier recovery claims to reimburse
              manufacturers for defective parts</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>To capture supplier recovery claim and claim coverage information on the site, add menu
                items for the Claim and Claim Coverage objects.</p>
              <p>Partner users can view related lists for claim items, claim coverages, and claim
                participants on the Related tab on a Claim record page. They can also view related lists
                for claim coverage payment details on the Related tab of a Claim Coverage page.</p>
              <p style="margin-bottom:0;">You can also add Record Information tabs or Record Related List components to the record
                page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Help partners search for products and parts across inventory locations</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p style="margin-bottom:0;">Add the Criteria-Based Search and Filter component to a site page. In the component
                properties, select an inventory search configuration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Show partners and customers information about work orders for service operations and
              maintenance tasks</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>To show work order information on the site, add menu items for the Work Order object.</p>
              <p style="margin-bottom:0;">You can also add Record Information tabs or Record Related List components to the record
                page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e76 ">Show partners and customers information about the fleets of assets owned by
              partners</td>

            <td data-label="Recommended Customizations" class="slds-cell-wrap" style="vertical-align:top;" headers="d47739e79 ">
              <p>To show fleet, fleet asset, and fleet participant information on the site, add menu items
                for the Fleet object.</p>
              <p>Partner and customer users can view the fleet asset and fleet participant information on
                the Related tab on a Fleet record page.</p>
              <p style="margin-bottom:0;">You can also add Record Information tabs or Record Related List components to the record
                page.</p>
            </td>

          </tr>
        </tbody>
      </table>