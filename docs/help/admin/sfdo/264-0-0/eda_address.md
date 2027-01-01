---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae8009aed81ce733b30001470ab90eed0bf9b577e78d8ce50bdec63a8d8ab1e
title: Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6172eefe95aa8c9fb9f8a688773c0d3820968b5ee4e7bf64f387cad442119a16
description: Address represents a home, seasonal, or other address for a Contact or Account.
products:
  - Education
release: "264"
---
# Address

Address represents a home, seasonal, or other address for a Contact or Account.

- **[Sample Uses for Address](https://help.salesforce.com/s/articleView?id=sfdo.eda_address.htm&release=264.0.0&type=5)**  
    When you use multiple addresses, the Address object stores the addresses for related Contact and Account records, so you can manage the many addresses associated with a student, a household, or other entity.
- **[Configure Address](https://help.salesforce.com/s/articleView?id=sfdo.eda_address.htm&release=264.0.0&type=5)**  
    Keep the Address object up to date.
- **[Create an Address Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_address.htm&release=264.0.0&type=5)**  
    Create an address record from the Addresses related list for an account or contact.
- **[Edit Addresses](https://help.salesforce.com/s/articleView?id=sfdo.eda_address.htm&release=264.0.0&type=5)**  
    Update an address record from the Addresses related list for an account or contact.
- **[Mark an Address as Inactive](https://help.salesforce.com/s/articleView?id=sfdo.eda_address.htm&release=264.0.0&type=5)**  
    When someone moves and doesn’t provide an updated address, or when an address shouldn’t receive mail for some other reason, mark the address as inactive.

## Sample Uses for Address

When you use multiple addresses, the Address object stores the addresses for related Contact and Account records, so you can manage the many addresses associated with a student, a household, or other entity.

- University—Track a student's address during the school year separately from their permanent home address.
- K-12—Track the two household addresses that a student splits time between.
- Any educational institution—Track a seasonal address for a household separate from its primary residence.

## Configure Address

Keep the Address object up to date.

### Initial Configuration for Address

You need to configure the Address object only if you're using multiple addresses, so start by determining whether and where you want to use them: on Contacts, Household Accounts, Administrative Accounts, institutional and organizational Accounts, or some combination of those entities. For information on how multiple addresses work, see [Understand EDA Addresses](https://help.salesforce.com/s/articleview?id=sfdo.eda_understand_addresses_in_eda.htm). For information on enabling multiple addresses in your org, see [Configure Address Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_addresses.htm).

Regardless of the EDA version that you started with, complete these tasks to configure Address.

1. Create or customize an Address page layout. We recommend the HEDA Address Layout that we provide, and that you add the Latest End Date and Latest Start Date fields to the layout.
2. Make sure the Account layout you're using, such as HEDA Household Layout, includes the Addresses related list.
3. Make sure that the values for the Primary Address Type picklist on the Contact object match the Address Type picklist values on the Address object. The default values are Home, Work, Vacation Residence, and Other.
4. Configure state and country picklists, which protect data integrity by having users select states and countries from predefined, standardized lists. See [State and Country Picklists for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_eda_state_and_country_picklists.htm).

### Keep Up with Address Updates

Consider these updates, depending on which version of EDA you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30477e207">
                  <p style="margin-bottom:0;">If Installed Before Version</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30477e213">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d30477e207 ">1.118</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d30477e213 ">Add the Inactive checkbox to your Address page layouts, as needed. For more information, see <a href="https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_addresses.htm&amp;release=264.0.0&amp;type=5" title="When we release new objects, they’re not automatically displayed in your existing org.">Add Custom Fields and Picklist Values</a>.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d30477e207 ">1.101</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d30477e213 ">
                  <ul>
                    <li>
                      <p>Add these fields to your page layouts, as needed.</p>
                      <ul>
                        <li>
                          <p>Address layout: Mailing County</p>
                        </li>

                        <li>
                          <p>Contact layout: Mailing County, Other County</p>
                        </li>

                        <li>
                          <p>Account layout: Billing County, Shipping County</p>
                        </li>

                      </ul>

                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d30477e207 ">1.92</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d30477e213 ">
                  <ul>
                    <li>
                      <p>On the Contact object, add <kbd>Vacation Residence</kbd> as a picklist value on the Primary Address Type and Secondary Address Type picklist fields.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d30477e207 ">
                  <p style="margin-bottom:0;">1.14</p>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d30477e213 ">
                  <ul>
                    <li>
                      <p>Enable multiple addresses for Contacts. See <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_addresses.htm" target="_blank">Configure Address Settings</a>.</p>
                    </li>

                    <li>
                      <p>Add the Addresses related list to the HEDA Contact layout.</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Create an Address Record

Create an address record from the Addresses related list for an account or contact.

Always create the first address for a Contact or Account from the new Contact or Account record. See [Use Multiple Addresses for Contacts with Household Accounts](https://help.salesforce.com/s/articleview?id=sfdo.eda_understand_addresses_in_eda.htm) or [Manage Multiple Addresses for Other Types of Accounts](https://help.salesforce.com/s/articleview?id=sfdo.eda_understand_addresses_in_eda.htm) for details. Create additional Address records in any of these ways, depending on your account model.

### Create Additional Addresses for an Existing Household Account

Create additional new Addresses for an existing Household Account by starting from the Account record. Do not create them from the Addresses related list of a household Contact. _Address records created from the Contact related list aren't synchronized with the related Household Account._

1. On the Account record that requires a new address, click the **Related** tab.
2. In the Addresses related list, click **New**.
3. Complete these fields.
    
    Parent Account
    
    EDA automatically populates the Parent Account with the Account you started from.
    
    Parent Contact
    
    Leave blank. EDA automatically synchronizes the address to all related household Contacts except those marked Do Not Automatically Update.
    
    Mailing fields
    
    Enter the street, city, state, and other mailing address details in the appropriate fields.
    
    Default Address
    
    If selected, when you save, the new address replaces the existing Account Billing Address and Contact Mailing Address on the related records—except for the Mailing Address on any household Contacts that have Do Not Automatically Update selected.
    
    Seasonal Start Day, Seasonal Start Month, Seasonal Start Year
    
    To have the address automatically become the Current Address for the Account and its Contacts on a certain date, select the start day, month, and year. Leave Seasonal Start Year blank to specify that the start date recurs every year.
    
    Seasonal End Day, Seasonal End Month, Seasonal End Year
    
    Enter the day, month, and year that the address is no longer the Current Address for the Account and its Contacts. Leave Seasonal End Year blank to specify that the end date recurs every year.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)
    
    Important Either add seasonal dates to an Address record or select Default Address. Don't do both. If an Address record has both seasonal dates and is marked as the default, then when the seasonal dates end, the same Address record—because it's also the default—continues to be the Current Address on related Contact and Account records.
4. Save your changes.

### Create Additional Addresses for an Existing Administrative Account

Create additional new Addresses for an existing Administrative Account by starting from the Account's related Contact record. Additional addresses created from the Addresses related list on a Contact record are not synchronized with addresses for the Contact's related Account.

1. On the Contact record that requires a new address, click the **Related** tab.
2. In the Addresses related list, click **New**.
3. Complete these fields.
    
    Parent Account
    
    Leave blank.
    
    Parent Contact
    
    EDA automatically populates the Parent Contact with the Contact you started from.
    
    Mailing fields
    
    Enter the street, city, state, and other mailing address details in the appropriate fields.
    
    Default Address
    
    If selected, when you save, the new address replaces the existing Contact Mailing Address on the related record.
    
    Seasonal Start Day, Seasonal Start Month, Seasonal Start Year
    
    To have the address automatically become the Current Address for the Contact on a certain date, select the start day, month, and year. Leave Seasonal Start Year blank to specify that the start date recurs every year.
    
    Seasonal End Day, Seasonal End Month, Seasonal End Year
    
    Enter the day, month, and year that the address is no longer the Current Address for the Contact. Leave Seasonal End Year blank to specify that the end date recurs every year.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)
    
    Important Either add seasonal dates to an Address record or select Default Address. Don't do both. If an Address record has both seasonal dates and is marked as the default, then when the seasonal dates end, the same Address record—because it's also the default—continues to be the Current Address on related Contact and Account records.
4. Save your changes.

### Create Additional Addresses for an Existing Institutional or Organizational Account

Additional addresses created from the Addresses related list on an institutional or organizational Account record are not synchronized with addresses for the Account's Contacts.

1. On the Account record that requires a new address, click the **Related** tab.
2. In the Addresses related list, click **New**.
3. Complete these fields.
    
    Parent Account
    
    EDA automatically populates the Parent Account with the Account you started from.
    
    Parent Contact
    
    Leave blank.
    
    Mailing fields
    
    Enter the street, city, state, and other mailing address details in the appropriate fields.
    
    Default Address
    
    If selected, when you save, the new address replaces the existing Account Billing Address on the related record.
    
    Seasonal Start Day, Seasonal Start Month, Seasonal Start Year
    
    To have the address automatically become the Current Address for the Account on a certain date, select the start day, month, and year. Leave Seasonal Start Year blank to specify that the start date recurs every year.
    
    Seasonal End Day, Seasonal End Month, Seasonal End Year
    
    Enter the day, month, and year that the address is no longer the Current Address for the Account. Leave Seasonal End Year blank to specify that the end date recurs every year.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)
    
    Important Either add seasonal dates to an Address record or select Default Address. Don't do both. If an Address record has both seasonal dates and is marked as the default, then when the seasonal dates end, the same Address record—because it's also the default—continues to be the Current Address on related Contact and Account records.
4. Save your changes.

### Create Additional Addresses for an Existing Contact

Additional addresses created from the Addresses related list on a Contact record are not synchronized with addresses for the Contact's related Account. This behavior applies to all Accounts: Household, Administrative, and all other types.

1. On the Contact record that requires a new address, click the **Related** tab.
2. In the Addresses related list, click **New**.
3. Complete these fields.
    
    Parent Account
    
    Leave blank.
    
    Parent Contact
    
    EDA automatically populates the Parent Contact with the Contact you started from.
    
    Mailing fields
    
    Enter the street, city, state, and other mailing address details in the appropriate fields.
    
    Default Address
    
    If selected, when you save, the new address replaces the existing Contact Mailing Address on the related record.
    
    Seasonal Start Day, Seasonal Start Month, Seasonal Start Year
    
    To have the address automatically become the Current Address for the Contact on a certain date, select the start day, month, and year. Leave Seasonal Start Year blank to specify that the start date recurs every year.
    
    Seasonal End Day, Seasonal End Month, Seasonal End Year
    
    Enter the day, month, and year that the address is no longer the Current Address for the Contact. Leave Seasonal End Year blank to specify that the end date recurs every year.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)
    
    Important Either add seasonal dates to an Address record or select Default Address. Don't do both. If an Address record has both seasonal dates and is marked as the default, then when the seasonal dates end, the same Address record—because it's also the default—continues to be the Current Address on related Contact and Account records.
4. Save your changes.

## Edit Addresses

Update an address record from the Addresses related list for an account or contact.

By default, editing an Address record in any way—even a minor change such as fixing a typo—generates a new Address record with the same relationship or relationships as the original. In other words, if an Address record is related to student Sophia (the Contact) and to Sophia's Household Account, the new Address record is also related to Sophia's Contact and Household Account records.

You can instruct EDA to update an Address record rather than create a new Address record when you make minor changes such as fixing typos. For details, see [Manage Simple Changes to Address Records](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_addresses.htm).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)

