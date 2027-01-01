---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b98d2d14489760360d6f40c5f81b0ed0a24636677f50242ab80eb4bb9567a1a
title: Decision Matrices for Digital Lending—India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_create_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1469bd42fc8c3b57308d1227b69154d9ee46de5b83fd65604ff44f41d42966c5
description: To automate certain decision-making processes in the loan origination lifecycle, set up decision matrices and reference them from an expression set.
products:
  - Financial Services
release: "264"
---
# Decision Matrices for Digital Lending—India

To automate certain decision-making processes in the loan origination lifecycle, set up decision matrices and reference them from an expression set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You must set up these decision matrices for Digital Lending—India.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30268e76">Decision Matrix Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30268e79">Purpose of Decision Matrix</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30268e82">Called By Expression Sets</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30268e85">Purposeof Expression Sets </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Credit Score Category</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix is used to categorise the credit score. It takes the input
              as CreditScore (number) and gives the output CreditScoreCategory (text).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Risk
                  Category Assessment</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_secured_loan.htm&amp;release=264.0.0&amp;type=5" title="Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.">Determine Secured Loan Maximum Eligible Amount</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_unsecured_loan.htm&amp;release=264.0.0&amp;type=5" title="Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.">Determine Unsecured Loan Maximum Eligible Amount</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_offer_rates_loan.htm&amp;release=264.0.0&amp;type=5" title="Set up decision matrices and then build an expression set to automate the process of identifying and presenting loan offers that are best suited for a loan applicant.">Loan Offer Rate</a>
              </p>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p> • The risk category of a party profile</p>
              <p> • The maximum eligible amount for a secured loan</p>
              <p> • The maximum eligible amount for an unsecured loan</p>
              <p style="margin-bottom:0;"> • The offer rates and offer validity dates for a loan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Risk Category</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix categorises the risk of an applicant and it’s related
              party profile. It takes the inputs as EmploymentIndustry (text),
              EmploymentType(text), CreditScoreCategoryResult (text) and
              AnnualIncomeCategoryResult (text) and gives output as RiskCategory (text).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Risk
                Category Assessment</a>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p style="margin-bottom:0;"> • The risk category of a party profile</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Requested Term Category</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix categorises the requested term. It takes the input as
              RequestedTerm (number) and gives the output RequestedTermCategory (text).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Determine Secured Loan Maximum Eligible Amount</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Determine Unsecured Loan Maximum Eligible Amount</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Loan
                  Offer Rate</a>
              </p>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p> • The maximum eligible amount for a secured loan</p>
              <p> • The maximum eligible amount for an unsecured loan</p>
              <p style="margin-bottom:0;"> • The offer rates and offer validity dates for a loan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Requested Amount Category</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix categorises the requested amount. It takes the input as
              RequestedAmount (number) and gives the output RequestedAmountCategory
              (text).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Loan
                Offer Rate</a>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p style="margin-bottom:0;"> • The offer rates and offer validity dates for a loan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Annual Income Category</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix categorises annual income. It takes input as AnnualIncome
              (number) and gives the output AnnualIncomeCategory (text).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Determine Secured Loan Maximum Eligible Amount</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Determine Unsecured Loan Maximum Eligible Amount</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Loan
                  Offer Rate</a>
              </p>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p> • The maximum eligible amount for a secured loan</p>
              <p> • The maximum eligible amount for an unsecured loan</p>
              <p style="margin-bottom:0;"> • The offer rates and offer validity dates for a loan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Age Category</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix is used to categorise the age. It takes the input as Age
              (number) and gives the output AgeGroup (text).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Determine Secured Loan Maximum Eligible Amount</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Determine Unsecured Loan Maximum Eligible Amount</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Loan
                  Offer Rate</a>
              </p>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p> • The maximum eligible amount for a secured loan</p>
              <p> • The maximum eligible amount for an unsecured loan</p>
              <p style="margin-bottom:0;"> • The offer rates and offer validity dates for a loan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Secured Loan Eligibility Amount</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix determines the maximum eligible amount for a secured loan.
              It takes the inputs as CreditScoreCategory (text), RequestedTermCategory (text),
              AnnualIncomeType (text), RiskCategory (text), AgeCategory (text), EmploymentType
              (text), LoanType (text), PinCode (number), ProductName (text),
              TotalDebtToIncomePercentageCategory (text), TotalIncomeToExpenseRatioCategory
              (text), TotalLoanToValuePercentageCategory (text), TotalCollateralValueCategory
              (text), and DisposableIncomeCategory (text) and gives the output
              MaximumEligibleAmount (currency).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Determine
                Secured Loan Maximum Eligible Amount</a>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p style="margin-bottom:0;"> • The maximum eligible amount for a secured loan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Unsecured Loan Eligibility Amount</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix determines the maximum eligible amount for an unsecured
              loan. It takes the inputs CreditScoreCategory (text), RequestedTermCategory (text),
              AnnualIncomeCategory (text), RiskCategory (text), AgeCategory (text), EmploymentType
              (text), LoanType (text), PinCode (number), ProductName
              (text),DisposableIncomeCategory (text), TotalIncomeToExpenseRatioCategory (text),
              and TotaldebtToIncomePercentageCategory (text) and gives the output
              MaximumEligibleAmount (currency).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Determine
                Unsecured Loan Maximum Eligible Amount</a>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p style="margin-bottom:0;"> • The maximum eligible amount for an unsecured loan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e76 ">Loan Offer Rate</td>

            <td data-label="Purpose of Decision Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e79 ">This decision matrix determines the offer rates for a loan. It takes the inputs
              AnnualIncomeCategory (text), RiskCategory (text), LoanType (text),
              RequestedTermCategory (text), PinCode (number), PartyScreeningSummaryResult (text),
              AgeGroup (text), and RequestedAmountCategory (text) and gives the outputs Rate
              (percent), RateType (text), ValidStartDate (text), and ValidEndDate (text).</td>

            <td data-label="Called By Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e82 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&amp;release=264.0.0&amp;type=5" title="To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.">Loan
                Offer Rate</a>
            </td>

            <td data-label="Purposeof Expression Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d30268e85 ">
              <p>To determine:</p>
              <p style="margin-bottom:0;"> • The offer rates for a loan</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [Create Standard Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&type=5&language=en_US)