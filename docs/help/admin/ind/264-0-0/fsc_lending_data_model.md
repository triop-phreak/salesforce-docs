---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99e69f2bdf08a8befd7d417f0e734e57cab3ac2ff194f6a3e6484b7dd80578ff
title: Digital Origination Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f650fcf026c694fbf676e66e283c478c55ec0bbc20eb4c02d91711421732cf07
description: The Digital Origination data model defines the objects and relationships that support the loan origination lifecycle, from applicant intake through underwriting and contract generation.
products:
  - Financial Services
release: "264"
---
# Digital Origination Data Model

The Digital Origination data model defines the objects and relationships that support the loan origination lifecycle, from applicant intake through underwriting and contract generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

The Digital Origination data model builds on the Financial Services Cloud foundation and extends it with objects specific to loan origination. Use this data model reference to configure Digital Origination features correctly and troubleshoot issues during implementation.

![Digital Origination Data Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending/fsc_digital_lending_060826.png)

This diagram shows how the core objects in Digital Origination relate to each other.

Application Form

The central object that represents a loan application. Application Form connects applicant records, product selections, and stage tracking.

Application Form Product

Links an Application Form to the specific loan product that the applicant selected. This object carries pricing details, stage status, and underwriting decisions.

Party Profile

Stores applicant and co-applicant information, including addresses, employment history, income, and expenses.

Party Credit Profile

Holds credit history and scoring data retrieved through integrations such as Equifax.

Collateral

Represents assets pledged against secured loans, linked to Application Form Product records.

## Learn More

Digital Origination also depends on objects from Revenue Cloud and other clouds. Product Catalog Management objects store loan product definitions, categories, attributes, and classifications. Business Rules Engine objects, such as decision tables, decision matrices, and expression sets, drive qualification rules, pricing logic, and disclosure requirements. Salesforce Pricing objects define pricing procedures and price adjustment methods.

For the complete Financial Services Cloud object reference, including field-level detail, see [Financial Services Cloud Data Models](https://developer.salesforce.com/docs/platform/data-models/guide/financial-services-cloud-category.html).

To learn how these objects work together in a hands-on environment, complete the [Financial Services Cloud Data Models](https://trailhead.salesforce.com/content/learn/modules/fsc_data_model) Trailhead module.

To explore a working implementation with preconfigured sample data, see [Download and Implement Digital Origination for Lending Sample Data](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_github_repository_lending_resources.htm&release=264.0.0&type=5 "Implement the Digital Origination for Lending Sample Data stored in the GitHub repository. A GitHub repository (sometimes called a repo for short) stores project work files — code, text, images, and so on.").