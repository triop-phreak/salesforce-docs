---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d4b29ee5e8f1d8b8633236aacc8b923b765b82d339e8c993958562d881f198c
title: Configure Contacts' Email Addresses and Phone Numbers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_configure_email_addresses_for_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_email_addresses_for_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53403ff6f511706c9119cf11ba5bf9a233e03ec780929d610716b4f2c8f45ce4
description: Manage email and phone settings for Contacts in EDA.
products:
  - Education
release: "264"
---
# Configure Contacts' Email Addresses and Phone Numbers

Manage email and phone settings for Contacts in EDA.

- **[Email Address and Phone Fields—Preconfigured and Custom Options](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_email_addresses_for_contacts.htm&release=264.0.0&type=5)**  
    EDA provides preconfigured email fields and phone fields to track a Contact's email addresses and phone numbers.
- **[How Email and Phone Fields Interact with Standard Contact Fields](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_email_addresses_for_contacts.htm&release=264.0.0&type=5)**  
    Because the standard Education Data Architecture email and phone fields give you finely grained control over managing Contacts' data, the standard Email and Phone fields don't show on Education Data Architecture page layouts.
- **[Configure Preferred Email and Phone Settings](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_email_addresses_for_contacts.htm&release=264.0.0&type=5)**  
    By default, all Contacts must have a Preferred Email and Preferred Phone, but you can change the defaults in EDA Settings from Contact Information under People and Groups.
- **[Configure Translation for Preferred Phone or Preferred Email Picklist Values](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_email_addresses_for_contacts.htm&release=264.0.0&type=5)**  
    If you started using EDA with version 1.89 or later, and Preferred Phone and Preferred Email are enabled in your org, and your Contact page layouts use only the preconfigured Phone and Email fields, then no changes are needed to translate Preferred Phone and Preferred Email picklist values in the languages supported by EDA.

## Email Address and Phone Fields—Preconfigured and Custom Options

EDA provides preconfigured email fields and phone fields to track a Contact's email addresses and phone numbers.

- Email fields
    
    - University Email
    - Work Email
    - Alternate Email
    - Preferred Email—Designates which field is the Contact's preferred address for communications
- Phone fields
    
    - Home Phone
    - Work Phone
    - Mobile
    - Other Phone
    - Preferred Phone—Designates which field is the Contact's preferred phone number for communications

If you need to track additional data, you can augment these fields with your own custom fields by adding your custom field's Field Label to the Preferred Email field or Preferred Phone field as a picklist value. Also make sure that the picklist value's label and API name match exactly. Any mismatches can cause errors when saving a custom email or phone as the Contact's Preferred Email or Preferred Phone.

![Field Label of Personal Email custom email field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/email_addr_contacts_field_label.png)

![Personal Email field added as picklist value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/email_addr_contacts_values.png)

For more information about creating custom fields and picklist values. See [Add Custom Fields and Picklist Values](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_basics.htm&release=264.0.0&type=5 "Sometimes, you might want to add another option to an existing field.").

## How Email and Phone Fields Interact with Standard Contact Fields

Because the standard Education Data Architecture email and phone fields give you finely grained control over managing Contacts' data, the standard Email and Phone fields don't show on Education Data Architecture page layouts.

Just because they're hidden, though, doesn't mean that they're not important. You might be using those fields, and the Salesforce platform still relies on them for emailing or calling Contacts. When you install Education Data Architecture, here's how we keep all the email addresses and phone numbers in sync.

- If a Contact's standard Email or Phone field has a value and custom fields (if any) don't have values, Education Data Architecture copies the value from the standard field to the Alternate field and sets the Preferred Email to Alternate or sets the Preferred Phone to Other.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)
    
    Note If you've overridden the label of the Alternate email field in the Translation Workbench (for example, changed it to Personal Email), make sure that you also update its corresponding picklist value in the Preferred Email field on Contact. Remember to update both the picklist value label (Personal Email) and the API name (Personal Email) for your newly named Personal Email field, and make sure they match exactly.
