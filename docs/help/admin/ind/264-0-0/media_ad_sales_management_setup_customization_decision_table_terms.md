---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3a5ff291862fb7f2473ab42418127d344d7a63c7573379d2f1f296834e942f3
title: Things to Know While Working with Reference Advertising Sales Management Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_decision_table_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e3edb0a0ac98da34b899012d3a357f0724f72ee80c031f6858033a0a7e1fff5
description: After admins have configured the reference decision tables, they must familiarize themselves with some of the key terms an concepts that they come across will working with decision tables.
products:
  - Media
release: "264"
---
# Things to Know While Working with Reference Advertising Sales Management Decision Tables

After admins have configured the reference decision tables, they must familiarize themselves with some of the key terms an concepts that they come across will working with decision tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

Before you start understanding the key terms you come across in the reference decision tables of Advertising Sales Management, ensure that you are familiar with how decision tables work. See [Decision Table Terms in Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.key_decision_table_terms_in_business_rules_engine.htm&language=en_US).

## Terms to Know While Working with Advertising Sales Management Decision Tables

The reference decision tables apart from the parent decision table consist of a set of rules that decide which quick actions, tabs in Line Item Configuration panel, and fields in the Line Item tab of the Line Item Configuration panel are available for ad placements of a decision table. The rules differ based on the configuration of the media plan that the ad placements belong to and the ad placements. There are few terms that are used in the rules of the child decision tables to help identify the configuration of the media plans and ad placements:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33881e83">Configuration-Level</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33881e86">Term</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33881e89">Meaning</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33881e92">Applicable Decision Tables</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Configuration-Level" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d33881e83 ">Media Plan</td>

            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">Digital and ALL in the ProductFamily input column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">Decides whether the rule is applicable for media plans where the product family
              is Digital or for media plans with any other product family other then
              Digital.</td>

            <td data-label="Applicable Decision Tables" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d33881e92 ">All child decision tables</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">Amend, No Change, and ALL in the QuoteLineItemActionType input column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">
              <p>Decides which type of media plan that rule is applicable for.</p>
              <ul>
                <li>Amend: Represents media plans that have been created for an amended
                  order.</li>

                <li>No Change: Represents media plans where no changes have been made to the media
                  plan after it was created.</li>

                <li>ALL: Represents media plans where the value of the Original Action Type in the
                  related quote is any value other than Amend and No Change.</li>

              </ul>
              <p style="margin-bottom:0;">Some of the rules don't contain a value for the column, in this case the
                rule is applicable when the media plan's related quote doesn't have a value for
                the Original Action type field. To learn about the default values of Quote Action,
                see <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_quoteaction.htm" target="_blank">QuoteAction in Revenue
                  Cloud Developer Guide</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration-Level" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d33881e83 ">Ad Placements in Media Plan</td>

            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">List of values in the DerivedLineItemTag input column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">
              <p>Decides which type of ad placement the rule is applicable for.</p>
              <ul>
                <li>Static Simple Product: Represents a product which isn't a bundle and where
                  Configure During Sale is set to Not Allowed.</li>

                <li>Static Bundled Product: Represents a product which is a bundle and where
                  Configure During Sale is set to Not Allowed.</li>

                <li>Static Child Simple Product: Represents a product which isn't a bundle but is
                  part of a bundle, and where Configure During Sale is set to Not Allowed.</li>

                <li>Static Child Bundled Product: Represents a product which is a bundle that's
                  part of another bundle, and where Configure During Sale is set to Not
                  Allowed.</li>

                <li>Static Grandchild Simple Product: Represents a product which is a bundle but
                  is part of a bundle, and where Configure During Sale is set to Not Allowed. This
                  product is part of a bundle that's in turn part of another bundle.</li>

                <li>Configurable Simple Product: Represents a product which isn't a bundle and
                  where Configure During Sale is set to Allowed.</li>

                <li>Configurable Bundled Product: Represents a product which is a bundle and where
                  Configure During Sale is set to Allowed.</li>

                <li>Configurable Child Simple Product: Represents a product which isn't a bundle
                  but is part of a bundle, and where Configure During Sale is set to Allowed.</li>

                <li>Configurable Child Bundled Product: Represents a product which is a bundle
                  that's part of another bundle, and where Configure During Sale is set to
                  Allowed.</li>

                <li>Configurable Grandchild Simple Product: Represents a product which is a bundle
                  but is part of a bundle, and where Configure During Sale is set to Allowed. This
                  product is part of a bundle that's in turn part of another bundle.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">Digital Non Media and ALL in the ProductClassification input column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">
              <p>Decides which type of ad placement's related product classification the rule is
                applicable for.</p>
              <ul>
                <li>Digital Non Media: Represents ad placements that are created from a product
                  classification that's used to create service products such as Production Changes
                  or Creative Design Changes.</li>

                <li>ALL: Represents ad placements that are created for a product classification
                  other than Digital Non Media.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">ConfigurationKey input column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">
              <p>Decides which tab of the Line Item Configuration panel a rule is applicable
                for. The reference decision tables only contain rules for the Line Item tab of the
                Line Item Configuration panel, which is represent by this key:
                sidepanel-lineitemdetails.</p>
              <p style="margin-bottom:0;">This input column is only available in decision
                tables that control the configuration of the Line Item Configuration tab for ad
                placements.</p>
            </td>

            <td data-label="Applicable Decision Tables" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e92 ">Child decision tables that decide the configuration of the Line Item tab of the
              Line Item Configuration panel.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">ApplicableActions output column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">Decides which quick actions are available for ad placements based on the inputs
              of the rule. The values available in the column represent the keys that uniquely
              identify the available quick actions: edit, clone, and delete.</td>

            <td data-label="Applicable Decision Tables" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d33881e92 ">Child decision table that decide the quick actions and tabs of the
              Line Item Configuration panel available for ad placements.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">ApplicableTabs output column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">Decides which tabs are available on the Line Item Configuration panel for ad
              placements based on the inputs of the rule. The values available in the column
              represent the keys that uniquely identify the available tabs: lineitemdetails,
              attributes, delivery, creatives, and targeting.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">ReadOnlyFields output column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">Decides the list of fields that are available for media planners, sales reps,
              and ad operations specialists to view but not edit in the Line Item tab of the Line
              Item Configuration panel for ad placements based on the inputs of the rule. The
              values are constructed with the developer names of the object that the hidden field
              belongs to and the developer name of the hidden field separated by a period.</td>

            <td data-label="Applicable Decision Tables" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d33881e92 ">Child decision tables that decide the configuration of the Line
              Item tab of the Line Item Configuration panel.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">RequiredFields input column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">Decides the list of fields that media planners, sales reps, and ad operations
              specialists must specify a value for on the Line Item tab of the Line Item
              Configuration panel for ad placements based on the inputs of the rule. This output
              column doesn't contain any values in the reference decision tables but you can
              customize the column based on your business requirements.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e86 ">HiddenFields input column</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d33881e89 ">Decides the list of fields media planners, sales reps, and ad operations
              specialists aren't able to view on the Line Item tab of the Line Item Configuration
              panel for ad placements based on the inputs of the rule. The values are constructed
              with the developer names of the object that the hidden field belongs to and the
              developer name of the hidden field separated by a period.</td>

          </tr>
        </tbody>
      </table>

Here's how the products of a bundled product are represented on the in the DerivedLineItemTag input column of the reference decision tables:

![Sample product structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_product_structure.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip To learn about all the media plan configurations and ad placement configurations that the decision tables support by default, review the Table tab of the decision tables.