---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8af06f7d955683b57a4e26cc756a14381750fac004f7e4a35c8bb1c8059662d8
title: Configure Dynamic Picklist Values for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_dynamic_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_dynamic_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daeace6d8bb99c361a3a47aed9910f94141826c65cfe08d9297de6244d7ca292
description: Configure dynamic picklist values for key entities to control the options that applicants see in dropdown fields. This configuration makes sure that the intake Omniscript displays accurate, localized, and product-appropriate choices at each step of the business deposit account opening process.
products:
  - Financial Services
release: "264"
---
# Configure Dynamic Picklist Values for Business Deposit Account Intake

Configure dynamic picklist values for key entities to control the options that applicants see in dropdown fields. This configuration makes sure that the intake Omniscript displays accurate, localized, and product-appropriate choices at each step of the business deposit account opening process.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31583e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31583e71 ">To activate the picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31583e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31583e71 ">To configure dynamic picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31583e71 ">Digital Lending permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, click **Object Manager**.
2. Select the object that you want to update. For example, select **Application Form**.
3. Click **Fields & Relationships**.
4. Click the name of the field that you want to modify, such as **Type**.
5. In the Values section, click **New**.
6. Enter the picklist values, with each value on its own line.
7. Save your changes.
8. Repeat these steps for each object and field in the mapping table.

The intake Omniscript now shows the configured picklist values for each mapped object and field.

Picklist Value Mapping

  
| Entity | Field | Example Values |
| --- | --- | --- |
| Application Form | Type | DepositOrigination |
| Applicant | Role | Primary Applicant, Representative, Authorized Signer, Beneficial Owner, Decision Maker |
| Party Profile | Country of Birth | USA, UK |
| Party Profile | Nationality | American, British |
| Party Profile | CountryOfDomicile | USA, UK |
| Party Profile | BusinessEntityType | Corporation, Limited Liability Company, Limited Liability Partnership, Sole Proprietorship, Nonprofit Organization |
| Party Profile | BusinessEntityCtryofInc | India, USA, UK |
| Applicant | Salutation | Mr., Mrs., Ms. |
| Party Profile | Taxpayer Identification Type | Taxpayer Identification Number, SSN |
| Applicant | Phone Type | Home, Mobile |
| Party Income | Income Frequency | One Time, Weekly, Monthly, Yearly |
| Party Income | Income Type | Sales Revenue, Capital Gains, Rent, Business Revenue, Interest Income, Dividend |
| Party Fund Source | Expected Transfer Frequency | Daily, Weekly, Monthly, Yearly |
| PartyBusinessRegion | BusinessRegionType | Headquarters, Manufacturing Location, Sales Region, Branch Office |
| PartyBusinessRegion | TradeType | Domestic Trade, International Trade, Service-Based Business |
| PartyFinancialAsset | Type | Accounts Receivable, Commercial Property, Digital Assets, Intellectual Property |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Compared with the consumer flow, the business flow:

- Expands Applicant Role to business roles (Representative, Authorized Signer, Beneficial Owner, Decision Maker) instead of Co-Applicant.
- Adds Party Profile fields CountryOfDomicile, BusinessEntityType, and BusinessEntityCtryofInc.
- Uses business-oriented Party Income types (Sales Revenue, Capital Gains, Business Revenue).
- Adds two new entities: PartyBusinessRegion and PartyFinancialAsset.
- Omits the consumer-only Person Employment and Party Expense picklists.