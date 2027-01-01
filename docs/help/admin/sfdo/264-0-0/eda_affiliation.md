---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71068e0f025a34745af27a6f90a47d6a17351699e6cbc605a735c53267b3d1b6
title: Affiliation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_affiliation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c16c7aa18081d7feff2f67e0d263e4f0a30901ada49d103549afb0b2f85734f
description: Affiliation represents an affiliation between a Contact and an Account.
products:
  - Education
release: "264"
---
# Affiliation

Affiliation represents an affiliation between a Contact and an Account.

- **[Sample Uses for Affiliation](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    The Affiliation object represents Contact-to-Account affiliations, which means that Affiliation records relate individual Contacts to Account entities. Affiliations are essential for tracking involvement in activities and organizations, on or off campus, both in the present and in the past.
- **[Sample Uses for Affiliation](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    The Affiliation object represents Contact-to-Account affiliations, which means that Affiliation records relate individual Contacts to Account entities. Affiliations are essential for tracking involvement in activities and organizations, on or off campus, both in the present and in the past.
- **[Configure Affiliation](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    Set up Affiliation data for your educational institution and learn about the steps required to maintain the data.
- **[Create an Affiliation Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    Capture how learners relate to your educational institution by creating Affiliation records.
- **[View a Contact's Affiliations](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    On a Contact record, look in the Affiliated Accounts related list to see Affiliations.
- **[View a Contact's Primary Affiliations](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    On a Contact record, look in the Primary Affiliations section to see the special subset of Affiliations that are considered primary. Primary Affiliations are organized by record type—Primary Academic Program, Primary Department, Primary Business Organization, and so on. The exact fields and layout depend on your org's configuration.

## Sample Uses for Affiliation

The Affiliation object represents Contact-to-Account affiliations, which means that Affiliation records relate individual Contacts to Account entities. Affiliations are essential for tracking involvement in activities and organizations, on or off campus, both in the present and in the past.

- University—Track students' Affiliations with an Academic Program Account like B.S. in Biology or to a Sports Organization Account like Women’s Soccer Team. Track faculty Affiliations with a University Department like the Biology Department.
- K-12—Track students' Affiliations with an Academic Program like After-School Care or Extracurricular Activities. Track teachers', staff members', and administrators' Affiliations with an Educational Institution Account, such as a school district or a school.
- Any educational institution—When a Contact has more than a single Affiliation per record type, you can have one, and only one, _Primary Affiliation_ to represent a Contact's special connection to a specific organization. For example, a Primary Affiliation can connect a student to the department of her major.

At this time, an Affiliation can't be used to relate an Account to another Account.

## Sample Uses for Affiliation

The Affiliation object represents Contact-to-Account affiliations, which means that Affiliation records relate individual Contacts to Account entities. Affiliations are essential for tracking involvement in activities and organizations, on or off campus, both in the present and in the past.

- University—Track students' Affiliations with an Academic Program Account like B.S. in Biology or to a Sports Organization Account like Women’s Soccer Team. Track faculty Affiliations with a University Department like the Biology Department.
- K-12—Track students' Affiliations with an Academic Program like After-School Care or Extracurricular Activities. Track teachers', staff members', and administrators' Affiliations with an Educational Institution Account, such as a school district or a school.
- Any educational institution—When a Contact has more than a single Affiliation per record type, you can have one, and only one, _Primary Affiliation_ to represent a Contact's special connection to a specific organization. For example, a Primary Affiliation can connect a student to the department of her major.

At this time, an Affiliation can't be used to relate an Account to another Account.

- **[Affiliated Account](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    We sometimes refer to the Account side of the Contact-to-Account relationship as an affiliated Account.

### Affiliated Account

We sometimes refer to the Account side of the Contact-to-Account relationship as an affiliated Account.

This term helps us distinguish between two types of Accounts:

- Accounts that have Contacts affiliated with them, such as an educational institution, sports organization, or business organization.
- Container Accounts that have Contacts related to them, such as an administrative or household Account.

For more information, see [Account](https://help.salesforce.com/s/articleview?id=sfdo.eda_account.htm).

## Configure Affiliation

Set up Affiliation data for your educational institution and learn about the steps required to maintain the data.

- **[Initial Configuration for Affiliation](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    While the Affiliation object itself comes preconfigured and doesn't require additional configuration beyond your own preferred customizations, it's essential to understand how to manage Affiliation data and configure related settings. Review these resources to make sure you have the full picture.
- **[Keep Up with Affiliation Updates](https://help.salesforce.com/s/articleView?id=sfdo.eda_affiliation.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.

### Initial Configuration for Affiliation

While the Affiliation object itself comes preconfigured and doesn't require additional configuration beyond your own preferred customizations, it's essential to understand how to manage Affiliation data and configure related settings. Review these resources to make sure you have the full picture.

- [Configure Affiliation Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_affiliations_settings.htm)
- [Apex Class Descriptions for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm)
- [Prevent Affiliation Mapping Errors](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_affiliations_settings.htm&release=264.0.0&type=5 "Affiliation mappings and Table Driven Trigger Management (TDTM) automation help keep data in Contacts' Primary Affiliation fields up-to-date. However, without additional configuration, it's possible for users to create erroneous Primary Affiliation data on Contact records. To guard against an Account record type without an Affiliation mapping, enforce record type validation.")

### Keep Up with Affiliation Updates

Consider these updates, depending on which version of Education Data Architecture you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27025e365">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27025e368">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e365 ">
                  <span id="keep_up_with_affiliation_updates__ph-1-119"><a name="keep_up_with_affiliation_updates__ph-1-119"><!-- --></a>1.119</span>

                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e368 ">
                  <p>You can't edit Accounts if Record Type
                    Validation is enabled and your language isn't set to English. To
                    edit Accounts, choose an option.</p>
                  <ul>
                    <li>
                      <p>Remove your existing Affiliation
                        mappings and add them back as new mappings.</p>
                    </li>
                    <li>
                      <p>Disable Record Type Validation in
                        EDA Settings. For details, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_affiliations_settings.htm" target="_blank">Configure Affiliation Settings
                          Errors</a>.</p>
                    </li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Create an Affiliation Record

Capture how learners relate to your educational institution by creating Affiliation records.

1. From the Contact record that you're creating an Affiliation record from, click **New** in the Affiliated Accounts related list.
    
    In this example, Lucy Snow's Contact record is the starting point for creating an Affiliation with the Department of English, the academic department that administers Lucy's major.
    
    ![On Lucy Snow's Contact record, click New in the Affiliated Accounts related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/contact_record_affil_accts_related_list_new.png)
2. Enter relevant details, noting these fields in particular.
    
    - Organization—Start typing the name of the affiliated Account (Department of English in our example), then select it if you see it suggested. If the Account record doesn't exist yet, click **New Account** to create it now.
    - Primary—If the Affiliation deserves a primary designation, select the Primary field.
        
        In our example, this departmental Affiliation represents Lucy majoring in English, and the Account record for the Department of English has a University Department record type. Consider these scenarios when deciding whether to select the Primary field.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col style="width:50%">
                    <col style="width:50%">
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27025e481">Scenario</th>
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27025e484">Primary Designation for the Departmental Affiliation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e481 ">Lucy is majoring in English (single course of study)</td>

                      <td data-label="Primary Designation for the Departmental Affiliation" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e484 ">When creating the Department of English as an affiliated Account record, select Primary.</td>

                    </tr>
                    <tr class="">
                      <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e481 ">Lucy is majoring in English and minoring in Biology</td>

                      <td data-label="Primary Designation for the Departmental Affiliation" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e484 ">You've created the Department of English affiliated Account record and marked it Primary. When creating the Department of Biology as an affiliated Account (a separate Account record), don't select Primary.</td>

                    </tr>
                    <tr class="">
                      <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e481 ">Lucy changes her major from English to Biology</td>

                      <td data-label="Primary Designation for the Departmental Affiliation" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e484 ">Edit the affiliated Account record for the Department of Biology and mark it Primary. Doing so automatically updates the Department of English affiliated Account record to remove its primary designation.</td>

                    </tr>
                    <tr class="">
                      <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e481 ">Lucy is double majoring in English and Biology</td>

                      <td data-label="Primary Designation for the Departmental Affiliation" class="slds-cell-wrap" style="vertical-align:top;" headers="d27025e484 ">
                        <p>When creating the affiliated Account records for each major department, decide which one to treat as primary, because a Contact can have only one Primary Affiliated Account. You can pick only one for each affiliated Account record type, whether University Department, Academic Program, Education Institution, and so on. </p>
                        <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                          <div class="slds-media slds-media_responsive">
                            <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png" alt="Tip"></span></div>
                            <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> You can, however, see Lucy's multiple Program Enrollment records indicating that she’s pursuing multiple courses of study. The Program Enrollment records are typically created or updated automatically along with Academic Program records.</div>
                          </div>
                        </div>
                      </td>

                    </tr>
                  </tbody>
                </table>
3. Click **Save**.

As you can see from this departmental Affiliation example, creating and editing Affiliation records can trigger automatic updates to other Affiliation records. Creating, editing, and deleting Program Enrollment records can also trigger automatic updates to Affiliation records, and vice versa. The specifics depend on your org's configuration.

## View a Contact's Affiliations

On a Contact record, look in the Affiliated Accounts related list to see Affiliations.

For details, including an indication of which ones are Primary Affiliations, click **View All** to go to the list view (or click the Affiliated Accounts related list heading).

![On a Contact record, the Affiliated Accounts related list shows affiliated Account records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/affiliated-accounts.png)

## View a Contact's Primary Affiliations

On a Contact record, look in the Primary Affiliations section to see the special subset of Affiliations that are considered primary. Primary Affiliations are organized by record type—Primary Academic Program, Primary Department, Primary Business Organization, and so on. The exact fields and layout depend on your org's configuration.

![On a Contact record, the Primary Affiliations section shows the Affiliations that are considered primary.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/contact_record_affil_primary.png)