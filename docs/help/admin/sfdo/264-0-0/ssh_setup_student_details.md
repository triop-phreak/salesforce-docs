---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 357b809ea4517216ce65262d7fe08acbf296ad7d955a5393b7131f88e55b3bba
title: Customize the Student Details Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_student_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffea5ceaf31480a928c94c8051199d01a57eb9f57cfa73998ae4b848bf60edaf
description: Customize the Student Details component in the Student Success Hub app to show the most relevant data for your support staff.
products:
  - Nonprofit
  - Education
release: "264"
---
# Customize the Student Details Component

Customize the Student Details component in the Student Success Hub app to show the most relevant data for your support staff.

The Student Details component on the Student Record Case layout in the app shows information about a student that complements the information in the Student Snapshot. It pulls its data from the Contact related record. The default configuration depends on the Student Success Hub org you install.

By default, in K-12 orgs, the Student Details component shows these Contact fields.

- Name
- Student ID
- Primary Educational Institution
- Current Grade Level
- Gender
- Ethnicity
- Email
- Home Phone

By default, higher ed orgs include a Contact Details component that we recommend customizing to make it a more useful Student Details component for your support staff.

- **[Customize the K-12 Student Details Component](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_details.htm&release=264.0.0&type=5)**  
    Select the information to show in the K-12 Student Snapshot.
- **[Customize the Higher Ed Contact Details Component](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_details.htm&release=264.0.0&type=5)**  
    In higher ed Student Success Hub orgs, to make the Contact Details component on the Student Record layout the most useful to support staff, we recommend customizing it.

## Customize the K-12 Student Details Component

Select the information to show in the K-12 Student Snapshot.

1. From Setup, in Object Manager, click **Contact**.
2. On the Buttons, Links, and Actions page, click the **Student Panel** label and then click **Edit Layout**.
3. Drag any fields you don't want off the panel, and drag other fields onto the panel.
4. Save your changes and return to the app to see the customized Student Details panel. You may need to refresh the page.

## Customize the Higher Ed Contact Details Component

In higher ed Student Success Hub orgs, to make the Contact Details component on the Student Record layout the most useful to support staff, we recommend customizing it.

Here's a sample customization.

1. In the Student Success Hub app, go to any Student Record Case record.
2. From the page header, click the gear icon and select **Edit Page**.
3. In Lightning App Builder, select the **Contact Details** component.
    
    ![The Contact Details component selected in Lightning App Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_contact_details_component_hed.png)
4. In the Related Record properties panel, enter the Header Label Student Details.
5. Leave the Lookup Field as Contact Name.
    
    The component's layout and contents are determined by a custom action on the Contact. The default Update Action is Update Contact. We're going to change this, but first we must configure the action we're going to use.
6. Save your changes and then exit the Lightning App Builder.
7. From Setup, in Object Manager, click **Contact**.
8. On the Buttons, Links, and Actions page, click **New Action**.
9. On the Contact Actions New Action page, for Action Type, choose **Update a Record**.
10. For Label, enter Student Panel, and then tab to populate Name with **Student\_Panel**.
11. Save your changes.
12. Back on the Buttons, Links, and Actions page, click the **Student Panel** label and then click **Edit Layout**.
13. Remove Account Name and Title so that only Name, Email, and Phone remain.
14. Save your changes.
15. Go back to Lightning App Builder for the Student Record Case page and select the recently renamed **Student Details** component.
16. In the Related Record properties panel, for Update Action, choose **Student Panel**.
    
    The Student Details panel refreshes and shows the student's Name, Email, and Phone.
17. Save your changes in Lightning App Builder and return to the app to see the customized Student Details panel. You may need to refresh the page.
    
    ![A customized Student Details component showing the student's Name, Email, and Phone](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_contact_details_customized.png)