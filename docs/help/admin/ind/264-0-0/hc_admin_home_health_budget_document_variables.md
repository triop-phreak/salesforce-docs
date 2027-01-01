---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff73aaed13da582d1edf3e9e61dd7153b3ebe31fac79c79413108c92a45d5564
title: Variables for Home Health Budget Document Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_budget_document_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_document_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db38a0099c1d3736fb53a7be78e73c4f92710a4b50d7b71c5c7a57d6b7aa297
description: Create a sample document that you want to use as a template for budget documents and incorporate variables in your template, as necessary.
products:
  - Health
release: "264"
---
# Variables for Home Health Budget Document Template

Create a sample document that you want to use as a template for budget documents and incorporate variables in your template, as necessary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Use these variables when you [create the budget document template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_document_template.htm&type=5&language=en_US). During document generation, tokens are replaced with actual data in the generated document.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80361e67"> value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80361e70">variable</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Budget Start Date</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{startDate}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Budget End Date</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{endDate}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Product or Service</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{#benefitList}}{{serviceName}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Product or Service Category </p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{category}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Unit Count</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{unitCount}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Unit Price</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{currency}}{{unitAmount}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Total</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{currency}}{{benefitAmount}}{{/benefitList}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Total Benefits</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{currency}}{{benefitTotalAmount}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Quote Name</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{#quoteList}}{{quoteName}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{status}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Total</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{currency}}{{quoteAmount}}{{/quoteList}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Total Quotes</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;"> {{currency}}{{quoteTotalAmount}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e67 ">
              <p style="margin-bottom:0;">Net Balance</p>
            </td>

            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d80361e70 ">
              <p style="margin-bottom:0;">{{currency}}{{netBalance}}</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)
- [_Salesforce Help_: Variables or Tokens in Document Template](https://help.salesforce.com/s/articleView?id=ind.doc_gen_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_templates_in_design_document_template_with_microsoft_word_or_microsoft_powerpoint.htm&type=5&language=en_US)