---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e24909710656fd5fcacd3d5d1c7417d3c05834e0ab4e36a5d28f9cb6d7ae4b1
title: Collateral Management Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_collateral_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_collateral_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1dab02b8ce4dca1784a909b8defb95e897c6deaaf9fcd8d68a618e1cab0c4ee
description: Collateral management secures loans through proper appraisal, tracking, and ongoing management of financial assets. Lenders designate assets as collateral to calculate the Loan-to-Value (LTV) ratio and assess loan sufficiency, involving steps like establishing liens and conducting re-appraisals as needed. This process protects lender interests and facilitates the necessary funding for borrowers.
products:
  - Financial Services
release: "264"
---
# Collateral Management Lifecycle

Collateral management secures loans through proper appraisal, tracking, and ongoing management of financial assets. Lenders designate assets as collateral to calculate the Loan-to-Value (LTV) ratio and assess loan sufficiency, involving steps like establishing liens and conducting re-appraisals as needed. This process protects lender interests and facilitates the necessary funding for borrowers.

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

Collateral management begins when a party financial asset is designated as collateral during the loan application stage. The process involves tracking the asset's details, including its valuation and associated due diligence, such as lien searches and ownership checks. Loan officers then calculate the Loan-to-Value (LTV) ratio to determine whether the collateral is sufficient for the loan amount.

A party financial asset can serve as collateral for a loan in two main ways. First, the asset being purchased with the loan, such as property in a mortgage, can act as collateral. Alternatively, a borrower can use existing assets, such as property, vehicles, or other material possessions, as collateral for a new loan.

After a loan is approved, a lien is established on the collateral for the lender and is eventually perfected. Throughout the loan term, the collateral is continuously tracked, and processes such as re-appraisal can be conducted as needed. If the borrower is unable to repay the loan, loan officers can foreclose and liquidate the collateral. After the loan is fully repaid, the lien status can be updated to denote the release of the lien.

An asset is pledged as collateral, continues through ongoing monitoring and valuation, and concludes when the lien is released after the loan is repaid. This process guarantees the lender a legal claim to the asset in case of default. For borrowers, effective collateral management helps them use their assets to obtain the necessary financing.

## Essential Terms in Collateral Management

- Appraisal: The process of determining the value of a financial asset. An appraisal can involve third-party providers or physical verification. Adjustments to the appraised value can be made based on field verifications.
- Lien: A lender's legal claim against a financial asset, which serves as security for a loan. Liens can be categorized by priority, such as 'First Lien' or 'Second Lien'. Liens, Charges, and Security Interests are broadly related and may be used interchangeably.
- Cross-Collateralization: The practice of using one or more assets as collateral for multiple loans. This is common for business loans or lines of credit.
- Lien Subordination: Designating a new lien on an asset with existing liens as a lower priority. For example, when there are two liens on the same collateral, the second lien can be assigned a lower priority. This second lien is called a Subordinate Lien.
- Grouping of Assets: Multiple assets combined to create a single group asset that serves as collateral, particularly for high-value loans in B2B financing. Appraisal and lien creation are conducted at the group level.
- Appraisal Adjustment: Track changes to a valuation based on ‌field verification or other review.
- Covenant: A term or condition linked to an asset that is pledged as collateral for one or more loans or lines of credit. For example, a covenant ‌states that the asset can't be sold until all its liens are released.