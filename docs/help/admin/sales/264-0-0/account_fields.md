---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af6a6976004f10990cf7572fa6db744d51b7353522f548b90fe4da640a2cdf9a
title: Account Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44e57c1bbeb6ecd8936361f981b0cfb04d7f44099ecc1e431047a2f36bf749e3
description: Accounts have business account fields and person account fields.
products:
  - Sales Cloud
release: "264"
---
# Account Fields

Accounts have business account fields and person account fields.

### Required Editions

## Business Account Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Business accounts available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Person accounts available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

A business account has these fields. Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

 
| Field | Description |
| --- | --- |
| Account Currency | The default currency for all currency amount fields in the account. Amounts are shown in the account currency and are also converted to the user’s personal currency. Available only in orgs using multiple currencies. |
| Account Division | Division to which the account belongs. Records related to the account, such as contacts and opportunities, automatically inherit the account’s division. Available only in orgs using divisions to segment data. |
| Account Name | Name of company. Up to 255 characters are allowed in this field. |
| Account Name (Local) | The name of the account translated into the local language. |
| Account Number | Tracking or reference number for account. Up to 40 characters are allowed in this field. |
| Account Owner | Assigned owner of account. Not available in Personal Edition. |
| Account Record Type | The name of the field that determines what picklist values are available for the record. Available in Professional, Enterprise, Unlimited, Performance, and Developer Editions. |
| Account Site | Information about the account’s location, such as single location, Headquarters, or Branch. Up to 80 characters are allowed in this field. |
| Account Source | The source of the account record. For example, Advertisement or Trade Show. The source is selected from a picklist of available values, which a Salesforce admin sets. Each picklist value can have up to 40 characters. |
| Annual Revenue | Amount of annual reported revenue. |
| Billing City | City portion of billing address. Up to 40 characters are allowed. |
| Billing Country | Country portion of billing address. Entry is selected from a picklist of standard values or entered as text. If the field is a text field, up to 80 characters are allowed. |
| Billing State/Province | State or province portion of billing address. Entry is selected from a picklist of standard values or entered as text. If the field is a text field, up to 80 characters are allowed. |
| Billing Street | Street address used for billing. Up to 255 characters are allowed in this field. |
| Billing Zip/Postal Code | Zip or postal code portion of billing address. Up to 20 characters are allowed. |
| Created By | User who created the account, including creation date and time. (Read only) |
| Description | Description of account. Up to 32 KB of data is allowed in this field. Only the first 255 characters are shown in reports. |
| Employees | Number of people employed by the account. |
| Evaluate this account against territory rules on save | When checked, this field causes account assignment rules to run when the account is edited and saved. When customizing the page layout for accounts, a Salesforce admin can control whether this checkbox displays and whether it’s checked by default. |
| Exclude from territory assignment rules | When checked, this field shields the account from being evaluated when account assignment rules are run, preventing it from being automatically assigned to territories. Also, if the account is already assigned to territories as a result of assignment rules, checking this box removes the account from those territories. This checkbox only affects rule-based account assignments and has no effect on manual account assignments. |
| Fax | Fax number. Up to 40 characters are allowed in this field. |
| Industry | Primary business of account. Entry is selected from a picklist of available values, which a Salesforce admin sets. Each picklist value can have up to 40 characters. |
| Modified By | User who last changed the account fields, including modification date and time. This field doesn’t track changes made to any of the related list items on the account. (Read only) |
| Ownership | The ownership of the company, such as public or private. Entry is selected from a picklist of available values, which a Salesforce admin sets. Each picklist value can have up to 40 characters. |
| Parent Account | Parent company for companies that are subsidiaries of a larger company or organization. The parent account must be an existing account in Salesforce. You can enter the account name, or select (or optionally, create) the account using the lookup icon. |
| Partner Account | Read-only field that indicates whether an account is a partner account. |
| Phone | Primary phone number of account. Up to 40 characters are allowed in this field. |
| Rating | Categorization of how you rate this account, for example, Hot, Cold. Entry is selected from a picklist of available values, which a Salesforce admin sets. Each picklist value can have up to 40 characters. |
| Shipping City | City portion of primary mailing or shipping address. Up to 40 characters are allowed. |
| Shipping Country | Country portion of primary mailing or shipping address. Entry is selected from a picklist of standard values or entered as text. If the field is a text field, up to 80 characters are allowed. |
| Shipping State/Province | State or province portion of primary mailing or shipping address. Entry is selected from a picklist of standard values or entered as text. If the field is a text field, up to 80 characters are allowed. |
| Shipping Street | Primary mailing or shipping street address of account. Up to 255 characters are allowed. |
| Shipping Zip/Postal Code | Zip or postal code portion of primary mailing or shipping address. Up to 20 characters are allowed. |
| SIC Code | The standard Industrial Classification code of the account’s main business categorization. Up to 10 characters are allowed in this field. |
| SIC Description | A brief description of an organization’s line of business, based on its SIC code. |
| Ticker Symbol | The abbreviation used to identify publicly traded shares of a particular stock. Also known as the stock symbol. Up to 20 characters are allowed in this field. |
| Type | Type of account, for example, Customer, Competitor, or Partner. Entry is selected from a picklist of available values, which a Salesforce admin sets. Each picklist value can have up to 40 characters. |
| Custom Links | Listing of custom links for accounts that your Salesforce admin set up. |
| Website | URL of the account’s website. Up to 255 characters are allowed in this field, but only the first 50 characters are shown. |