- If a Contact's standard Email or Phone field has a value and one or more custom email or phone fields also have values, Education Data Architecture sets the Preferred Email or Preferred Phone field to the standard setting.
- If a Contact's standard Phone field has no value and one or more custom phone fields _do_ have values, you can select a field for Preferred Phone. In EDA Settings, under **People and Groups** | **Contact Information**, select a value from the Default Preferred Phone picklist.
- If a Contact has a single email or phone value in a field other than standard Email or standard Phone, Education Data Architecture sets that field as the Preferred Email or Preferred Phone and copies the value to the standard field.
- If a Contact's standard Email or Phone field is blank and other email or phone fields are also blank, Education Data Architecture leaves Email or Phone blank. Whenever you add one or more email addresses or phone numbers to a Contact, the Preferred field is required—you must select one of the fields (preconfigured or custom) that has a value. Education Data Architecture then takes your selected Preferred Email or Preferred Phone and copies it to the standard field.

For information about the preconfigured phone fields and other settings, see [Configure Preferred Email and Phone Settings](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_email_addresses_for_contacts.htm&release=264.0.0&type=5 "By default, all Contacts must have a Preferred Email and Preferred Phone, but you can change the defaults in EDA Settings from Contact Information under People and Groups.").

## Configure Preferred Email and Phone Settings

By default, all Contacts must have a Preferred Email and Preferred Phone, but you can change the defaults in EDA Settings from Contact Information under People and Groups.

### Enable Preferred Email or Preferred Phone for the First Time

If your org doesn't currently require Contacts to have a Preferred Email or Preferred Phone and you start requiring them, after enabling the requirement, run the Preferred Email and Preferred Phone Apex job from System Tools under System in EDA Settings. The job:

- Ensures that a standard or custom email address or phone number is set as a Contact's Preferred value.
- Ensures that when a Contact has only standard Email Address or Phone Number records, those values are copied to the Alternate email or Other phone field and the Preferred Email is set to Alternate or the Preferred Phone is set to Other.

This Apex job works only if:

- Enhanced Preferred Phone Functionality is selected
- Require Preferred Phone is not selected
- The CON\_PreferredPhone\_TDTM trigger handler is enabled

### Update Preferred Email and Phone Field Names and Picklist Values

