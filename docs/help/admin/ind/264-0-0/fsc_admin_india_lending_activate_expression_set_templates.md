---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dbda90a9ca66e6c275a1b09259846bf5e83bf6c1edcdcf4daecb5ac31b4861f
title: Expression Set Templates for Digital lending—India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_activate_expression_set_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 597bf19bc2a851e88b58a141a4e48687f90a7e4e9324e36bfc88c5a23da76072
description: To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.
products:
  - Financial Services
release: "264"
---
# Expression Set Templates for Digital lending—India

To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195574e73">Expression Set Template Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195574e76">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195574e79">Decision Matrices It Calls</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195574e82">Sample Decision Matrices</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Expression Set Template Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e73 ">Risk Category Assessment</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e76 ">Determines the risk category of a party profile</td>

            <td data-label="Decision Matrices It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e79 ">
              <p>Credit Score Category</p>
              <p style="margin-bottom:0;">Risk Category</p>
            </td>

            <td data-label="Sample Decision Matrices" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_risk_category_party_profile.htm&amp;release=264.0.0&amp;type=5" title="Set up decision matrices and then build an expression set to automate the calculation of a risk category of a party profile associated with a loan applicant.">Set Up Decision Matrices to Determine the Risk Category for a Party Profile</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Expression Set Template Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e73 ">Determine
              Secured Loan Maximum Eligible Amount</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e76 ">Determines the maximum eligible amount for a secured loan</td>

            <td data-label="Decision Matrices It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e79 ">
              <p>Credit Score Category</p>
              <p>Requested Term Category</p>
              <p>Annual Income Category</p>
              <p>Age Category</p>
              <p style="margin-bottom:0;">Secured Loan Eligibility Amount</p>
            </td>

            <td data-label="Sample Decision Matrices" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_secured_loan.htm&amp;release=264.0.0&amp;type=5" title="Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.">Set Up Decision Matrices to Determine the Maximum Eligible Amount for a Secured
                Loan</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Expression Set Template Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e73 ">Determine
              Unsecured Loan Maximum Eligible Amount</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e76 ">Determines the maximum eligible amount for an unsecured loan</td>

            <td data-label="Decision Matrices It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e79 ">
              <p>Credit Score Category</p>
              <p>Requested Term Category</p>
              <p>Annual Income Category</p>
              <p>Age Category</p>
              <p style="margin-bottom:0;">Unsecured Loan Eligibility Amount</p>
            </td>

            <td data-label="Sample Decision Matrices" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_unsecured_loan.htm&amp;release=264.0.0&amp;type=5" title="Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.">Set Up Decision Matrices to Determine the Maximum Eligible Amount for an Unsecured
                Loan</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Expression Set Template Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e73 ">Loan Offer Rate</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e76 ">Determines the offer rates for a loan</td>

            <td data-label="Decision Matrices It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e79 ">
              <p>Credit Score Category</p>
              <p>Requested Term Category</p>
              <p>Annual Income Category</p>
              <p>Age Category</p>
              <p style="margin-bottom:0;">Loan Offer Rate</p>
            </td>

            <td data-label="Sample Decision Matrices" class="slds-cell-wrap" style="vertical-align:top;" headers="d195574e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_offer_rates_loan.htm&amp;release=264.0.0&amp;type=5" title="Set up decision matrices and then build an expression set to automate the process of identifying and presenting loan offers that are best suited for a loan applicant.">Set Up Decision Matrices to Determine Offer Rates for a Loan</a>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Build Your Expression Set From a Template](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set_using_templates.htm&type=5&language=en_US)