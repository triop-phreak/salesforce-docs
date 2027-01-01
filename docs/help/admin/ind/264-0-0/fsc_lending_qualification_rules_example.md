---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 165164b771cad522975325d5f03ecdca189a17ad400a6f9242a559b61155f0b0
title: Use Case Example Qualification Rules in Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_qualification_rules_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dda6dc3d1da26fb6d271e1ed3c305103df77430670ff9c6f59c6bffefa6da2d5
description: To learn about creating and managing qualification rules for Digital Origination, consider the scenario of a customer applying for a personal loan, and then follow the steps to set it up.
products:
  - Financial Services
release: "264"
---
# Use Case Example Qualification Rules in Digital Origination for Lending

To learn about creating and managing qualification rules for Digital Origination, consider the scenario of a customer applying for a personal loan, and then follow the steps to set it up.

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

A lending institution offers multiple loan products, but not every applicant qualifies for every product. The institution needs to automatically filter its catalog so that borrowers see only the personal loan products for which they meet the minimum annual income requirement. Without this filtering, applicants waste time exploring products they can't obtain, and loan officers spend time on ineligible applications.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

The institution uses qualification rules to evaluate a borrower's eligibility for the personal loan product based on annual income. A context definition passes the personal loan product into the qualification procedure, which evaluates the borrower's information and returns the result. A decision table contains the criteria used for qualification of the personal loan product, including the borrower's minimum income. Qualification procedure expression sets execute the qualification rules on the personal loan product through the context definition — one for agent-based qualification and another for customer community user-based qualification.

## Next Steps

To build this example, complete the tasks under Qualification Rules for Digital Lending in the Table of Contents.