---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45cb2e6e38b5d4f81d1d9985d35cde671fa37f20a5e6de58e3f9a22ae69403bf
title: Prepare Your Lending Teams for Digital Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_initial_setup_prepare_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_initial_setup_prepare_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21f70e6a8fb02cd0ac7365311ad751d4ba49b159df1239a8b1bb10464a4d9efe
description: To maximize your lending teams' productivity, set up essential features that support loan origination workflows. Configure product catalogs, pricing procedures, and qualification rules so loan officers can process applications and make lending decisions.
products:
  - Financial Services
release: "264"
---
# Prepare Your Lending Teams for Digital Origination

To maximize your lending teams' productivity, set up essential features that support loan origination workflows. Configure product catalogs, pricing procedures, and qualification rules so loan officers can process applications and make lending decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Set Up Product Catalogs and Loan Products

To help your lending teams offer the right loan products to applicants, configure product catalogs with attributes, categories, and classifications.

See [Create Catalogs and Products for Digital Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products.htm&release=264.0.0&type=5 "Create and customize loan products and catalogs for Digital Lending.").

## Configure Pricing Procedures

To calculate accurate loan pricing, configure pricing procedures that determine interest rates, fees, and adjustments based on applicant profiles and loan terms.

See [Pricing for Digital Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_for_lending.htm&release=264.0.0&type=5 "Generate a loan offer for your applicants with pricing for Digital Origination for Lending. Define how price discounts are applied to your lending products using Product Configurator or Salesforce Pricing.").

## Set Up Qualification Rules

Guide loan officers with automated qualification rules that evaluate applicant eligibility based on credit scores, income, and other criteria.

See [Qualification Rules for Digital Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules.htm&release=264.0.0&type=5 "Use qualification rules within Product Catalog Management to display only eligible loan products or product categories to users. These rules can qualify or disqualify loan products and categories based on criteria such as applicant location, income, or member SLA (Gold/Platinum/Silver) for specific products. Use validation rules to make sure that loan products have a valid configuration and are compatible with other offerings. These rules validate product attributes. Exclusion rules prevent users from selecting conflicting loan products, while requirement rules guarantee that interdependent products are always chosen together.").

## Configure Stage Management

To streamline the loan origination process, configure stage management to track applications through submission, underwriting, approval, and closing.

See [Stage Management for Digital Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_overview.htm&release=264.0.0&type=5 "Use Stage Management to automate and manage business process stages and gain control over the record stage progress. For Digital Origination for Lending, it restricts the Stage field values on an Application Form Product, allowing only defined transitions. You can offer applicants customizable actions after each transition. Define stage transition criteria on the Application Form Product object and create a transition plan for each process stage. Following each transition, Compliant Data Sharing participant records are created and updated to manage user visibility levels throughout the application process.").

## What's Next

After you set up your Salesforce org, configure Experience Cloud sites for self-service loan applications and partner portals. Then set up integrations, such as the prebuilt Equifax template, and train your lending teams on digital lending workflows.