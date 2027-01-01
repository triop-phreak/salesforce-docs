---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 034f8414ee0db56687023b87c71d60e1b64b0e2d34e6cc927f23a1de134c3768
title: Configure Dynamic Picklist Values for Financial Intermediaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_configure_dynamic_picklist_values_for_financial_intermediaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_configure_dynamic_picklist_values_for_financial_intermediaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fde79796c9391e6b7da79f319424b86b5b2a16fefb6bb6d5f6379d59351ca173
description: Customize data collection by mapping roles and attributes to intermediary onboarding forms. Configure picklist values on application form and party profile objects to categorize intermediary firms, identify personnel, such as Salesforce admins and loan processors, and capture geographic data.
products:
  - Financial Services
release: "264"
---
# Configure Dynamic Picklist Values for Financial Intermediaries

Customize data collection by mapping roles and attributes to intermediary onboarding forms. Configure picklist values on application form and party profile objects to categorize intermediary firms, identify personnel, such as Salesforce admins and loan processors, and capture geographic data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144861e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144861e65 ">To activate the picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144861e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Provide specific options for intermediary firms during onboarding by configuring picklist values for the application form, applicant, and party profile objects. Add values to fields such as Type, Role, and Nationality to capture intermediary firm and employee details.

1. From Setup, click **Object Manager**.
2. Select the object for the object you want to update.
    
    For example, select Application Form.
3. Click **Fields & Relationships**.
4. Click the name of the field that you want to modify, such as Type.
5. In the Values section, click **New**.
6. Enter the picklist values, with each value on its own line.
    1. For the Application Form Type field, enter BrokerFirmOnboarding and BrokerEmployeeOnboarding.
    2. For the Applicant Role field, enter BrokerFirm, BrokerRM, BrokerAdmin, and ShareHolder.
    3. For the Applicant Salutation field, enter Mr.and Mrs..
    4. For Party Profile fields (Country of Birth, BusinessEntityCtryofInc, BusinessEntityCtryofRgstr, and CountryOfDomicile), enter a value, such as India, USA, or UK.
    5. For the Party Profile Nationality field, enter a value, such as Indian, American, British, India, USA, or UK.
7. Save your changes.
8. Repeat these steps for each object and field in the mapping table.
    
      
    | Object | Field | Picklist Values |
    | --- | --- | --- |
    | Application Form | Type | BrokerFirmOnboarding, BrokerEmployeeOnboarding |
    | Applicant | Role | BrokerFirm, BrokerRM, BrokerAdmin, ShareHolder |
    | Party Profile | Country of Birth | India, USA, UK |
    | Party Profile | Nationality | Indian, American, British, India, USA, UK |
    | Applicant | Salutation | Mr., Mrs. |
    | Party Profile | BusinessEntityCtryofInc | India, USA, UK, and so on. |
    | Party Profile | BusinessEntityCtryofRgstr | India, USA, UK, and so on. |
    | Party Profile | CountryOfDomicile | India, USA, UK |