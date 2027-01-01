---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85238e26a7bcffe5de6e5d86bdc3ecba6a541b1fdd9d862b552f89961be9196c
title: Capture Gender-Related Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_gender_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_gender_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c313afd8d2b099fce911536deaa305dc3f0e1e458b7d2da771e02f235e5aecf
description: Set up the Gender Identity and Pronouns fields on the Lead, Contact, and Person Account objects to record gender-related data. And, add nonbinary honorifics like Mx. to the Salutation picklist value list to keep the data in sync. You can customize aspects of these fields to suit the unique needs of your company.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Capture Gender-Related Data

Set up the Gender Identity and Pronouns fields on the Lead, Contact, and Person Account objects to record gender-related data. And, add nonbinary honorifics like Mx. to the Salutation picklist value list to keep the data in sync. You can customize aspects of these fields to suit the unique needs of your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89690e60">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89690e60 ">To customize standard fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89690e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Review your data classification settings and assess legal and privacy considerations before collecting and storing gender-related data.

1. From the object management settings for the object, go to Fields and Relationships. Next, click the name of the field you want to set up.
2. Customize the Data Sensitivity Level field, Compliance Categorization field, and Help Text field.
3. Add or edit picklist values.
4. Add the fields to page layouts.
5. Set the field level security.

#### See Also

- [Considerations and Guidelines for Capturing Gender-Related Data](https://help.salesforce.com/s/articleView?id=platform.fields_gender_considerations.htm&release=264.0.0&type=5 "Capturing demographic information boosts data quality, builds trust, and lets you personalize offerings to retain and attract new customers. But release of gender information could result in safety concerns for individuals or liability issues for your company. It’s important to classify your data correctly so that you can protect it.")
- [Customize Standard Fields](https://help.salesforce.com/s/articleView?id=platform.customize_stdfields.htm&release=264.0.0&type=5 "You can customize several aspects of standard fields, such as the values in picklists, the format for auto-number fields, tracking field history, lookup filters on relationship fields, and field-level help.")
- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&release=264.0.0&type=5 "Add new values or rename existing values in a custom picklist from the fields area of an object. If the picklist uses a global picklist value set, you can change its values only by editing the global value set. Your changes affect all picklists that inherit their values from that global value set.")
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&release=264.0.0&type=5 "Page layouts control the layout and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on object record pages. They also help determine which fields are visible, read only, and required. Use page layouts to customize the content of record pages for your users.")
- [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)