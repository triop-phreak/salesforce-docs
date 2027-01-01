---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 398de8e01cb8c982d3e5f132268a77facf8af101e509f5e8f4737f13097101ab
title: Security for Student Success Hub
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a20d50e655de5f7b9dfc7d42a182b02c169398a4bb484b1fb6ba853b969543c5
description: Student Success Hub provides a flexible approach to security that uses standard Salesforce profiles, permission sets, and sharing settings. This approach lets you expose different data sets to different groups of users. For example, staff and admins typically have more permissions than students.
products:
  - Nonprofit
  - Education
release: "264"
---
# Security for Student Success Hub

Student Success Hub provides a flexible approach to security that uses standard Salesforce profiles, permission sets, and sharing settings. This approach lets you expose different data sets to different groups of users. For example, staff and admins typically have more permissions than students.

- **[Learn About Student Success Hub Security](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_about.htm&release=264.0.0&type=5)**  
    Configure security in Student Success Hub so that support staff have access to the tools they need to do their jobs and to use the app.
- **[Student Success Hub Profiles](https://help.salesforce.com/s/articleView?id=sfdo.ssh_profiles.htm&release=264.0.0&type=5)**  
    Set up profiles for your staff, admins, and students, and grant the required access to Apex classes and relevant record types.
- **[Student Success Hub Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_permissions.htm&release=264.0.0&type=5)**  
    Student Success Hub provides permission sets to help you manage access to objects, fields, and the app. Permission sets are additive—they only grant access, they can’t take it away. You can assign multiple permission sets as needed, and it doesn't matter what profile a user has. Keep in mind that Users can have only one profile, but they can have multiple permission sets.
- **[Student Success Hub Sharing Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_sharing_settings.htm&release=264.0.0&type=5)**  
    Review and edit the org-wide default sharing settings for the objects that Student Success Hub uses.