If you started using Education Data Architecture before version 1.89 and Preferred Phone and Preferred Email are enabled in your org, your preconfigured Preferred Email and Preferred Phone picklist values won't match the updated versions. In this case, if you want to match your pre-1.89 field labels to the updated versions (for example, to fix failing unit tests or to use translations), add these new picklist values to the Preferred Phone and Preferred Email fields on Contact. If you're not sure which version of Education Data Architecture you started with, see [Find the Release Version](https://help.salesforce.com/s/articleview?id=sfdo.eda_find_the_release_version.htm).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Pre-<span id="configure_preferred_email_settings__guid-5183ee8e-fba0-4813-b1a7-2e3d6e37a6d9"><a name="configure_preferred_email_settings__guid-5183ee8e-fba0-4813-b1a7-2e3d6e37a6d9"></a>1.89</span> Preferred Phone Picklist Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>New Picklist Name</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Home</td><td class="slds-cell-wrap" style="vertical-align:top;">Home Phone</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work</td><td class="slds-cell-wrap" style="vertical-align:top;">Work Phone</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Mobile</td><td class="slds-cell-wrap" style="vertical-align:top;">Mobile Phone</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Other</td><td class="slds-cell-wrap" style="vertical-align:top;">Other Phone</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong>Pre-<span id="configure_preferred_email_settings__guid-8284d14d-9186-4a69-abe6-775e4c0cb0e8"><a name="configure_preferred_email_settings__guid-8284d14d-9186-4a69-abe6-775e4c0cb0e8"><!-- --></a>1.89</span>

                      Preferred Email Picklist Name</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong>New Picklist Name</strong>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">University</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">University Email</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Work</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Work Email</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Alternate</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Alternate Email</td>

              </tr>
            </tbody>
          </table>

See [Add Custom Fields and Picklist Values](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_basics.htm&release=264.0.0&type=5 "Sometimes, you might want to add another option to an existing field.").

### Change Default Syncing Rules

If the default syncing rules aren't compatible with your existing integrations or other business processes, you can change them from Contact Information under People and Groups in EDA Settings.

With the initial release of the Preferred Phone functionality in EDA version 1.82, we also introduced the CON\_PreferredPhone\_TDTM trigger handler, which ensures that the value in the Preferred Phone field is always synced to the standard Phone field. CON\_PreferredPhone\_TDTM is enabled by default.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip To preserve the values stored in a Contact's standard fields, enable field history tracking for Contacts and specify tracking for those fields.

- To use the Enhanced Preferred Phone Functionality to validate that the field selected for Default Preferred Phone has a value, but to remove the requirement for a Contact to have a Preferred Phone, turn on Enhanced Preferred Phone Functionality and turn off Require Preferred Phone.
- To choose which Phone field syncs with Preferred Phone when the standard Phone field has no value or when more than one Phone field has values, choose from the Default Preferred Phone picklist.

While you can manage the Preferred Phone functionality by disabling this trigger handler, we strongly recommend that you manage Preferred Phone from EDA Settings, instead. Using the Enhanced Preferred Phone Functionality setting ensures that the trigger handler receives future updates, which won't happen if you specify that the trigger handler is user managed.

## Configure Translation for Preferred Phone or Preferred Email Picklist Values

If you started using EDA with version 1.89 or later, and Preferred Phone and Preferred Email are enabled in your org, and your Contact page layouts use only the preconfigured Phone and Email fields, then no changes are needed to translate Preferred Phone and Preferred Email picklist values in the languages supported by EDA.

However, if either of the following conditions exist, make the following changes to translate Preferred Phone and Preferred Email picklist values correctly.

- If you started using EDA before version 1.89 and Preferred Phone and Preferred Email are enabled in your org, update your Preferred Phone and Preferred Email fields and picklist values as described in [Update Preferred Email and Phone Field Names and Picklist Values](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_email_addresses_for_contacts.htm&release=264.0.0&type=5), then configure translation as follows.
- Regardless of when you started using EDA, if Preferred Phone and Preferred Email are enabled in your org and your Contact page layouts use any fields other than the preconfigured fields (you use custom fields or fields that aren't listed in [Configure Contacts' Email Addresses and Phone Numbers](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_email_addresses_for_contacts.htm) ), configure translation for Preferred Phone and Preferred Email picklist values as follows.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/setup.png), then click **Setup**.
2. Search for then select **Translation Workbench | Translation Language Settings** and ensure the chosen language is active. If you need to add a language, do so now.
3. In Translation Workbench, select **Translate**.
    
    1. Specify the Language you're translating to (in our example, Spanish).
    2. From Setup Component, select **Picklist Value**.
    3. From Object, specify **Contact**.
4. From the page layout that contains the non-standard field in the language to be translated to (in our example, Spanish), copy the label of the field (Teléfono del ayudante).
5. In Translation Workbench, under Picklist Value Label Translation, paste the label of the field and click **Save**.
    
    ![Paste translated field label from UI](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/translate-picklist.jpg)
6. If you created new fields and picklist values as described in [Update Preferred Email and Phone Field Names and Picklist Values](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_email_addresses_for_contacts.htm&release=264.0.0&type=5), repeat these steps for each new field you created.

### See Also:

- [EDA and Translation](https://help.salesforce.com/s/articleview?id=sfdo.eda_eda_and_translation.htm)
- [Find the Release Version](https://help.salesforce.com/s/articleview?id=sfdo.eda_find_the_release_version.htm)