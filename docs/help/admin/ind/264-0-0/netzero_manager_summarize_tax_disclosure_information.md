---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc038be306d67374583525ce1a757a0f9da4c95ab03b0bdc433cfe476ed1d43b
title: Summarize Tax Disclosure Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_summarize_tax_disclosure_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_summarize_tax_disclosure_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed4b86c809858b2226bdfb7745956252a50ca70da96c43015f3b150026cd904e
description: A summary of tax disclosures of your organization provides statistics about the disclosure of business entity information to all tax jurisdictions.
products:
  - Net Zero
release: "264"
---
# Summarize Tax Disclosure Information

A summary of tax disclosures of your organization provides statistics about the disclosure of business entity information to all tax jurisdictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46721e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46721e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46721e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p>Net Zero Cloud Admin</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero
                Cloud Light</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Tax Disclosure Summaries**.
2. Click **New**.
3. Enter the jurisdiction of the tax disclosure.
4. Enter the name of the business entity disclosing the tax details. A business entity can be an individual or an organization.
5. Enter the primary activity of the business entity.
6. Select a disclosure reporting period.
7. Enter the number of employees within the tax jurisdiction.
8. If this summary is for a subsidiary company, select the subsidiary account.
    
    If you selected the subsidiary account and the disclosure reporting period isn’t associated with an affiliate account, Net Zero Cloud considers this record as subsidiary company data.
9. Enter the financial details of the organization for third-party sales revenue, intra-group transaction revenue, profit loss before tax, tangible asset value, and intra-company debt.
10. Enter the tax details of the organization for income tax paid, income tax accrued, employee total income, employee tax withheld, industry tax due, uncertain tax position value, and customer tax collected.
11. Save your changes.