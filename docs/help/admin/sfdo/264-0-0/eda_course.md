---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f254b213ef4745d5ea6373a8a9d27559c3e78fa41df6bc3dc5fbfc8a6dc4244
title: Course
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_course.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_course.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f51d0fe67a81fbc3d882cf9967a4a42c34a06396d73a6a4a2ed6a47fef80f19
description: Course represents an academic course, typically offered periodically by an Account entity, such as a department or school.
products:
  - Education
release: "264"
---
# Course

Course represents an academic course, typically offered periodically by an Account entity, such as a department or school.

- **[Sample Uses for Course](https://help.salesforce.com/s/articleView?id=sfdo.eda_course.htm&release=264.0.0&type=5)**  
    A Course is an instance of a class that's offered at your educational institution and is typically related to the Account that offers it.
- **[Keep Up with Course Updates](https://help.salesforce.com/s/articleView?id=sfdo.eda_course.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.
- **[Create a Course Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_course.htm&release=264.0.0&type=5)**  
    Before you create Course records, first create their related Account records, representing the school or department most closely associated with a Course.

## Sample Uses for Course

A Course is an instance of a class that's offered at your educational institution and is typically related to the Account that offers it.

For example: While a Course is, in practice, often related to multiple Academic Programs (an Academic Program being a type of Account), each Course record is technically associated with only one Account. The type of related Account can vary by institution.

- University or high school—The related Account often has the Academic Department record type, such as the English Department Account.
- K-12—The related Account often has the Educational Institution record type, such as the school's Account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note A Course is not the same thing as a Course Offering. A Course is _any_ instance of a class, while a Course Offering is a _specific_ instance of that Course, usually tied to a Term. For example, every fall term, the English Department (Account) might offer a Course called British Literature 100. The Course itself is distinct from the Course Offering, which represents a single occurrence of British Literature 100 during a specific Term.

## Keep Up with Course Updates

Consider these updates, depending on which version of Education Data Architecture you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6927e133">If Installed Before Version</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6927e136">Configuration Task</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d6927e133 ">
                <span id="keep_up_with_course_updates__ph-1-118"><a name="keep_up_with_course_updates__ph-1-118"><!-- --></a>1.118</span>

              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d6927e136 ">
                <ul>
                  <li>
                    <p>Add these fields to your page layouts,
                      as needed.</p>
                    <ul>
                      <li>
                        <p>Academic Level</p>
                      </li>
                      <li>
                        <p>Credentialing Identifier</p>
                      </li>
                      <li>
                        <p>Issuer</p>
                      </li>
                      <li>
                        <p>Subject</p>
                      </li>
                    </ul>
                  </li>
                </ul>
                <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_add_custom_picklist_values.htm" target="_blank">Add Custom Picklist
                    Values</a>.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Create a Course Record

Before you create Course records, first create their related Account records, representing the school or department most closely associated with a Course.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip As a next step, create Course Offering records so that you're ready to enroll students in the Course (create Course Connection records).

1. From the Account record for the entity that's related to the Course, click **New** in the Courses related list.
2. Enter the Course Name. Don't change the Department name.
3. Fill in optional fields as needed. Note that the Course ID (for example, ENG-211) can be a helpful text value for representing Courses in a course catalog.
4. Click **Save**.