---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5d06cb3be190288b022a33a7145286d4f82a63489360cb9f57346130f5de8d2
title: Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3be1b6b4fa4a231b12fcf86e53359f899513660857957c87d447602612ce60a0
description: Attribute represents characteristics that apply to individual students and credentials earned by students and faculty (or other Contacts).
products:
  - Education
release: "264"
---
# Attributes

Attribute represents characteristics that apply to individual students and credentials earned by students and faculty (or other Contacts).

- **[Sample Uses for Attribute](https://help.salesforce.com/s/articleView?id=sfdo.k12_attributes.htm&release=264.0.0&type=5)**  
    Knowing whether a faculty member has the proper credentials to teach a course or knowing whether a student has characteristics that might require additional support can improve your institution's delivery of services.
- **[Configure Attribute](https://help.salesforce.com/s/articleView?id=sfdo.k12_attributes.htm&release=264.0.0&type=5)**  
    Keep the Attribute object up to date.
- **[Attribute Record Types](https://help.salesforce.com/s/articleView?id=sfdo.k12_attributes.htm&release=264.0.0&type=5)**  
    Track student credentials and characteristics by using Attribute record types.
- **[Create an Attribute Record](https://help.salesforce.com/s/articleView?id=sfdo.k12_attributes.htm&release=264.0.0&type=5)**  
    Use these steps to create an attribute record in K-12 Architecture Kit.

## Sample Uses for Attribute

Knowing whether a faculty member has the proper credentials to teach a course or knowing whether a student has characteristics that might require additional support can improve your institution's delivery of services.

The Attribute object can be used to track these types of metrics:

- University—With the Credential record type, track the agency and expiration date of a law professor's State Bar Association license.
- K-12—Track characteristics like whether a student is in foster care or qualifies for free lunch, or whether a faculty member has a Multiple Subject Teaching Credential.
- Any educational institution—Track student characteristics like special-needs accommodations.

## Configure Attribute

Keep the Attribute object up to date.

### Keep Up with Attribute Updates

Consider these updates, depending on which version of

K-12 Architecture Kit

you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8950e140"> If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8950e143">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d8950e140 "><span id="configure_attribute__ph-1-22"><a name="configure_attribute__ph-1-22"><!-- --></a>1.22</span></td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d8950e143 ">
                  <p> For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_add_custom_picklist_values.htm" target="_blank">Add Custom Fields and Picklist Values</a>.</p>
                  <ul>
                    <li>
                      <p>Add the following fields to your page layouts, as needed.</p>
                      <ul>
                        <li>
                          <p>Activity End Date</p>
                        </li>

                        <li>
                          <p>Activity Start Date</p>
                        </li>

                        <li>
                          <p>Credential</p>
                        </li>

                        <li>
                          <p>Credential Number</p>
                        </li>

                        <li>
                          <p>Credentialing Identifier</p>
                        </li>

                        <li>
                          <p>Role</p>
                        </li>

                        <li>
                          <p>Status</p>
                        </li>

                        <li>
                          <p>Verification Status</p>
                        </li>

                        <li>
                          <p>Verification Status Date</p>
                        </li>

                      </ul>

                    </li>

                  </ul>
                </td>

              </tr>

              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d8950e140 ">1.5</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d8950e143 ">
                  <p>Create a K-12 All Student Characteristics list view with this recommended configuration:</p>
                  <ul>
                    <li>Sharing Settings: All users can see this list view</li>

                    <li>Filter by Owner: All attributes</li>

                    <li>
                      <p>Filter | Record Type: Student Characteristic</p>
                    </li>

                    <li>Display order: Attribute Name, Attribute Type, Contact, Start Date, End
                      Date</li>

                  </ul>
                  <p>If needed, create a K-12 All Credentials list view with this recommended configuration:</p>
                  <ul>
                    <li>Sharing Settings: All users can see this list view</li>

                    <li>Filter by Owner: All attributes</li>

                    <li>
                      <p>Filter | Record Type: Credential</p>
                    </li>

                    <li>Display order: Attribute Name, Attribute Type, Subject Area, Grade Level,
                      Start Date, End Date, Expired</li>

                  </ul>
                  <p style="margin-bottom:0;">Learn about creating list views in <a href="https://help.salesforce.com/articleview?id=customviews_lex.htm&amp;type=5" target="_blank">Create or Clone a List View</a>.</p>
                </td>

              </tr>
            </tbody>
          </table>

## Attribute Record Types

Track student credentials and characteristics by using Attribute record types.

- **Credential**—Allows educational institutions to track licenses, certifications, or endorsements earned by staff or students.
- **Student Characteristic**—Allows educational institutions to track important student characteristics that might affect students' education.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_tip.png)

Tip To track something that is neither a credential nor a student characteristic, add your own record type to the Attribute object to track other traits. For example, create an Honor record type for students who are on the Dean's List or graduating _Magna Cum Laude_.

## Create an Attribute Record

Use these steps to create an attribute record in K-12 Architecture Kit.

1. From the student or faculty member’s Contact record, click **New** in the Attributes related list.
2. Select the record type for a credential or a student characteristic and click **Next**.
3. Enter an Attribute Name to identify this Attribute record in page layouts, related lists, and searches. Don’t change the Contact name.
4. Fill in optional fields as needed.
5. Click **Save**.