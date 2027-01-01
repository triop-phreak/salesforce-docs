---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8865260877554dace911d220d79783821d67dd1eed6bd1dff93aa1dda64db09d
title: Custom Settings Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_eda_custom_settings_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_eda_custom_settings_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67e43d043cca84ba60213e52c3d5bb274fb71a834f0bf9d22512a0e567d53577
description: This article contains a summary of the EDA Hierarchy Settings in Custom Settings.
products:
  - Education
release: "264"
---
# Custom Settings Reference

This article contains a summary of the EDA Hierarchy Settings in Custom Settings.

- **[Custom Settings Reference](https://help.salesforce.com/s/articleView?id=sfdo.eda_eda_custom_settings_reference.htm&release=264.0.0&type=5)**  
    These settings control EDA behavior for your entire org.

## Custom Settings Reference

These settings control EDA behavior for your entire org.

### EDA Hierarchy Settings

We recommend not modifying the default value from within Custom Settings. Instead, make changes in EDA Settings. In some cases (for example, when functionality that's available in Hierarchy Settings is not yet available in EDA Settings), you might need to change these values in Custom Settings. This table indicates which values you can safely change.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note If you installed EDA before version 1.100, some of the descriptions you'll see in your org have been replaced with the updated descriptions below. You can safely update descriptions and help text directly in custom settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36128e91">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36128e94">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36128e97">Can Admins Specify a Different Default
                  Value?</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Account Processor</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">
                  <p style="margin-bottom:0;">ID of the
                    default record type for Account. For example, if specifying
                    Administrative (the recommended Account model), enter the ID
                    of the Administrative record type for the Account
                    object.</p>
                </td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Multi-Address Accounts</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Record Types of those Accounts that
                  should have multi-addresses enabled.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Accounts to Delete</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The record types of Accounts to be
                  automatically deleted if all their associated Contacts have been
                  deleted.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Admin Account Naming Format</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Stores the default format for Admin
                  Account names.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Admin Other Name Setting</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Stores other info about Admin Account
                  naming format.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Administrative Account Record
                  Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The Account record type used for
                  Administrative Accounts. This setting affects management of
                  Address records and the naming format of Administrative
                  Accounts.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Namespace</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The namespace of the <span id="eda_custom_settings_reference__giftentrymanager"><a name="eda_custom_settings_reference__giftentrymanager"><!-- --></a>Gift Entry
                    Manager</span> managed package.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Affiliation Record Type
                  Enforced</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">If enabled, an error results when users populate a Primary field on Contact
                  with an Account that has a record type mismatch to the record type defined in EDA
                  Settings. The Affiliation record is not created and Primary fields on Contact are
                  not corrected.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Affil End Date Copy from Prog
                  Enroll</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Indicates whether to set the End Date
                  of the Affiliation created with a Program Enrollment. If
                  enabled, set the End Date to the Program Enrollment's End Date.
                  If disabled, don't specify the Affiliation's End Date.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Affil Start Date Copy from Prog
                  Enroll</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Indicates whether to set the Start
                  Date of the Affiliation created with a Program Enrollment. If
                  enabled, set the Start Date to the Program Enrollment's Start
                  Date. If disabled, don't specify the Affiliation's Start
                  Date.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Affil Status When Delete Prog
                  Enroll</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">If the related setting, Affil Delete
                  When Delete Prog Enroll, is disabled, this setting specifies the
                  value to set for the Affiliation's Status, when its related
                  Program Enrollment is deleted.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Affil Delete When Delete Prog
                  Enroll</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Indicates whether to delete an
                  Affiliation when its related Program Enrollment is deleted. If
                  enabled, delete the Affiliation. If disabled, set the
                  Affiliation's status to the value specified in the related
                  setting, Affil Status When Delete Prog Enroll.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Affil Role When Create Prog
                  Enroll</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">If the related setting, Affil Set Role
                  When Create Prog Enroll, is enabled, this setting specifies the
                  value to set for the Role on the Affiliation created with a
                  Program Enrollment.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Affil Set Role When Create Prog
                  Enroll</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Indicates whether to specify a Role
                  for the Affiliation created with a Program Enrollment. If
                  enabled, set the Affiliation's Role to the value specified in
                  the related setting, Affil Role When Create Prog Enroll. If
                  disabled, don't specify a Role.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Affil Status When Create Prog
                  Enroll</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The value set for the Status of an
                  Affiliation record automatically created with a Program
                  Enrollment.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Allow Auto-Created Duplicate
                  Relations</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Auto-created Relationships are
                  deduplicated to prevent duplication of Relationship records
                  between Contacts. Select Allow Auto-Created Duplicate Relations
                  to disable this behavior and allow multiple Relationships of the
                  same type between two Contacts.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Async Error Check Last Run</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The most recent execution date of the
                  Async Job error logger.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Automatic Household Naming</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">If enabled, the Household name is
                  automatically set based on the Household Name Format
                  settings.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Address management support for
                  Contacts</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Enables multi-address functionality
                  for Contacts.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Default Contact Language
                  Fluency</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The Fluency value automatically set on
                  newly created Contact Language records when users set the
                  Primary Language lookup field on a Contact.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Disable Error Handling</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">If selected, the custom error handling
                  framework is disabled.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Disable Preferred Email
                  Enforcement</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">When selected, the requirements for
                  the Preferred Email field on Contact are not enforced.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Enable Course Connections</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">When enabled, allows users to choose
                  the Contact type (Faculty or Student) when creating a Course
                  Connection record. This feature requires default Contact record
                  types to be set for active students and faculty.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Enable Debug</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Select to enable debug statements in
                  managed package code.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Enable New Preferred Phone
                  Sync</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Sync the Preferred Phone field to the
                  Contact's standard Phone field and validate that the value in
                  Preferred Phone exists and has a value.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Error Notification Recipients</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Stores the type of user to send error
                  notifications to.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Faculty Record Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The default Contact record type for
                  Faculty when creating a Course Connection record.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Household Account Naming
                  Format</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Stores the Household Account Naming
                  Format.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Household Addresses Acc Record
                  Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The Account record type used for
                  Household Accounts. This setting affects management of Address
                  records and the naming format of Household Accounts.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Household Other Name Setting</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Stores other info about the Household
                  Account naming format.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Preferred Phone Selection</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Select a desired Preferred Phone when
                  the Preferred Email/Phone Data Cleanup batch job runs.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Prevent &lt;object name&gt;
                  Deletion</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">
                  <p>Prevent the deletion of the named
                    object's records when they have related a certain type of child
                    record. Refer to <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm" target="_blank">Apex
                      Class Descriptions for EDA</a> for details about the
                    child record dependencies of a given object type.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If you enable any of the Prevent
                        Deletion settings in Hierarchy Settings, note the
                        following:<ul>
                          <li>
                            <p>If you
                              disable a TDTM class for an object, the associated
                              Prevent Deletion setting will be disabled even if
                              you try to enable it in Hierarchy
                              Settings.</p>
                          </li>
                          <li>
                            <p>Disable
                              Prevent Deletion-related settings before merging
                              records or deleting duplicate records.</p>
                          </li>
                        </ul>

                      </div>
                    </div>
                  </div>
                </td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Reciprocal Method</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Determines the method used to generate
                  the reciprocal relationship. Either List Setting, which uses
                  custom settings by gender, or Value Inversion, which inverts the
                  type if appropriate ("Parent-Child" to "Child-Parent").</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Relationship Name Field Id</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">This field is currently not used in EDA.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Relationship Name Id Field Id</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">This field is currently not used in EDA.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Simple Address Change Treated as
                  Update</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">When enabled, changes to single
                  Contact or Account address fields are treated as updates to the
                  existing address (for example, no new Address object is
                  created). Also causes white space and case changes to be treated
                  as updates.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Store Errors</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">Enable this feature to store
                  errors.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Student Record Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">The default record type when creating
                  Course Connections for active students.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e91 ">Validate Program Plan for Nested
                  PR</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e94 ">When selected, Plan Requirements can
                  specify either a Program Plan or a parent Plan Requirement, but
                  not both. For example, a Plan Requirement that has a parent Plan
                  Requirement can't also specify a Program Plan, or vice versa. If
                  you specify both a Program Plan and a parent Plan Requirement,
                  an error message will prevent you from saving until only one is
                  selected.</td>

                <td data-label="Can Admins Specify a Different Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36128e97 ">No</td>

              </tr>
            </tbody>
          </table>