Important If you're _not_ using multiple addresses, just edit the address directly on the Contact or Account record. The instructions here apply to editing Address records for Contacts and Accounts with multiple addresses turned on.

### Edit Addresses for Household Accounts

When using multiple addresses with Household Accounts, we recommend always editing the Address record, not the Contact's Mailing Address or the Account's Billing Address, to ensure that changes are synchronized across the Address, Account, and all household Contact records.

1. Navigate to the Account record with an address you want to update.
2. In the Addresses related list, click the action menu for the Address you want to update and select **Edit**.
3. Change the address details as needed.
4. To have your changes take effect immediately, select **Default Address**.
5. Save your changes.

If you selected Default Address, the Account's Billing Address updates with the changes and so does the Contact's Mailing Address for all household Contacts except those that have Do Not Automatically Update selected.

### Edit Addresses for Non-Household Accounts

Edits made to Address records for Administrative, institutional, and organizational Accounts are not synchronized with addresses for the Account's Contacts.

1. Navigate to the Account with an address you want to update.
2. In the Addresses related list, click the action menu for the Address you want to update and select **Edit**.
3. Change the address details as needed.
4. To have your changes take effect immediately on the Billing Address, select **Default Address**.
5. Save your changes.

Edits made to the Billing Address are reflected on the Address record, and vice versa.

### Edit Addresses for Contacts

Edits made to Address records for a Contact with a container Household Account are synchronized with the related Household Account. Edits made to Address records for a Contact under a non-Household Account are not synchronized with the Account.

1. Navigate to the Contact with an address you want to update.
2. In the Addresses related list, click the action menu for the Address you want to update and select **Edit**.
3. Change the address details as needed.
4. To have your changes take effect immediately, select **Default Address**.
5. Save your changes.

Edits made to the Mailing Address are reflected on the Address record, and vice versa. 

If the Contact has a Household Account, the Address record is synchronized with the Account record. And if you selected Default Address, the Contact's Mailing Address is updated on all household Contacts except those that have Do Not Automatically Update selected.

## Mark an Address as Inactive

When someone moves and doesn’t provide an updated address, or when an address shouldn’t receive mail for some other reason, mark the address as inactive.

- For a Household and other types of Account, navigate to the Account with the address that you want to update. In the Addresses related list, click the action menu for the Address and select Edit. Select Inactive and save your changes.
- For a Contact, navigate to the Contact with the address you want to update. In the Addresses related list, click the action menu for the Address and select Edit. Select Inactive and save your changes.