---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 704e57b7e8217a34334312e4d1220048f317b0cacb46f76b9532f14be9c06578
title: Standard NPSP Data Import Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_standard_di_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e01bb74d96b083254b29fa64dc0f11edf78c4532384bf5a2ac2596cd1aede703
description: This article includes reference information about the fields in the NPSP Data Import object, the mapping to target NPSP objects, and information about columns in the NPSP Data Importer Templates.
products:
  - Nonprofit
release: "264"
---
# Standard NPSP Data Import Fields

This article includes reference information about the fields in the NPSP Data Import object, the mapping to target NPSP objects, and information about columns in the NPSP Data Importer Templates.

This article includes reference information about the fields in the NPSP Data Import object, the mapping to target NPSP objects, and information about columns in the [NPSP Data Importer Templates](https://help.salesforce.com/s/articleView?id=sfdo.npsp_data_importer_templates.htm&release=264.0.0&type=5 "Use these templates to import your data into Salesforce using the NPSP Data Importer object."), especially requirements for date fields.

The NPSP Data Import object contains Contact, Account, Address, Opportunity, Payment, and other fields for import, Gift Entry, or Salesforce.org Elevate. An NPSP Data Import object can contain up to two Contacts and two Accounts for each record. For data import, the majority of the fields are optional, and the NPSP Data Importer will use smart default values for fields that contain no data.

In addition to the field mapping described in this article, Elevate includes Advanced Mapping specific to payment processing. Learn more in [Advanced Mappings for Elevate](https://help.salesforce.com/s/articleView?id=sfdo.npsp_elevate_adv_mappings.htm&release=264.0.0&type=5 "NPSP includes field mappings that allow transactions to flow from Elevate into NPSP.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important Make sure your dates are in the format supported by your data import tool.

- If you're using the Salesforce Data Import Wizard for your import, use dates in your locale format. In the US, this means MM/DD/YY. For example: 12/31/14.
- If you're using the external Salesforce (Apex) Data Loader tool for your import, use the YYYY-MM-DD date format. This format is _not_ the native Excel date format, and you'll need to reformat all of the columns that contain dates. See this [Help and Training article](https://help.salesforce.com/apex/htviewhelpdoc?id=faq_import_general_wrong_date.htm&language=en_US) for more information.

- **[Contact Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    The Contact fields define information about the primary Contact. Salesforce automatically creates a Household Account for each new Contact1 that you enter.
- **[Household Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    The Household fields define information about Contact1 and Contact2's Household Account record.
- **[Account Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    The Account1 and Account2 fields are used to match or create Organizational Accounts, and to create an affiliation between the appropriate Contact and Organizational Account.
- **[Home Address Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    If any of the Home Address fields are specified, Salesforce creates an Address object for the Household, and copies the address to each Contact's Mailing Address fields, and the Household Account's Billing Address fields.
- **[Donation Information Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    If any of the Donation Information fields are specified, Salesforce creates an Opportunity and associates it with either Contact1 (and the Contact's Household), or Account1.
- **[Opportunity Contact Role Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    The Opportunity Contact Role fields define soft credit Opportunity Contact Role information for Account1 Organization donations.
- **[Recurring Donation Information Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    When Recurring Donation Information fields are specified, Salesforce creates a Recurring Donation associated with either Contact1 (and the Contact's Household), or Account1.
- **[Campaign Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    The Campaign fields define a Campaign associated with a Recurring Donation, Opportunity, and/or Contact. Set a Campaign Member Status to create Campaign Member records for Contact1 and Contact2.
- **[GAU Allocation Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    The GAU Allocation fields define GAU Allocation information for the donation. Define up to two GAU Allocations for each donation in your import file.
- **[System Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_standard_di_fields.htm&release=264.0.0&type=5)**  
    The System fields capture information about the import including import statuses and information about the NPSP Data Import record.

## Contact Fields

The Contact fields define information about the primary Contact. Salesforce automatically creates a Household Account for each new Contact1 that you enter.

These are the Contact1 fields in the NPSP Data Import object.

  
| Field Label | Description | Required or Default Behavior |
| --- | --- | --- |
| Contact1 Salutation | The salutation for the Contact, such as Mr., Mrs., Dr., and so on. | Optional. |
| Contact1 First Name | The Contact's first name. | Optional. |
| Contact1 Last Name | The Contact's last name. | Required, if you are including any other fields from Contact1. |
| Contact1 Birthdate | The Contact's birthdate. | Optional. Use the correct date format supported by your import tool. |
| Contact1 Title | The Contact's title. | Optional. |
| Contact1 Personal Email | The Contact's personal or home email. | Optional, but matching to existing Contacts by Email requires at least one of the Email fields to be provided in order to find a match. |
| Contact1 Work Email | The Contact's work email. | Optional, but matching to existing Contacts by Email requires at least one of the Email fields to be provided in order to find a match. |
| Contact1 Alternate Email | An additional email for the Contact. | Optional, but matching to existing Contacts by Email requires at least one of the Email fields to be provided in order to find a match. |
| Contact1 Preferred Email | Specifies which of the three Email fields is the preferred one to use for communication with the Contact. If specified, it must match one of the picklist values: Personal, Work, or Alternate. | Optional. |
| Contact1 Home Phone | The Contact's home phone. | Optional. |
| Contact1 Work Phone | The Contact's work phone. | Optional. |
| Contact1 Mobile Phone | The Contact's mobile phone. | Optional. |
| Contact1 Other Phone | The Contact's other phone. | Optional. |
| Contact1 Preferred Phone | Specifies which of the four Phone fields is the preferred one to use for calling the Contact. If specified, it must match one of the picklist values: Home, Work, Mobile, or Other. | Optional. |
| Contact1 Imported | The Contact's Salesforce ID to match against. | Optional. If not populated with an ID prior to import, NPSP will automatically populate after dry run or processing. |

The same fields exist for Contact2, and you use them the same way to add or update a secondary member of the household.

## Household Fields

The Household fields define information about Contact1 and Contact2's Household Account record.

These are the fields in the NPSP Data Import object that map to a Household Account record. We provided the Household Phone field as an example to follow if you want to set up additional custom fields for the Household. To create additional fields, follow the directions in [Customize Advanced Mapping](https://help.salesforce.com/s/articleView?id=sfdo.npsp_use_advanced_mapping.htm&release=264.0.0&type=5 "Customize Advanced Mapping for data import if you want to map data into an object or field that hasn't yet been mapped.").

  
| Field Label | Description | Required or Default Behavior |
| --- | --- | --- |
| Household Phone | The Household's phone number | Optional. |
| Household Account Imported | The Household account's Salesforce ID to match against. | Optional. If not populated with an ID prior to import, NPSP will automatically populate after dry run or processing. |

## Account Fields

The Account1 and Account2 fields are used to match or create Organizational Accounts, and to create an affiliation between the appropriate Contact and Organizational Account.

The Account1 and Account2 fields are used to match or create Organizational Accounts, and to create an affiliation between the appropriate Contact and Organizational Account. The organization for Account1 will be entered into the **Primary Affiliation** field for Contact1, and NPSP will create an Affiliation record representing this connection. Likewise, Account2 will be entered as the **Primary Affiliation** for Contact2. The Account1 and Account2 address fields are used to update the Organizational Account, not the Contact (Household) Address.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important The Account fields in the template are used to create optional **Organizational Accounts** with which the related Contacts are affiliated. **Don't enter Household information in the template's Account fields, because the Account fields are for Organizational Account information only**.

These are the Account1 fields in the NPSP Data Import object.

  
| Field Label | Description | Required or Default Behavior |
| --- | --- | --- |
| Account1 Name | The Account's name. | Required, if you are including any other fields from Account1. |
| Account1 Street | The Account's billing street. | Optional. |
| Account1 City | The Account's billing city. | Optional. |
| Account1 State/Province | The Account's billing state or province. | Optional. |
| Account1 Zip/Postal Code | The Account's billing Zip/postal code. | Optional. |
| Account1 Country | The Account's billing country. | Optional. |
| Account1 Phone | The Account's phone. | Optional. |
| Account1 Website | The Account's website. | Optional. |
| Account1 Imported | The Account's Salesforce ID to match against. | Optional. If not populated with an ID prior to import, NPSP will automatically populate after dry run or processing. |

The same fields exist for Account2, and you use them the same way.

## Home Address Fields

If any of the Home Address fields are specified, Salesforce creates an Address object for the Household, and copies the address to each Contact's Mailing Address fields, and the Household Account's Billing Address fields.

These are the Home Address fields in the NPSP Data Import object.

  
| Field Label | Description | Required or Default Behavior |
| --- | --- | --- |
| Home Street | The household's street | Optional. |
| Home City | The household's city | Optional. |
| Home State/Province | The household's state or province | Optional. |
| Home Zip/Postal Code | The household's Zip/postal code | Optional. |
| Home Country | The household's country | Optional. |
| Home Address Imported | The Address's Salesforce ID to match against. | Optional. If not populated with an ID prior to import, NPSP will automatically populate after dry run or processing. |

## Donation Information Fields

If any of the Donation Information fields are specified, Salesforce creates an Opportunity and associates it with either Contact1 (and the Contact's Household), or Account1.

These are the Donation Information fields in the NPSP Data Import object.

  
| Field Label | Description | Required or Default Behavior |
| --- | --- | --- |
| Donation Donor | "Contact1" if an individual donation, or "Account1" if an organizational donation. | Optional. Will be treated as "Contact1" if left empty. |
| Donation Amount | The donation amount. | Required, if you are including any other fields for Donation Information. |
| Donation Date | The date you received the donation. | Optional. Will use the current date if left empty. Use the date format supported by your import tool. |
| Donation Honoree Information | Contact information, such as email, address, or phone the donor provided for the tribute honoree. | Optional. |
| Donation Honoree Name | The honoree name as provided by the donor. | Optional. |
| Donation Name | A unique name to identify the donation. | Optional. Will be automatically generated by the NPSP if left empty. |
| Donation Notification Message | A personalized message for the notification recipient. | Optional. |
| Donation Notification Preference | Indicates how the notification recipient should be notified. For example, by email or phone. | Optional. Must match values in corresponding picklist. |
| Donation Notification Recipient Email | The email address for the person receiving the notification. | Optional. |
| Donation Notification Recipient Info | Contact information, such as address or phone the donor provided for the notification recipient. | Optional. |
| Donation Notification Recipient Name | The name of the person to notify of this tribute gift. | Optional. |
| Donation Record Type Name | The name of an Opportunity Record Type to use for the donation. | Optional. Will use the Salesforce User's default Opportunity Record Type if left empty. |
| Donation Tribute Type | Indicates whether the donation is in honor or in memory of an individual. | Optional. Must match values in corresponding picklist. |
| Donation Type | The type of donation. | Optional. Must match values in corresponding picklist. |
| Donation Stage | The stage of the donation opportunity. | Optional. Must match values in corresponding picklist. Will use an active Closed Won Stage if left empty, meaning that the donation has been completed. |
| Donation Description | A description of the donation. | Optional. |
| Donation Member Level | The member level corresponding to the donation. | Optional. Must match values in corresponding picklist. |
| Donation Membership Origin | The origin of the donor's membership. | Optional. Must match values in corresponding picklist. |
| Donation Membership Start Date | The start date of the membership if the donation is for membership. | Optional. Use the correct date format supported by your import tool. |
| Donation Membership End Date | The end date of the membership if the donation is for membership. | Optional. Use the correct date format supported by your import tool. |
| Payment Method | The method of payment used for the donation. | Optional. If Payments are enabled, will copy this value to the Opportunity's Payment object. Must match values in corresponding picklist. |
| Payment Check/Reference Number | The check or payment number for the donation. | Optional. If Payments are enabled, will copy this value to the Opportunity's Payment object. |
| Payment Paid | Indicates the Payment was paid. | Optional. Use the correct syntax for your import tool. |
| Donation Imported | The Donation (Opportunity's) Salesforce ID to match against. | Optional. If not populated with an ID prior to import, NPSP will automatically populate after dry run or processing. |
| Donation Possible Matches | A comma separated list of Salesforce IDs of Opportunities that matched the Data Import record's Donation Matching fields. | Automatically populated by NPSP. |
| Payment Imported | The Payment's Salesforce ID to match against. | Optional. If not populated with an ID prior to import, NPSP will automatically populate after dry run or processing. |
| Payment Possible Matches | A comma separated list of Salesforce IDs of Payments that matched the Data Import record's Donation Matching fields. | Optional. |
| Donation Elevate Recurring ID | The external, unique ID of the Recurring Donation in Elevate that this donation Opportunity is linked to. | Populated by Salesforce.org Elevate integration. |
| Payment Authorization Token | Authorization token for a transaction. | Populated by Salesforce.org Elevate integration. |
| Payment Authorized Date | The date and time the transaction was authorized. | Populated by Salesforce.org Elevate integration. |
| Payment Authorized UTC Timestamp | The exact date and time (down to the millisecond) from the payment gateway that this transaction was successfully authorized. | Populated by Salesforce.org Elevate integration. |
| Payment Card Expiration Month | The expiration month of the card used for this transaction. | Populated by Salesforce.org Elevate integration. |
| Payment Card Expiration Year | The expiration year of the card used for this transaction. | Populated by Salesforce.org Elevate integration. |
| Payment Card Last 4 | The last four digits of the card used for this transaction. | Populated by Salesforce.org Elevate integration. |
| Payment Card Network | The card network of the card used for this transaction. | Populated by Salesforce.org Elevate integration. |
| Payment Declined Reason | Provides detail about why a transaction was declined. | Populated by Salesforce.org Elevate integration. |
| Payment Donor Cover Amount | The amount the donor paid in addition to their donation amount, often to help cover transaction fees or to add a tip to their donation. | Populated by Salesforce.org Elevate integration. |
| Payment Elevate Created Date | The date and time the transaction was created. | Populated by Salesforce.org Elevate integration. |
| Payment Elevate Created UTC Timestamp | The exact date and time (down to the millisecond) from Elevate that the transaction was created. | Populated by Salesforce.org Elevate integration. |
| Payment Elevate ID | The unique ID for this transaction from Elevate. | Populated by Salesforce.org Elevate integration. |
| Payment Elevate Original Payment ID | For refunds only. Shows the ID of the original payment transaction from Elevate. | Populated by Salesforce.org Elevate integration. |
| Payment Gateway ID | The ID of the payment gateway that processed this transaction. | Populated by Salesforce.org Elevate integration. |
| Payment Gateway Payment ID | The unique ID for this transaction from the payment gateway. | Populated by Salesforce.org Elevate integration. |
| Payment Origin ID | The ID for the system where the transaction was initiated. | Populated by Salesforce.org Elevate integration. |
| Payment Origin Name | The name of the system where the transaction was initiated. | Populated by Salesforce.org Elevate integration. |
| Payment Origin Type | The type of system used to initiate the transaction. Available values include Engagement Hub, Giving Page, Payments API, Salesforce. | Populated by Salesforce.org Elevate integration. |
| Payment Status | The status of the transaction from Elevate. | Populated by Salesforce.org Elevate integration. |
| Payment Type | Indicates the type of transaction. | Populated by Salesforce.org Elevate integration. |
| Payment Elevate Transaction Fee | The amount the donor paid in addition to their donation amount, often to help cover transaction fees or to add a tip to their donation. | Populated by Salesforce.org Elevate integration. |
| Payment Gateway Transaction Fee | The transaction fee charged by Elevate. | Populated by Salesforce.org Elevate integration. |
| Payment Total Transaction Fees | The transaction fee charged by your payment gateway. | Populated by Salesforce.org Elevate integration. |
| UTM Source | Google Analytics parameter for tracking the referring source. For example, website or newsletter. | Populated by Salesforce.org Elevate integration. |
| UTM Medium | Google Analytics parameter for tracking how the URL was shared. For example, email or banner\_ad. | Populated by Salesforce.org Elevate integration. |
| UTM Campaign | Google Analytics parameter for tracking the name or solicitation code of the outreach effort. For example, spring\_2021\_fundraiser. | Populated by Salesforce.org Elevate integration. |
| UTM Content | Google Analytics parameter for differentiating similar content or links within a solicitation. | Populated by Salesforce.org Elevate integration. |
| UTM Keyword Terms | Google Analytics parameter for tracking paid search terms. | Populated by Salesforce.org Elevate integration. |

## Opportunity Contact Role Fields

The Opportunity Contact Role fields define soft credit Opportunity Contact Role information for Account1 Organization donations.

The Opportunity Contact Role fields define soft credit Opportunity Contact Role information for Account1 Organization donations. You're able to define an Opportunity Contact Role for Contact1 and a separate role for Contact2 for each Account1 Organization donation in your import file. Opportunity Contact Role 1 fields are for Contact1 and Opportunity Contact Role 2 fields are for Contact2.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note You must use Advanced Mapping instead of Help Text mapping to use these fields. See [Advanced Mapping Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_adv_mapping_overview.htm&release=264.0.0&type=5 "Advanced Mapping gives you the flexibility to send data to most Salesforce objects related to Contacts, Accounts, and Opportunities.") for more information.

These are the Opportunity Contact Role 1 fields in the NPSP Data Import object.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important Opportunity Contact Role fields should only be used for Organization donations connected to Account1. For individual donations from Contact1, rely on the NPSP automation for assigning the primary donor and Household Member soft credit Opportunity Contact Roles. For more information, see [Automated Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&release=264.0.0&type=5 "Configure NPSP to create soft credits automatically.").

  
| Field Label | Description | Required or Default Behavior |
| --- | --- | --- |
| Opportunity Contact Role 1: Role | The role you'd like to assign to Contact1 for this donation. | Must match one of your existing Opportunity Contact Roles. |
| Opportunity Contact Role 1: Imported | The Salesforce ID for the Opportunity Contact Role. | Optional. If not populated with an ID prior to import, NPSP will automatically populate after processing. |

The same fields exist for Opportunity Contact Role 2, and you use them the same way to add or update a role for Contact 2.

## Recurring Donation Information Fields

When Recurring Donation Information fields are specified, Salesforce creates a Recurring Donation associated with either Contact1 (and the Contact's Household), or Account1.

When Recurring Donation Information fields are specified, Salesforce creates a Recurring Donation associated with either Contact1 (and the Contact's Household), or Account1.

If you specify both Donation Information and Recurring Donation Information fields, Salesforce relates the Opportunity to the Recurring Donation as its first installment.

These are the Donation Information fields in the NPSP Data Import object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1323">Field Label</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1326">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1329">Required or Default Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Amount</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The amount for each installment Opportunity.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Required.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Date Established</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The initial inception date for this Recurring Donation. The default is the current date.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Optional. NPSP uses the current date if this is left blank.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Day of Month</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">Sets the specific day of the month for future installment Opportunities when the Installment Period is Monthly. If you select 29 or 30, the installment date will be the last day of the month for months that don't have that many days.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Required when the Installment Period is Monthly.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Effective Date</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The date that new or updated schedule information (Amount, Day of Month, etc.) for this Recurring Donation takes effect. The default is the current date.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Optional. NPSP uses the current date if this is left blank.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Elevate Recurring ID</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The external, unique ID of the related Recurring Donation in Elevate.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Populated by <span id="npsp_recurring_donation_fields__guid-5bed0851-76be-47cf-af6f-1cedb0e9b035"><a name="npsp_recurring_donation_fields__guid-5bed0851-76be-47cf-af6f-1cedb0e9b035"><!-- --></a>Salesforce.org</span> <span id="npsp_recurring_donation_fields__elevate"><a name="npsp_recurring_donation_fields__elevate"><!-- --></a>Elevate</span> integration.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation End Date</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The date on which this Recurring Donation was closed. </td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Optional.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Import Status</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The status given when NPSP Data Importer tries to create the Recurring Donation.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">
                <p>Automatically populated by NPSP Gift Entry.</p>
                <p style="margin-bottom:0;">If using Data Importer, and
                  providing a Donation Import value, manually set the Recurring Donation Import Status
                  to <strong class="uicontrol">Matched</strong> or <strong class="uicontrol">User-Selected
                    Match</strong>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Imported</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The <span id="npsp_recurring_donation_fields__guid-8876bb6d-6138-4288-aebc-c58796c598d8"><a name="npsp_recurring_donation_fields__guid-8876bb6d-6138-4288-aebc-c58796c598d8"><!-- --></a>Salesforce</span> ID for the Recurring Donation.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Optional. If not populated with an ID prior to import, <span id="npsp_recurring_donation_fields__guid-d5efb476-9679-471f-9360-74d48973b76c"><a name="npsp_recurring_donation_fields__guid-d5efb476-9679-471f-9360-74d48973b76c"><!-- --></a>NPSP</span> automatically populates after dry run or processing.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Installment Frequency</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The Installment Frequency along with Installment Period defines the installment schedule of this Recurring Donation. For example, if Installment Period is Monthly and Installment Frequency is 3, the schedule is defined as "every 3 months".</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Optional. If left blank, NPSP sets the value to 1 on the target Recurring Donation record.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Installment Period</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The Installment Period along with Installment Frequency defines the installment schedule of this Recurring Donation. For example, if Installment Period is Monthly and Installment Frequency is 3, the schedule is defined as "every 3 months".</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Required.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Name</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">Leave blank if you have a Recurring Donation Name Format selected in NPSP Settings. Otherwise, enter your own name.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Required, unless you have a Recurring Donation Name Format selected in NPSP Settings.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Payment Method</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The form of payment for this Recurring Donation. <span id="npsp_recurring_donation_fields__guid-a22a2c7d-f3bc-4a9f-85cd-90abd132e459"><a name="npsp_recurring_donation_fields__guid-a22a2c7d-f3bc-4a9f-85cd-90abd132e459"><!-- --></a>NPSP</span> automatically copies the selected value to each related Payment record.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Optional.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Planned Installments</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">Number of installments you expect to receive. Only used when Recurring Type is Fixed.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Required when Recurring Type is Fixed.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Recurring Type</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">Open indicates an ongoing Recurring Donation. Fixed indicates a Recurring Donation that has a specific number of installments. For Fixed, you must also populate the Number of Planned Installments field.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Optional. If left blank, NPSP sets the value to Open on the target Recurring Donation record.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Status</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">Indicates if this Recurring Donation is actively in use, temporarily suspended, or closed.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Optional. If left blank, NPSP sets the value to Active on the target Recurring Donation record.</td>

            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1323 ">Recurring Donation Status Reason</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1326 ">The reason this Recurring Donation has its current Status value.</td>

              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1329 ">Required when the Status is Closed or Paused.</td>

            </tr>
          </tbody>
        </table>

## Campaign Fields

The Campaign fields define a Campaign associated with a Recurring Donation, Opportunity, and/or Contact. Set a Campaign Member Status to create Campaign Member records for Contact1 and Contact2.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:24.271844660194176%">
            <col style="width:29.85436893203883%">
            <col style="width:45.873786407766985%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1582">Field Label</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1584">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1586">Required or Default Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1582 ">Campaign Name</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1584 ">For associating a Campaign with a Recurring Donation, Opportunity, and/ or Contact.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1586 ">Optional. If specified, NPSP tries to match to an existing Campaign by name. If no match is found, NPSP creates a new Campaign.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1582 ">Campaign Member Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1584 ">For setting a Campaign Member Status.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1586 ">Optional. If specified along with a Campaign Name or Donation Campaign Source, NPSP creates a Campaign Member for Contact1 and Contact2.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1582 ">Donation Campaign Source</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1584 ">The Salesforce ID of a Campaign to associate the Donation with.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1586 ">
                <p>Optional. If specified, will match an existing Campaign by Campaign ID.</p>
                <p style="margin-bottom:0;">If both the Donation Campaign Name and Donation Campaign Source are specified,&nbsp;NPSP&nbsp;will use the ID from the Donation Campaign Source.</p>
              </td>
            </tr>
          </tbody>
        </table>

## GAU Allocation Fields

The GAU Allocation fields define GAU Allocation information for the donation. Define up to two GAU Allocations for each donation in your import file.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note You must use Advanced Mapping instead of Help Text mapping to use these fields. See [Advanced Mapping Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_adv_mapping_overview.htm&release=264.0.0&type=5 "Advanced Mapping gives you the flexibility to send data to most Salesforce objects related to Contacts, Accounts, and Opportunities.") for more information.

These are the GAU Allocation 1 fields in the NPSP Data Import object.

  
| Field Label | Description | Required or Default Behavior |
| --- | --- | --- |
| GAU Allocation 1: GAU | The Salesforce ID for the GAU. | Required if you want to designate a GAU Allocation for the donation. If you're using the Data Import Wizard you must indicate it's a Salesforce ID on the Import screen. For more information, see [Upload Data from the Template](https://help.salesforce.com/s/articleView?id=sfdo.npsp_upload_data.htm&release=264.0.0&type=5 "Learn how to upload data from a spreadsheet to the NPSP Data Importer."). |
| GAU Allocation 1: Amount | The monetary amount for this allocation. | You must enter either an amount or a percent (but not both) for the GAU Allocation. |
| GAU Allocation 1: Percent | The percent of the donation total for this allocation. | You must enter either an amount or a percent (but not both) for the GAU Allocation. |
| GAU Allocation 1: Imported | The Salesforce ID for the GAU Allocation. | Optional. If not populated with an ID prior to import, NPSP will automatically populate after processing. |

The same fields exist for GAU Allocation 2, and you use them the same way to add or update a secondary GAU Allocation on the donation.

## System Fields

The System fields capture information about the import including import statuses and information about the NPSP Data Import record.

The System fields capture information about the import including import statuses and information about the NPSP Data Import record. Unless noted otherwise in the table below, the possible statuses for each target object (Account, Contact, Opportunity, etc.) are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:24.271844660194176%">
            <col style="width:29.85436893203883%">
            <col style="width:45.873786407766985%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1737">Field Label</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1739">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73369e1741">Required or Default Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Account1 or Account2 Import Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Indicates if an Account was created or matched an existing Account.
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-d5efb476-9679-471f-9360-74d48973b76c"><a name="npsp_system_fields__guid-d5efb476-9679-471f-9360-74d48973b76c"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">ApexJobId</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">
                <p style="margin-bottom:0;">The ApexJobID of the Batch Job that processed the record.</p>
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-36994618-24f8-4d51-a95b-4c95c3859f48"><a name="npsp_system_fields__guid-36994618-24f8-4d51-a95b-4c95c3859f48"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Contact1 or Contact2 Import Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Indicates if a Contact was created or matched an existing Contact.
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-560102ab-0041-4c23-9e90-1d6f4a244993"><a name="npsp_system_fields__guid-560102ab-0041-4c23-9e90-1d6f4a244993"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Contact1 Consent Message</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">The text of the Elevate Giving Page consent message.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Populated by <span id="npsp_system_fields__guid-5bed0851-76be-47cf-af6f-1cedb0e9b035"><a name="npsp_system_fields__guid-5bed0851-76be-47cf-af6f-1cedb0e9b035"><!-- --></a>Salesforce.org</span> <span id="npsp_system_fields__elevate"><a name="npsp_system_fields__elevate"><!-- --></a>Elevate</span> integration.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Created By</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">The <span id="npsp_system_fields__guid-4d9fcf03-1f39-486f-b13e-4d1b27c449ec"><a name="npsp_system_fields__guid-4d9fcf03-1f39-486f-b13e-4d1b27c449ec"><!-- --></a>Salesforce</span> User who created the <span id="npsp_system_fields__guid-6db65ec9-009b-47f1-94d1-b4b5c6361f57"><a name="npsp_system_fields__guid-6db65ec9-009b-47f1-94d1-b4b5c6361f57"><!-- --></a>NPSP Data
                  Import</span> record.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-f6359d1d-527a-492d-848e-9f308391da0f"><a name="npsp_system_fields__guid-f6359d1d-527a-492d-848e-9f308391da0f"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Data Import ID</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">The auto-numbered name of the <span id="npsp_system_fields__guid-bdf02a30-6287-4597-b50f-f328044060e2"><a name="npsp_system_fields__guid-bdf02a30-6287-4597-b50f-f328044060e2"><!-- --></a>NPSP Data
                  Import</span> record.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-ad0cadca-44c5-4526-960c-0d193637db16"><a name="npsp_system_fields__guid-ad0cadca-44c5-4526-960c-0d193637db16"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Donation Campaign Import Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Indicates if a Campaign in the Donation Campaign Source or Donation Campaign Name field matched against an existing Campaign or if a new Campaign was created.
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-ae6f4eb9-5578-4794-a01e-7aa9587941a8"><a name="npsp_system_fields__guid-ae6f4eb9-5578-4794-a01e-7aa9587941a8"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Donation Import Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 "> Indicates if an Opportunity was created or matched an existing Opportunity. If you see the Best Match Used status, we used the best match that falls within the <strong class="uicontrol">Number of Days from Donation Date</strong> specified AND is closest to the Donation Date.
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">
                <p>Automatically populated by <span id="npsp_system_fields__guid-4d1cfda0-44f9-4cea-96b9-e38e17c55e1a"><a name="npsp_system_fields__guid-4d1cfda0-44f9-4cea-96b9-e38e17c55e1a"><!-- --></a>NPSP</span> Gift
                  Entry.</p>
                <p style="margin-bottom:0;">If using Data Importer, and providing a Donation Import
                  value, manually set the Donation Import Status to
                  <strong class="uicontrol">Matched</strong> or <strong class="uicontrol">User-Selected
                    Match</strong>.
                </p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Elevate Custom Metadata</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Custom metadata from Elevate Giving Pages. Formatted as JSON.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Populated by <span id="npsp_system_fields__guid-a838c558-9c8c-49f0-a524-79e01ac8c3cf"><a name="npsp_system_fields__guid-a838c558-9c8c-49f0-a524-79e01ac8c3cf"><!-- --></a>Salesforce.org</span> <span id="npsp_system_fields__guid-94364015-c1c8-46db-88cb-d164e0994bab"><a name="npsp_system_fields__guid-94364015-c1c8-46db-88cb-d164e0994bab"><!-- --></a>Elevate</span> integration.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 "> Failure Information</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Description of what caused the <span id="npsp_system_fields__guid-bc904e59-4c7e-49d3-9dcf-2bc07dc8a928"><a name="npsp_system_fields__guid-bc904e59-4c7e-49d3-9dcf-2bc07dc8a928"><!-- --></a>NPSP Data
                  Import</span> record to fail to be imported.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-9a2b3da7-1b4e-4d64-ad23-ae287e65e93d"><a name="npsp_system_fields__guid-9a2b3da7-1b4e-4d64-ad23-ae287e65e93d"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">GAU Allocation 1 or GAU Allocation 2: Import Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Indicates if a GAU Allocation was created or matched an existing GAU Allocation.
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-42fae96e-04e0-4a89-b2f2-d8f0710273e0"><a name="npsp_system_fields__guid-42fae96e-04e0-4a89-b2f2-d8f0710273e0"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 "> Home Address Import Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Indicates if a Household Address was created or matched an existing Address.
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-4914058a-12ea-49bc-bc06-03695dcb1131"><a name="npsp_system_fields__guid-4914058a-12ea-49bc-bc06-03695dcb1131"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Imported Date</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">The date and time the <span id="npsp_system_fields__guid-8208e73e-3a1e-4bce-89ce-16797a047489"><a name="npsp_system_fields__guid-8208e73e-3a1e-4bce-89ce-16797a047489"><!-- --></a>NPSP Data
                  Import</span> record was successfully imported.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-561e82e6-181f-4d46-a2cd-7d501b14d805"><a name="npsp_system_fields__guid-561e82e6-181f-4d46-a2cd-7d501b14d805"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Last Modified By</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">
                <span id="npsp_system_fields__guid-82f39a61-9a00-45c8-b4fc-1552f46c90d0"><a name="npsp_system_fields__guid-82f39a61-9a00-45c8-b4fc-1552f46c90d0"><!-- --></a>Salesforce</span> User who last updated the <span id="npsp_system_fields__guid-9cd698c0-4681-404a-bf35-4600267c12b7"><a name="npsp_system_fields__guid-9cd698c0-4681-404a-bf35-4600267c12b7"><!-- --></a>NPSP Data
                  Import</span> record.
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-f01844d8-f1c2-469f-9bd2-5afffc620801"><a name="npsp_system_fields__guid-f01844d8-f1c2-469f-9bd2-5afffc620801"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">NPSP Data Import Batch</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Lookup to the <span id="npsp_system_fields__guid-45b06b83-61c2-4817-baaf-e5bb9797d588"><a name="npsp_system_fields__guid-45b06b83-61c2-4817-baaf-e5bb9797d588"><!-- --></a>NPSP Data
                  Import</span> Batch this record belongs to. If you'd like to add files in your CSV to an <span id="npsp_system_fields__guid-29daacb7-8f87-454b-9cd4-146926d0b5b8"><a name="npsp_system_fields__guid-29daacb7-8f87-454b-9cd4-146926d0b5b8"><!-- --></a>NPSP Data
                  Import</span> Batch, include the batch's <span id="npsp_system_fields__guid-249c7cc4-f046-4b5e-81dc-0c2b656b4361"><a name="npsp_system_fields__guid-249c7cc4-f046-4b5e-81dc-0c2b656b4361"><!-- --></a>Salesforce</span> ID in this column.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Optional or automatically populated by <span id="npsp_system_fields__guid-c15982e4-3cad-42b6-8478-9afcf3d8bc42"><a name="npsp_system_fields__guid-c15982e4-3cad-42b6-8478-9afcf3d8bc42"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Opportunity Contact Role 1 or Opportunity Contact Role 2: ImportStatus</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Indicates if an Opportunity Contact Role was created or matched an existing Opportunity Contact Role.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-24d1a460-513a-42fe-9111-90216a4cabe6"><a name="npsp_system_fields__guid-24d1a460-513a-42fe-9111-90216a4cabe6"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Owner</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Salesforce User is the Owner the NPSP Data Import record.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-a4829560-8a0f-4eea-b3f7-cc54295d9ca5"><a name="npsp_system_fields__guid-a4829560-8a0f-4eea-b3f7-cc54295d9ca5"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Payment ACH Consent Message</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">The Elevate Giving Page consent message the donor agreed to.</td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Populated by <span id="npsp_system_fields__guid-850b4005-34a5-451e-ba76-e8361ffb527f"><a name="npsp_system_fields__guid-850b4005-34a5-451e-ba76-e8361ffb527f"><!-- --></a>Salesforce.org</span> <span id="npsp_system_fields__guid-259c54b0-f39f-481d-aef4-d3a8119d645e"><a name="npsp_system_fields__guid-259c54b0-f39f-481d-aef4-d3a8119d645e"><!-- --></a>Elevate</span> integration.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Payment Import Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">Indicates if a Payment was created or matched an existing Payment. If you see the Best Match Used status, we used the best match that falls within the <strong class="uicontrol">Number of Days from Donation Date</strong> specified AND is closest to the Donation Date.

              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-b5389cd5-4144-420e-81fe-dd4507beaaf8"><a name="npsp_system_fields__guid-b5389cd5-4144-420e-81fe-dd4507beaaf8"><!-- --></a>NPSP</span>.</td>
            </tr>
            <tr class="">
              <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1737 ">Status</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1739 ">
                <p> Indicates the result of the Dry Run or Data Import processing. Possible statuses are:
                </p>
                <ul>
                  <li>Imported—The <span id="npsp_system_fields__guid-9c644655-994d-4134-b23b-adeac970e683"><a name="npsp_system_fields__guid-9c644655-994d-4134-b23b-adeac970e683"><!-- --></a>NPSP Data
                      Import</span> record was successfully processed in <span id="npsp_system_fields__guid-6cab14b8-1358-4ac4-baa9-d59cf3f9c22e"><a name="npsp_system_fields__guid-6cab14b8-1358-4ac4-baa9-d59cf3f9c22e"><!-- --></a>Salesforce</span>.</li>
                  <li>
                    <p>Failed—The <span id="npsp_system_fields__guid-971295a5-cea0-452d-9690-a30fb7d3ed77"><a name="npsp_system_fields__guid-971295a5-cea0-452d-9690-a30fb7d3ed77"><!-- --></a>NPSP Data
                        Import</span> record was not imported.</p>
                  </li>
                  <li>
                    <p>Dry Run — Validated—Dry Run was successful and the record is
                      ready to be imported into the appropriate objects.</p>
                  </li>
                  <li>
                    <p>Dry Run — Error—Dry Run was unsuccessful and the <span id="npsp_system_fields__guid-f87d31a8-b4af-4e4d-80f1-f223bd1dce31"><a name="npsp_system_fields__guid-f87d31a8-b4af-4e4d-80f1-f223bd1dce31"><!-- --></a>NPSP Data
                        Import</span> record will not be processed until errors
                      are resolved.</p>
                  </li>
                  <li>
                    <p>Any System errors which caused an issue with this import.</p>
                  </li>
                </ul>
              </td>
              <td data-label="Required or Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d73369e1741 ">Automatically populated by <span id="npsp_system_fields__guid-01a917ef-a9e3-48a3-a0b5-ec0439a971e3"><a name="npsp_system_fields__guid-01a917ef-a9e3-48a3-a0b5-ec0439a971e3"><!-- --></a>NPSP</span>.</td>
            </tr>
          </tbody>
        </table>

- **Matched**: The imported record matched an existing Salesforce record.
- **Created**: A new record was created because matching is disabled OR there were no matching records in Salesforce.
- **Best Match Used**: More than one existing record in Salesforce matched the imported record.
- **Matched by Id:** Either the Salesforce ID for the record was included in the import file and used to match an existing Salesforce record or Dry Run found the record ID.
- **Match None**: Only used during Dry Run. There are no records in Salesforce that match the value listed in the field. A new record will be created when the import is processed.
- Any System errors which caused an issue with this import.