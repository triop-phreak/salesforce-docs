---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd1141e375d960f69d8128aff221344245ef69b2eb3bbeb20a15b4d78cac5a5
title: Contact
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57480fc18f08b9a8dd2213c76dee77aa3ee205bcd2cc3b072d9c762936f6538e
description: A Contact represents an individual person.
products:
  - Education
release: "264"
---
# Contact

A Contact represents an individual person.

- **[Sample Uses for Contact](https://help.salesforce.com/s/articleView?id=sfdo.eda_contact.htm&release=264.0.0&type=5)**  
    The Contact object represents the people at the heart of educational institutions. These folks include students, students' family members, faculty, staff, administrators, community members, and so on. Contact is a standard Salesforce object, augmented with education-specific fields and, in the case of K-12 Architecture Kit, record types, to help you develop a 360-degree view of your campus community.
- **[Contact Record Types](https://help.salesforce.com/s/articleView?id=sfdo.eda_contact.htm&release=264.0.0&type=5)**  
    Because a Contact can play multiple roles at once—an alumni of one program, a current student in another program, a tutor, and also a sports team member—we don't provide record types out of the box. Creating custom record types that don’t conflict with each other can be tricky, so in general, we don’t recommend it. If you do create them, make sure they're for Contacts for whom only one record type applies. To track a Contact's roles with various organizational entities, consider creating Affiliation records instead.
- **[Configure Contact](https://help.salesforce.com/s/articleView?id=sfdo.eda_contact.htm&release=264.0.0&type=5)**  
    Set up initial Contact data for your educational institution and learn about the steps required to maintain the data.
- **[Create a Contact Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_contact.htm&release=264.0.0&type=5)**  
    Represent people such as students, family members, staff, and more, by creating Contact records.
- **[Things to Know About Maintaining Contact Data](https://help.salesforce.com/s/articleView?id=sfdo.eda_contact.htm&release=264.0.0&type=5)**  
    Review considerations for how to maintain Contact data for your educational institution.

## Sample Uses for Contact

The Contact object represents the people at the heart of educational institutions. These folks include students, students' family members, faculty, staff, administrators, community members, and so on. Contact is a standard Salesforce object, augmented with education-specific fields and, in the case of K-12 Architecture Kit, record types, to help you develop a 360-degree view of your campus community.

- University—Track who's a financial aid applicant, or who's served in the military.
- K-12—Distinguish student Contacts from faculty or guardian Contacts.
- Any educational institution—Track who has dual citizenship, whose records contain HIPAA-protected information, or who has opted out of FERPA disclosure.

## Contact Record Types

Because a Contact can play multiple roles at once—an alumni of one program, a current student in another program, a tutor, and also a sports team member—we don't provide record types out of the box. Creating custom record types that don’t conflict with each other can be tricky, so in general, we don’t recommend it. If you do create them, make sure they're for Contacts for whom only one record type applies. To track a Contact's roles with various organizational entities, consider creating Affiliation records instead.

## Configure Contact

Set up initial Contact data for your educational institution and learn about the steps required to maintain the data.

- **[Initial Configuration for Contact](https://help.salesforce.com/s/articleView?id=sfdo.eda_contact.htm&release=264.0.0&type=5)**  
    It's essential to understand how to manage Contact data and configure related settings. Review these resources to make sure you have the full picture.
- **[Keep Up with Contact Updates](https://help.salesforce.com/s/articleView?id=sfdo.eda_contact.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.

### Initial Configuration for Contact

It's essential to understand how to manage Contact data and configure related settings. Review these resources to make sure you have the full picture.

- [Configure Contacts' Email Addresses and Phone Numbers](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_email_addresses_for_contacts.htm)
- [Configure Address Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_addresses.htm)
- [Configure Relationships Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_relationships_settings.htm)
- [Configure Affiliations Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_affiliations_settings.htm)
- Various Table-Driven Trigger Management (TDTM) rules control the creation, update, and deletion of Contact records and related records. Review the classes affecting the Contact object in [Apex Class Descriptions for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm).

### Keep Up with Contact Updates

Consider these updates, depending on which version of Education Data Architecture you originally installed.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip As with all objects, verify and customize the security settings, navigation, and layouts for Contact, as needed. Follow the general instructions in [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm), keeping in mind that you're editing settings for a standard object rather than a custom object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10664e300">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10664e303">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-118"><a name="keep_up_contact__ph-1-118"><!-- --></a>1.118</span>

                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">
                  <ul>
                    <li>
                      <p>Add the following fields to your Contact page layouts, as needed.</p>
                      <ul>
                        <li>
                          <p>Disability Status</p>
                        </li>
                        <li>
                          <p>SMS Opt Out</p>
                        </li>
                        <li>
                          <p>Mailing Address Inactive</p>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <p>Create a custom field for Credentialing Identifier and add it to your page layouts, as needed. See <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_model_certifications_and_credentials.htm" target="_blank">Model Certifications and Credentials</a>.</p>
                    </li>
                  </ul>
                  <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_add_custom_picklist_values.htm" target="_blank">Add Custom Fields and Picklist Values</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-110"><a name="keep_up_contact__ph-1-110"><!-- --></a>1.110</span>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">Add the picklist value, Temporary Resident, to the Citizenship Status field on
                  Contact.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-104"><a name="keep_up_contact__ph-1-104"><!-- --></a>1.104</span>

                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">Add the picklist value, Decline to State, to the Gender field.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-101"><a name="keep_up_contact__ph-1-101"><!-- --></a>1.101</span>

                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">
                  <p>Add these Address-related fields to Contact page layouts, as needed: Mailing County and Other County.</p>
                  <p>Add these identification fields, as needed: Former First Name, Former Middle Name, Former Last Name, and Date Deceased.</p>
                  <p style="margin-bottom:0;">Add the Citizenship Status picklist. Possible values include: U.S. Citizen or U.S. National; U.S. Dual Citizen; U.S. Permanent Resident; U.S. Refugee or Asylee; Other (Non-U.S.).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-89"><a name="keep_up_contact__ph-1-89"><!-- --></a>1.89</span>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">Add the picklist values documented in <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_email_addresses_for_contacts.htm" target="_blank">Configure Contacts' Email Addresses and Phone Numbers</a> to the appropriate Contact fields.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-85"><a name="keep_up_contact__ph-1-85"><!-- --></a>1.85</span>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">Add the Term Grades related list to Contact page layouts, as needed and if not preconfigured.</td>

              </tr>

              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <p style="margin-bottom:0;">
                    <span id="keep_up_contact__ph-1-83"><a name="keep_up_contact__ph-1-83"><!-- --></a>1.83</span>
                  </p>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">Add the Behavior Involvements related list to Contact page layouts, as needed.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-78"><a name="keep_up_contact__ph-1-78"><!-- --></a>1.78</span>

                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">
                  <p style="margin-bottom:0;">Add the Attributes related list to Contact page layouts, as needed.&nbsp;</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <p style="margin-bottom:0;">
                    <span id="keep_up_contact__ph-1-72"><a name="keep_up_contact__ph-1-72"><!-- --></a>1.72</span>

                  </p>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">Add the Contact Languages related list to Contact page layouts, as needed.&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-57"><a name="keep_up_contact__ph-1-57"><!-- --></a>1.57</span>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">Update Contact page layouts that show the Program Enrollments related list to also show the Program Plan field.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">1.28</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">
                  <p>We added the Race field to EDA in version 1.28 to manage all ethnicity settings except Not Hispanic or Latino and Hispanic or Latino. If you used the Ethnicity field before then, use the batch job in EDA Settings to copy standard picklist or custom values except Not Hispanic or Latino and Hispanic or Latino from the legacy Ethnicity field to the Race field. </p>
                  <p>Before running the batch job:</p>
                  <ul>
                    <li>Add <kbd>Not Hispanic or Latino</kbd> as a picklist value to the Ethnicity field.</li>
                    <li>Add <kbd>Hispanic or Latino</kbd> as a picklist value to the Ethnicity field.</li>
                  </ul>
                  <p>After running the batch job:
                  </p>
                  <ul>
                    <li>If your org had custom picklist values for the Ethnicity field, copy them to the Race field.</li>
                    <li>Remove all picklist values from the Ethnicity field except for Hispanic or Latino and Not Hispanic or Latino. We recommend that you replace each removed value with a value from Race, rather than deleting them outright from existing records. </li>
                    <li>If reports or formula fields reference the values in the Ethnicity field, update them.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e300 ">
                  <span id="keep_up_contact__ph-1-14"><a name="keep_up_contact__ph-1-14"><!-- --></a>1.14</span>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e303 ">After enabling multi-addresses for Contacts, add the Addresses related list to the HEDA Contact layout.</td>

              </tr>
            </tbody>
          </table>

## Create a Contact Record

Represent people such as students, family members, staff, and more, by creating Contact records.

1. Click the Contacts tab and click **New**. If you don't see the Contacts tab, from the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/app_launcher_grey.png)), find and select Contacts, and click **New**.
2. Enter relevant details, including Social Security Number, phone numbers, emails, addresses, chosen full name, and so on.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)
    
    Important Pay close attention to the Account Name field. Depending on the type of Contact you're creating, sometimes you fill it in and sometimes you leave it blank so that Education Data Architecture can automatically create the container Account record for you when the Contact record is saved.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:20%">
                <col style="width:40%">
                <col style="width:40%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10664e578">Default Account Model</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10664e580">Type of New Contact</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10664e582">How to Handle the Account Name Field</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Default Account Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e578 ">Administrative Account</td>
                  <td data-label="Type of New Contact" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e580 ">A student or anyone requiring a container Administrative Account (for some institutions, applies to faculty, staff, and administrators)</td>
                  <td data-label="How to Handle the Account Name Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e582 ">
                    <p style="margin-bottom:0;">Leave it blank.</p>
                  </td>
                </tr>
                <tr class="">
                  <td data-label="Default Account Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e578 ">Household Account</td>
                  <td data-label="Type of New Contact" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e580 ">A student or anyone requiring a container Household Account (such as another household member)</td>
                  <td data-label="How to Handle the Account Name Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e582 ">
                    <p style="margin-bottom:0;">Leave it blank unless the household has an existing Account record. If the household Account was created with a previously created Contact record, start typing the Account name in the field, then select it when you see it suggested.</p>
                  </td>
                </tr>
                <tr class="">
                  <td data-label="Default Account Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e578 ">Either Administrative or Household Account</td>
                  <td data-label="Type of New Contact" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e580 ">Anyone not requiring a container Account, such as faculty, staff, and administrators employed by the institution (if not using container Accounts for these types of Contacts) or a community member who's part of a business or organization</td>
                  <td data-label="How to Handle the Account Name Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e582 ">
                    <p>Don't leave it blank. Start typing the related Account name in the field (such as the educational institution, a department, a campus organization, and so on), then select it when you see it suggested.</p>
                    <p style="margin-bottom:0;">If the Account record doesn't exist yet, create it and specify it as the Account Name.</p>
                  </td>
                </tr>
                <tr class="">
                  <td data-label="Default Account Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e578 ">Either Administrative or Household Account</td>
                  <td data-label="Type of New Contact" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e580 ">Anyone requiring a different container Account type than the default account model</td>
                  <td data-label="How to Handle the Account Name Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10664e582 ">
                    <p style="margin-bottom:0;">Don't leave it blank. If a container Account record of the required type doesn't already exist, create it and specify it as the Account Name.</p>
                  </td>
                </tr>
              </tbody>
            </table>
3. When you're finished, click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note If you've created a Contact that has a container Administrative Account and you want to also track their membership in a household, you can't use a container Household Account but you can use an Affiliation. From the student's Contact record, in the Affiliated Accounts related list, create an Affiliation record to relate the Contact to the household's Account record. See [Create an Affiliation Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5 "Capture how learners relate to your educational institution by creating Affiliation records.").

## Things to Know About Maintaining Contact Data

Review considerations for how to maintain Contact data for your educational institution.

Account and Contact data are tightly coupled. Updating data for a Contact that has a container Account, such as recording a name change or change of household, can trigger automatic changes to the name of the Contact's container Account. The specifics depend on your org's configuration. For details, see [Customize Administrative and Household Account Names](https://help.salesforce.com/s/articleview?id=sfdo.eda_custom_admin_and_hh_account_names.htm).