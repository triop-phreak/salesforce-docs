---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec2694edf807a6bbf2b0899342f5cc08b8a8836bde50973e28813bae0ae5a5d4
title: Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba45ce8464ad89514a3e7fadd36c5f6466c0e845485125d00ae366c13713a3e5
description: Relationship represents a connection between two Contacts.
products:
  - Education
release: "264"
---
# Relationship

Relationship represents a connection between two Contacts.

- **[Sample Uses for Relationship](https://help.salesforce.com/s/articleView?id=sfdo.eda_relationship.htm&release=264.0.0&type=5)**  
    The Relationship object represents Contact-to-Contact relationships. Relationship records are essential for keeping track of who's who, on or off campus, both in the present and in the past.
- **[Configure Relationship](https://help.salesforce.com/s/articleView?id=sfdo.eda_relationship.htm&release=264.0.0&type=5)**  
    Set up initial Relationship data for your educational institution and learn about the required steps with each Salesforce update.
- **[Create a Relationship Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_relationship.htm&release=264.0.0&type=5)**  
    Capture connections between Contacts by creating Relationship records.
- **[View Contacts' Relationship Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_relationship.htm&release=264.0.0&type=5)**  
    After a Contact's newly created Relationship record is saved, we can view the Contact's record to see the Related Contact in the Relationships related list. In this example, we see on Rajesh Mukerjee's Contact record his relationship with his wife, identified by Relationship record R-000090.

## Sample Uses for Relationship

The Relationship object represents Contact-to-Contact relationships. Relationship records are essential for keeping track of who's who, on or off campus, both in the present and in the past.

- Any educational institution—Track students' immediate and extended family relationships, emergency contacts, friendships, and others within their personal networks. Track their school-based relationships, such as those with advisors or counselors, tutors, and coaches. Track instructors' relationships with other instructors, staff members, administrators, community members, and so on.

- K-12—Track whether a Contact is allowed to receive information protected by HIPAA, FERPA, or other privacy laws, regulations, and policies.

## Configure Relationship

Set up initial Relationship data for your educational institution and learn about the required steps with each Salesforce update.

- **[Initial Configuration for Relationship](https://help.salesforce.com/s/articleView?id=sfdo.eda_relationship.htm&release=264.0.0&type=5)**  
    Enabling the use of Relationships requires setting up Reciprocal Relationships to manage the two-sided nature of data about Contacts' relationships with each other. The Reciprocal Relationships feature comes preconfigured with default settings, but it's common for institutions to customize them to track different Contacts' roles in Relationships, or to use a different reciprocal method.
- **[Keep Up with Relationship Updates](https://help.salesforce.com/s/articleView?id=sfdo.eda_relationship.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.

### Initial Configuration for Relationship

Enabling the use of Relationships requires setting up Reciprocal Relationships to manage the two-sided nature of data about Contacts' relationships with each other. The Reciprocal Relationships feature comes preconfigured with default settings, but it's common for institutions to customize them to track different Contacts' roles in Relationships, or to use a different reciprocal method.

It's essential to understand how to manage Relationship data and configure related settings. Review these resources to make sure you have the full picture.

- [Configure Relationships Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_relationships_settings.htm)
- Various Table-Driven Trigger Management (TDTM) rules control the creation, update, and deletion of Relationship records and related records. Review the classes affecting the Relationship object in [Apex Class Descriptions for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm).

### Keep Up with Relationship Updates

Consider these updates, depending on which version of Education Data Architecture you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38668e236">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38668e239">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d38668e236 ">1.111</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d38668e239 ">
                  <p>In the existing Husband and Wife reciprocal settings, change <kbd>Spouse</kbd> to <kbd>Partner</kbd>.</p>
                  <ul>
                    <li>
                      <p>Create a Partner reciprocal setting. Specify these values.
                      </p>
                      <ul>
                        <li>
                          <p>Name—<kbd>Partner</kbd>
                          </p>
                        </li>

                        <li>
                          <p>Female—<kbd>Wife</kbd>
                          </p>
                        </li>

                        <li>
                          <p>Male—<kbd>Husband</kbd>
                          </p>
                        </li>

                        <li>
                          <p>Neutral—<kbd>Partner</kbd>
                          </p>
                        </li>

                        <li>
                          <p>Active—Selected</p>
                        </li>

                      </ul>


                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> These updates are required to avoid Settings Health Check reporting errors for a missing Partner value. For details about editing reciprocal settings, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_relationships_settings.htm" target="_blank">Configure Relationship Settings</a>.</div>
                        </div>
                      </div>

                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d38668e236 ">
                  <p style="margin-bottom:0;">
                    <span id="keep_up_relationship__ph-1-104"><a name="keep_up_relationship__ph-1-104"><!-- --></a>1.104</span>

                  </p>
                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d38668e239 ">Add these picklist values to the Type field, as needed: Guardian, Dependent, Stepfather, Stepmother, Stepparent, Stepdaughter, Stepson, Stepchild, Foster Parent, Foster Daughter, Foster Son, Foster Child.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d38668e236 ">
                  <span id="keep_up_relationship__ph-1655"><a name="keep_up_relationship__ph-1655"><!-- --></a>1.109</span>

                </td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d38668e239 ">
                  <p>Add these picklist values to the Type field, as needed: Parent's Sibling; Niece; Nephew; Sibling's Child.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This update is required to avoid Settings Health Check reporting errors for not finding these values.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>

## Create a Relationship Record

Capture connections between Contacts by creating Relationship records.

1. From the Contact record that you're creating the Relationship from, click **New** in the Relationships related list.
2. Enter relevant details, noting these fields in particular. 
    
    - Contact—Filled in automatically with the name of the Contact whose record you started from.
    - Related Contact—Start typing the name of the person who has a relationship to the Contact, and select it if you see it suggested. If the Contact doesn't exist yet, click **New Contact** to create their record now.
    - Type—The kind of relationship, as described from the Related Contact's point of view. It can help to think of completing the sentence, <Related Contact> is the <Type> of <Contact>. In this example, Samrita Mukerjee is Rajesh Mukerjee's wife.
        
        ![Creating a new Relationship record from the Contact record of Rajesh Mukerjee, to reflect his relationship with Related Contact, Samrita Mukerjee, and specifying in the Type field that she is Rajesh's Wife.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/relationship_new_record_mukerjees.png)
    - Status—Current or Former.
3. Click **Save**.

## View Contacts' Relationship Records

After a Contact's newly created Relationship record is saved, we can view the Contact's record to see the Related Contact in the Relationships related list. In this example, we see on Rajesh Mukerjee's Contact record his relationship with his wife, identified by Relationship record R-000090.

![The Relationships related list on Rajesh Mukerjee's Contact record shows his wife, Samrita Mukerjee, as a Related Contact.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/contact_record_relationship_related_contact_wife.png)

The Reciprocal Relationship is created automatically when the Relationship record is saved. We can view the Contact record of the Related Contact to see the Relationship represented in the other direction. In this example, we see on Samrita's Contact record, in the Relationships related list, that Rajesh is her husband, identified by a different Relationship record R-000091. 

![The Relationships related list on Samrita Mukerjee's Contact record shows her husband, Rajesh Mukerjee, as a Related Contact.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/contact_record_relationship_related_contact_husband.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note EDA K-12 Architecture Kit doesn't come with a visualization tool for viewing Relationships (such as the Relationships Viewer in our sister product, Nonprofit Success Pack).