---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff1e4b706724e9534d869caa6a4da0cb3508841e46c1e130399e4d3923efcb90
title: Model Faculty, Staff, Students, and Alumni
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_model_faculty_staff_students.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_model_faculty_staff_students.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc4dc9bb4e8152c81c34384c68525f30143740369218dcc0311f448018c8ada4
description: Use the Person Account object to model faculty, staff, students, and alumni.
products:
  - Education
release: "264"
---
# Model Faculty, Staff, Students, and Alumni

Use the Person Account object to model faculty, staff, students, and alumni.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To model faculty, staff, and students: | Education Cloud Full Access |

Faculty, staff, administrators, students, and alumni are modeled with the Person Account object, which is a standard Salesforce object. The Contact Profile object is associated with the Contact object, and allows you to track a person's biographic and demographic information such as birth date, ethnicity, first-generation student status, and other details.

![Entity Relationship Diagram of Contact Profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/contactprofile_erd.png)

When you've built your model and populated it with data, you can weave together biographic and demographic data from the Person Account object with selected data from related objects, such as the contact profile. The result is a unified student record that helps you see, understand, and serve the whole person behind the data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note In Salesforce Help and other documentation, the word _account_ by itself always refers to both business accounts and person accounts. We use the terms _business accounts_ and _person accounts_ when there are differences between the two types of accounts.

## Person Account Lifecycle Management

Use the Constituent Role object to record information related to a person's role.

Educational institutions serve individuals in a variety of different roles — suspects, prospects, applicants, students, faculty, staff, alumni, donors, parents, and so on. Understanding the current and past relationships that a constituent has with the institution is key to serving them properly.

The Constituent Role object is associated with the Account and Contact objects, and records information related to a person's role, so you can track and manage their association with the institution over time.

![Entity Relationship Diagram of Constituent Role](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/constituentrole_erd.png)

You can segment person accounts by role for reporting, record sharing, and communication purposes.

### Create a Constituent Role

Use the Constituent Role object to record details about a person's role with the institution.

1. From the App Launcher, find and select **Constituent Roles**.
2. Click **New**.
3. Select the person type, and select the person to associate with the role.
4. Select the role type and status.
5. Add other relevant information, and save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important If you're using an Education Cloud Omnistudio Flexcard that includes Constituent Role, and a contact has more than nine roles assigned to them, then update the Flexcard to make sure that the roles are shown. For a list of Education Cloud Omnistudio Flexcards, download [Education Cloud Omnistudio Components](http://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/Education_Cloud_Omnistudio_Components.xlsx).