---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96566479126d37273b43d0cb4f7c2172ba020840662a12dafba807a3d4df5a59
title: Contact Field Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_sync_contact_field_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_field_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dd9b37f5857667c50cf16eb1d52371030427bae42a7938515191544c20881ac
description: When you use Lightning Sync to sync contacts, fields from your Salesforce contacts are mapped to the same or similar fields in your external contacts list. Learn which fields sync and how fields are mapped between applications by default. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Contact Field Sync

When you use Lightning Sync to sync contacts, fields from your Salesforce contacts are mapped to the same or similar fields in your external contacts list. Learn which fields sync and how fields are mapped between applications by default. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

By default, Lightning Sync maps contact fields between Salesforce and your Microsoft Exchange or Google contacts list as indicated in the tables.

For customers who sync Salesforce with Exchange, admins can customize how some standard Salesforce fields map to some standard Exchange fields. Admins customize field mappings from sync configurations in Setup. Sometimes admins can’t customize field mappings.

- Admins can’t map custom Salesforce fields.
- Admins can’t customize mappings for all standard Salesforce fields. For example, admins can’t customize mappings for fields that Lightning Sync relies on for matching during the sync process. The table indicates which standard mappings can’t be customized.

## Default Contact Field Mappings for Microsoft Exchange

   
| Salesforce Field | Exchange Field | Customizable Mapping? | Details |
| --- | --- | --- | --- |
| Account Name | Company (CompanyName) | No |   |
| Assistant | Assistant name (AssistantName) | Yes |   |
| Assist. Phone | Assistant phone (AssistantPhone) | Yes |   |
| Birthdate | Birthday | Yes |   |
| Department | Department | Yes |   |
| Description | Notes (Body) | Yes |   |
| Email | Email address (EmailAddress1) | No |   |
| Fax | Business fax (BusinessFax) | Yes |   |
| First Name | First name (FirstName) | No |   |
| Home Phone | Home phone (HomePhone) | Yes |   |
| Last Name | Last name (Surname) | No |   |
| Mailing City | Business address City (BusinessAddressCity) | Yes |   |
| Mailing Country | Business address Country/Region (BusinessAddressCountryOrRegion) | Yes |   |
| Mailing State/Province | Business address State/Province (BusinessAddressState) | Yes |   |
| Mailing Street | Business address Street (BusinessAddressStreet) | Yes |   |
| Mailing Zip/Postal Code | Business address Zip/Postal code (BusinessAddressPostalCode) | Yes |   |
| Mobile | Mobile phone (MobilePhone) | Yes |   |
| Other City | Other address City (OtherAddressCity) | Yes |   |
| Other Country | Other address Country/Region (OtherAddressCountryOrRegion) | Yes |   |
| Other Phone | Other (Telephone) | Yes | In Outlook, this field is located under the Phone menu when you add more fields to the contact. |
| Other State/Province | Other address State/Province (OtherAddressState) | Yes |   |
| Other Street | Other address Street (OtherAddressStreet) | Yes |   |
| Other Zip/Postal Code | Other address Zip/Postal code (OtherAddressPostalCode) | Yes |   |
| Phone | Business phone (BusinessPhone) | Yes |   |
| Title | Job title (JobTitle) | Yes |   |

## Default Contact Field Mappings for Google

  
| Salesforce Field | Google Field | Details |
| --- | --- | --- |
| Account Name | Company (companyName) |   |
| Assistant | Relationship (relation) | Standard label Assistant required on Google field Relationship.\* |
| Birthdate | Birthday (birthday) |   |
| Department | Department (orgDepartment) |   |
| Email | Email (email) | When creating contacts in Google, the primary Email field must include the standard label Work for the contact to sync. Adding no label, other standard labels, or a custom label prevents the Google contact from syncing to Salesforce. |
| Fax | Phone (faxNumber) | Standard label Work Fax required on Google field Phone.\* |
| First Name | First name (givenName) |   |
| Home Phone | Phone (Phone) | Standard label Home required to sync field.\* |
| Last Name | Last name (familyName) |   |
| Mailing City | City (city) | Standard label Work required on the Google address.\* |
| Mailing Country | Country/Region (country) | Standard label Work required on the Google address.\* |
| Mailing State/Province | State (state) | Standard label Work required on the Google address.\* |
| Mailing Street | Street address (street) | Standard label Work required on the Google address.\* |
| Mailing Zip/Postal Code | ZIP code (postCode) | Standard label Work required on the Google address.\* |
| Mobile | Phone (mobilePhoneNumber) | Standard label Mobile required Google field Phone.\* |
| Other City | City (city) | Standard label Other required on the Google address.\* |
| Other Country | Country/Region (Country) | Standard label Other required on the Google address.\* |
| Other Phone | Phone (otherPhoneNumber) | Standard label Other required on Google Phone field.\* |
| Other State/Province | State (otherState) | Other label required on the Google address.\* |
| Other Street | Street address (otherStreet) | Standard label Other required on the Google address.\* |
| Other Zip/Postal Code | ZIP code (otherPostCode) | Standard label Other required on the Google address.\* |
| Phone | Phone (phone) | Standard label Work required on the Google Phone field. |
| Title | Job Title (title) |   |

\*Adding no label, a different standard label, or a custom label prevents these fields from syncing.

#### See Also

- [Define Lightning Sync for Microsoft® Exchange Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.")
- [Define Lightning Sync for Google Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_gmail_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Google Calendar™ events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process for reps, and determines how their contacts and events sync between the two systems.")
- [Contact Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_overview.htm&release=264.0.0&type=5 "If you’re set up for Lightning Sync, learn about how we match your Microsoft or Google contacts with Salesforce contacts and accounts. Also, learn what we do when we can’t resolve a match, and how often items sync between applications.")