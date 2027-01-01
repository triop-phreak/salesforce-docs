---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56bfd1adc6ea1376b404dd84b8170b95ea8d100bce94b9bfa2cf93ee01f6aecb
title: Example Consent Configuration for Intermediary Firm Onboarding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_example_consent_configuration_for_intermediary_firm_onboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_example_consent_configuration_for_intermediary_firm_onboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8a3b8292dbb6a720de74bc60e93bdeb4149c7f781ecba76981b6b3062bf9dcb
description: Require intermediary firms to acknowledge data protection agreements and credit search disclosures before they submit applications.
products:
  - Financial Services
release: "264"
---
# Example Consent Configuration for Intermediary Firm Onboarding

Require intermediary firms to acknowledge data protection agreements and credit search disclosures before they submit applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

Use the reference to configure consent for intermediary firm onboarding.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138660e66">Step</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138660e69">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d138660e66 ">Create Authorization Form</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d138660e69 ">Name: Intermediary Firm Onboarding</td>

          </tr>
          <tr class="">
            <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d138660e66 ">Authorization Form Text</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d138660e69 ">
              <p>Name: Intermediary Firm Onboarding</p>
              <p>Locale: English (United States)</p>
              <p>Is Active:
                True</p>
              <p style="margin-bottom:0;">Detailed Text: I/We have read and agreed to the Mortgage Terms of Business and
                Data Protection Agreement with Cumulus Bank plc. You search at credit reference and fraud
                prevention agencies who provide them with publicly held data, including the electoral roll.
                If I/we give you false or inaccurate information, details are passed to the credit
                reference and fraud prevention agencies. You’ll use the information provided to you by
                credit reference and fraud prevention agencies to help decide my/our identity and for the
                prevention and detection of fraud and/or money laundering. When credit reference agencies
                receive a search from you, they’ll place a search footprint on my/our credit report. This
                search won’t affect my/our ability to gain credit. The information that you provide to the
                credit reference and fraud prevention agencies is supplied by the credit reference agencies
                to other organizations and used by them to do similar checks, debtor tracing, and debt
                collection and account management.</p>
            </td>

          </tr>
        </tbody>
      </table>