## Person Account Fields

A person account has these fields. Depending on your page layout and field-level security settings, some fields aren’t visible or editable. Fields with a prefix Person or suffix \_pc are contact fields that are supported for person accounts but not business accounts.

This list doesn’t include custom fields that your Salesforce admin has created. Both account and contact custom fields are available for person accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note To set field-level security on a Person Account field, set security on the corresponding Contact field. The Person Account field inherits the same security setting from the Contact field. You can't specify a different security setting on a Person Account field compared to the corresponding Contact field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.003300330033%">
          <col style="width:33.66336633663366%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50389e718">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50389e721">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d50389e724">Is Contact Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Account Currency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The default currency for all currency amount fields in the account. Amounts are
              displayed in the account currency and are also converted to the user’s personal
              currency. Available only in orgs using multiple currencies.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Account Division</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Division to which the account belongs. Records related to the account, such as
              contacts and opportunities, automatically inherit the account’s division. Available
              only in orgs using divisions to segment data.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Account Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The name of the individual. For person accounts, the account name can’t be
              edited directly. Instead, Salesforce derives it by combining the First Name and Last
              Name fields in the appropriate order per the user's language setting. If Middle Name
              and Suffix fields have been enabled for the org, those fields are also included in
              the account name.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Account Name (Local)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The name of the account translated into the local language.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Account Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Tracking or reference number for account. Up to 40 characters are allowed in
              this field.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Account Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Assigned owner of account. Not available in Personal Edition.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Account Record Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The name of the field that determines what picklist values are available for
              the record. Available in Professional, Enterprise, Unlimited, Performance, and
              Developer Editions.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Account Site</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Information about the account’s location, such as <kbd>single
                location</kbd>, <kbd>Headquarters</kbd>, or
              <kbd>Branch</kbd>. Up to 80 characters are allowed in this field.
            </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Annual Revenue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Amount of annual reported revenue.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Assistant</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The contact’s assistant. Maximum 40 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Asst. Phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The assistant’s phone number. Maximum 40 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Billing City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">City portion of billing address. Up to 40 characters are allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Billing Country</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Country portion of billing address. Entry is selected from a picklist of
              standard values or entered as text. If the field is a text field, up to 80
              characters are allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Billing State/Province</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">State or province portion of billing address. Entry is selected from a picklist
              of standard values or entered as text. If the field is a text field, up to 80
              characters are allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Billing Street</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Street address used for billing. Up to 255 characters are allowed in this
              field. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Billing Zip/Postal Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Zip or postal code portion of billing address. Up to 20 characters are
              allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Birthdate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The contact’s birthday. Click the field, and then choose a date from the
              calendar. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Created By </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">User who created the account, including creation date and time. (Read
              only)</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Custom Links</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Listing of custom links for accounts that your Salesforce admin set up.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>



          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Department</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The associated business or organizational unit. Maximum 80 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Description of account. Up to 32 KB of data is allowed in this field. Only the
              first 255 characters are shown in reports.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Do Not Call</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Whether the contact allows phone calls.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The contact’s email address. A valid email address is required. Maximum 80
              characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Email Opt Out</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">
              <span id="account_fields__EmailOptOutFieldDef"><a name="account_fields__EmailOptOutFieldDef"><!-- --></a>Whether the contact (person account) wants to
                receive email (<code>false</code>) or not (<code>true</code>).</span>
            </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Employees</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Number of people employed by the account. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Engagement History</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">A chart showing the person account's inbound and outbound engagements for the
              last 30 days. Available with Sales Engagement.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Evaluate this account against territory rules on save</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">When checked, this field causes account assignment rules to run when the
              account is edited and saved. When customizing the page layout for accounts, an
              administrator can control whether this checkbox displays and whether it’s checked by
              default.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Exclude from territory assignment rules</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">When checked, this field shields the account from being evaluated when account
              assignment rules are run, preventing it from being automatically assigned to
              territories. Also, if the account is already assigned to territories as a result of
              assignment rules, checking this box removes the account from those territories. This
              checkbox only affects rule-based account assignments and has no effect on manual
              account assignments.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Fax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Fax number. Up to 40 characters are allowed in this field. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Fax Opt Out</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Whether the contact wants to be included in broadcast faxes. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">First Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The first or given name of the individual. Up to 40 characters are allowed in
              this field. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Gender Identity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The contact's personal and self-identified experience of their gender, which
              sometimes doesn’t correspond to the contact's designated sex at birth.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Home Phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The contact’s home phone number. Maximum 40 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Industry</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Primary business of account. Entry is selected from a picklist of available
              values, which a Salesforce admin sets. Each picklist value can have up to 40
              characters.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Last Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The surname or family name of the individual. Up to 80 characters are allowed
              in this field. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Lead Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The record source: for example, Advertisement, Partner, or Web. The entry is
              selected from a picklist of available values, which the administrator sets. Maximum
              40 characters for each picklist value. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Mailing City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The city in the mailing address. Maximum 40 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Mailing Country</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The mailing country for the address. Entry is selected from a picklist of
              standard values, or entered as text. Up to 80 characters are allowed if the field is
              a text field. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Mailing State/Province</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The mailing state or province for the address. Entry is selected from a
              picklist of standard values, or entered as text. Up to 80 characters are allowed if
              the field is a text field. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Mailing Street</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The street in the mailing address. Maximum 255 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Mailing Zip/Postal Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The zip or postal code in the mailing address. Maximum 20 characters.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Middle Name </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">
              <p>Middle name of the individual. Up to 40 characters are allowed for this
                field.</p>
              <p style="margin-bottom:0;">To enable this field, contact Salesforce Customer Support. Next, from
                Setup, enter <kbd>User Interface</kbd> in the Quick Find box, then
                select <strong class="uicontrol">User Interface</strong>. Then select <strong class="uicontrol">Enable Name
                  Suffixes for Person Names</strong>.</p>
            </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Mobile</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The contact’s mobile phone number. Maximum 40 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">User who last changed the account fields, including modification date and time.
              This field doesn’t track changes made to any of the related list items on the
              account. (Read only)</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Other City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The city in another address for the contact. Maximum 40 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Other Country</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Another country for the address. Entry is selected from a picklist of standard
              values, or entered as text. Up to 80 characters are allowed if the field is a text
              field.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Other Phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Another phone number for the contact. Maximum 40 characters.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Other State/Province</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Another state or province for the address. Entry is selected from a picklist of
              standard values, or entered as text. Up to 80 characters are allowed if the field is
              a text field.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Other Street</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The street address in another address for the contact. Maximum 255 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Other Zip/Postal Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The zip or postal code in another address for the contact. Maximum 20
              characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Ownership</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The ownership of the company, such as public or private. Entry is selected from
              a picklist of available values, which a Salesforce admin sets. Each picklist value
              can have up to 40 characters. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Primary phone number of account. Up to 40 characters are allowed in this
              field.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Pronouns</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The contact's personal pronouns, reflecting their gender identity. The entry is
              selected from a picklist of available values, which the administrator sets. Maximum
              40 characters.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Rating</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Categorization of how you rate this account, for example, Hot, Cold. Entry is
              selected from a picklist of available values, which a Salesforce admin sets. Each
              picklist value can have up to 40 characters.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Reports To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The name of the person account’s manager. Enter a person account or contact
              name, or select a person account or contact from the list.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Salutation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The title for addressing the contact, for example, Mr., Ms., or Dr. The entry
              is selected from a picklist of available values, which the administrator sets.
              Maximum 40 characters.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Shipping City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">City portion of primary mailing or shipping address. Up to 40 characters are
              allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Shipping Country</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Country portion of primary mailing or shipping address. Entry is selected from
              a picklist of standard values or entered as text. If the field is a text field, up
              to 80 characters are allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Shipping State/Province</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">State or province portion of primary mailing or shipping address. Entry is
              selected from a picklist of standard values or entered as text. If the field is a
              text field, up to 80 characters are allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Shipping Street</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Primary mailing or shipping street address of account. Up to 255 characters are
              allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Shipping Zip/Postal Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Zip or postal code portion of primary mailing or shipping address. Up to 20
              characters are allowed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">SIC Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The standard Industrial Classification code of the account’s main business
              categorization. Up to 10 characters are allowed in this field. </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Suffix </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">
              <p>Name suffix of the individual. Up to 40 characters are allowed for this
                field.</p>
              <p style="margin-bottom:0;">To enable this field, contact Salesforce Customer Support. Next, from
                Setup, enter <kbd>User Interface</kbd> in the Quick Find box, then
                select <strong class="uicontrol">User Interface</strong>. Then select <strong class="uicontrol">Enable Name
                  Suffixes for Person Names</strong>.</p>
            </td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Title</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The contact’s position within the organization. Maximum 80 characters. When
              converting a lead to a person account, the conversion fails if the lead Title field
              contains more than 80 characters.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Total Cadences</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">The number of Sales Engagement cadences the person account is assigned to. This
              field is only available in list views.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">Type of account, for example, Customer, Competitor, or Partner. Entry is
              selected from a picklist of available values, which a Salesforce admin sets. Each
              picklist value can have up to 40 characters.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e718 ">Website</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50389e721 ">URL of the account’s website. Up to 255 characters are allowed in this field;
              only the first 50 are displayed.</td>

            <td data-label="Is Contact Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50389e724 ">No</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Accounts](https://help.salesforce.com/s/articleView?id=sales.accounts.htm&release=264.0.0&type=5 "Use accounts to store information about customers or individuals you do business with. There are two types of accounts. Business accounts store information about companies. Person accounts store information about individual people.")