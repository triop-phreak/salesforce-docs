---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be6a469038bf569eb37b08b5a2c85e5251d5faf5422eb352d3a69677d4b46f65
title: Use Case Example Disclosure and Consent for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_disclosure_consent_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6844547ced0560e29a2724aa2bf8e8eb093a835d70dd1402f8f014d6fd82c736
description: To understand how disclosure and consent is set up and managed for Digital Lending, review the scenario of a customer applying for a personal loan, and then learn how to set it up.
products:
  - Financial Services
release: "264"
---
# Use Case Example Disclosure and Consent for Digital Origination for Lending

To understand how disclosure and consent is set up and managed for Digital Lending, review the scenario of a customer applying for a personal loan, and then learn how to set it up.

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

Before approving a personal loan, a lending institution must share required disclosures with the applicant and obtain their consent to perform actions on their behalf. The institution also needs to present this information in the applicant’s language. Without an automated process, loan officers must manually determine which disclosures apply to each product and locale, increasing the risk of compliance errors.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

The institution uses a decision matrix to automatically match the personal loan product and primary applicant type to the correct data use purpose record, which defines the reason for collecting customer consent and disclosure. An authorization form contains the disclosure and consent text that the applicant sees. Because the authorization form uses an English locale, the English disclosure and consent text appears when an applicant completes the personal loan application from an English locale.

## Next Steps

To build this example, complete the tasks under Disclosure and Consent for Digital Origination for Lending in the Table of Contents.