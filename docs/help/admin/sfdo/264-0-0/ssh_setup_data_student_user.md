---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60b5c856481a5a32baa938581fc5b5473621791c0711a57057f87266412c5d3b
title: Create Student User Records for Your Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_data_student_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_data_student_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0fc89c790571612bada915710e1407366b9d24f75172f166343ade75d07a650
description: Create User records for students to allow them to use a Student Success Hub portal.
products:
  - Nonprofit
  - Education
release: "264"
---
# Create Student User Records for Your Portal

Create User records for students to allow them to use a Student Success Hub portal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

A User record for each student is required for students to access the portal that you'll create in a different task. Here's how you can create a small number of student User records, individually from student Contact records. Otherwise, import new Users using a data import tool.

1. On the student's Contact record, click the record's action menu and select **Enable Customer User**.
2. Enter details to create the user as either a Customer Community Plus user or Customer Community Plus Login user, with the corresponding profile—Customer Community Plus User or Customer Community Plus Login User (or a custom profile generated from those profiles).
    
    Make sure to specify the correct time zone so that Student Success Hub considers time zone differences when scheduling appointments between support staff and students.
3. Save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)
    
    Tip If you can't save because of an error about an account owner missing a role, go to Setup and enter Users in the Quick Find box. Click **Users**, and then edit the profile of the User that owns the student's Account record to specify some Role (any Role that's been defined in your org's Role Hierarchy). Then try saving the student's User record again. If student Account records are created through integration, the creating user is typically the integration user.

Take care when merging or deleting User or Contact records so you don’t accidentally delete student portal members. For more information, see [Considerations for Merging Contacts Associated with Portal Users](https://help.salesforce.com/articleview?id=contacts_merging_contacts_associated_with_portal_users.htm&type=5) in Salesforce Help.