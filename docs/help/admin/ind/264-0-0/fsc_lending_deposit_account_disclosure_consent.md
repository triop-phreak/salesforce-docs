---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67e4f8e9bb73db8b4240580facd521a9403391e4b1647533f3ba76efcf12fe6f
title: Set Up Disclosure and Consent for Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_disclosure_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_disclosure_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d0258f9bd47ebd899e05f5420c2d997c9c77bd3b11feda2f4fbeb94f415d80
description: Configure Data Use Purposes, Authorization Forms, and a Decision Matrix to manage applicant consent during the deposit account opening process. This configuration makes sure that the intake Omniscript presents the correct disclosure text to each applicant type and accurately records their consent.
products:
  - Financial Services
release: "264"
---
# Set Up Disclosure and Consent for Retail Deposit Account Origination

Configure Data Use Purposes, Authorization Forms, and a Decision Matrix to manage applicant consent during the deposit account opening process. This configuration makes sure that the intake Omniscript presents the correct disclosure text to each applicant type and accurately records their consent.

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

1. [Create a Data Use Purpose](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_data_use.htm&language=en_US).
    
    Data Use Purpose records define the legal basis for your financial institution to collect and process applicant information during the deposit account opening process. These records accurately log consent from the intake Omniscript for each application to comply with data privacy regulations.
2. Create an Authorization Form.
    
    An Authorization Form contains the legal disclosure text that applicants must review and agree to before submitting their deposit account application. Linking the Authorization Form to a Data Use Purpose ensures that the intake Omniscript presents the correct consent language to each applicant at the Disclosure Consent step. This association also accurately records their acknowledgment on the application form.
3. [Create a Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&language=en_US) named LendingDataUsePurposes to automatically determine the correct disclosure text for each applicant.
    
    The matrix maps product, applicant type, and level combinations to the right Data Use Purpose record so the Disclosure Consent step always surfaces the accurate authorization form text. Create a decision matrix with input columns for productId, applicantType, and level, and an output column for dataUsePurposeId.