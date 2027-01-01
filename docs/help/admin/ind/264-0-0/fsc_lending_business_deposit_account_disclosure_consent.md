---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b81e62e191177bd7a7bbfbe43dfd80839f9010740ba12d97937f2d8be4d1c11
title: Set Up Disclosure and Consent for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_disclosure_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_disclosure_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e32014ce95e1b517fe9a125ab73b5628ba12959a48d4936323784a4b8ceee9d
description: Create the LendingDataUsePurposes decision matrix to automatically determine which disclosures and consents business applicants must review and accept based on the selected deposit account product. This matrix ensures consistent compliance and eliminates manual disclosure management across all business deposit account applications.
products:
  - Financial Services
release: "264"
---
# Set Up Disclosure and Consent for Business Deposit Account Intake

Create the LendingDataUsePurposes decision matrix to automatically determine which disclosures and consents business applicants must review and accept based on the selected deposit account product. This matrix ensures consistent compliance and eliminates manual disclosure management across all business deposit account applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Lightning Experience</strong></p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

Configure Data Use Purposes, Authorization Forms, and a Decision Matrix to manage applicant consent during the business deposit account opening process. This configuration makes sure that the intake Omniscript presents the correct disclosure text to each related-party type and accurately records their consent.

Create a Data Use Purpose

1. From the App Launcher, find and select **Data Use Purpose**.
2. Click **New** if you don't have data use purpose records. Don't set the Data Use Purpose to active yet.
3. Enter a name and description.
4. Deselect **Is Active**.
5. Save the data use purpose.
    
    The inactive data use purpose is now available to associate with an authorization form.

Create an Authorization Form

1. From the App Launcher, find and select **Authorization Form**.
2. Click **New** or select an existing one.
3. Enter a name.
4. Click the **Related** tab.
5. In the Authorization Form Text section, click **New**.
6. Enter a name.
7. Enter your text into the **Detail Authorization Form Text** field.
8. Select **English (United States)** Locale. When an applicant completes the application from an English locale, the English authorization form text appears
9. Select **Active**.
10. Save your changes.
    
    The active authorization form and its English authorization text are now available for consent configuration.

Link the Authorization Form to the Data Use Purpose.

1. From the App Launcher, find and select the data use purpose that you created.
2. Click the **Related** tab.
3. In the Authorization Form Data Use section, click **New**.
4. Enter a name.
5. Select the authorization form that you created.
6. Select the data use purpose you created.
7. Click **Save**.
8. On the data use purpose record, click the **Details** tab, and select **Is Active**.
9. Save your changes.
    
    The active data use purpose is now associated with the authorization form.

Create the Disclosure Decision Matrix.

1. Create a Decision Matrix named DepositDataUsePurposes to automatically determine the correct disclosure text for each related party. Define input columns for productId, applicantType, and level, and an output column for dataUsePurposeId.
    
    Example matrix rows:
    
       
    | productId | applicantType | level | dataUsePurposeId |
    | --- | --- | --- | --- |
    | 01tfiP000000ntZABQ | Beneficial Owner | ApplicationFormProduct | 0ZWfiP0000000G9GBI |
    | 01tfiP000000ntZABQ | Authorized Signer | ApplicationFormProduct | 0ZWfiP0000000G9GBI |
    | 01tfiP000000ntZABQ | Guarantor | ApplicationFormProduct | 0ZWfiP00000004rGBA |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The matrix is named DepositDataUsePurposes (the consumer flow uses `LendingDataUsePurposes`) and maps business related-party types, such as Beneficial Owner, Authorized Signer, and Guarantor.