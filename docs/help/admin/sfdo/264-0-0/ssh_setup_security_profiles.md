---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac98dd3e4de1b8bb04acfa80b9fcedd70f9062f4ec849fa75d6fe622d9787b72
title: Set Up User Profiles for Staff and Admins
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_security_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29a40bc82a2d4cefad13fa160b73e2b5dd23c0f71474030b031946cadc418db6
description: Configure profiles for support staff and administrative Student Success Hub users.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up User Profiles for Staff and Admins

Configure profiles for support staff and administrative Student Success Hub users.

When configuring profiles, some admins prefer to work in the enhanced profile user interface while others prefer the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, then turn the Enhanced Profile User Interface on and off as needed. The following instructions assume you're working with the enhanced profile user interface.

- **[Customize the Support Staff Profile](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_profiles.htm&release=264.0.0&type=5)**  
    Clone the sample staff profile to preserve its permissions settings and get a good start at creating a custom profile for your support staff.
- **[Enable App Access for Support Staff and Admins](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_profiles.htm&release=264.0.0&type=5)**  
    App access is enabled on the support staff and System Administrator profiles included with Student Success Hub. If you're using different profiles, enable app access for them.

## Customize the Support Staff Profile

Clone the sample staff profile to preserve its permissions settings and get a good start at creating a custom profile for your support staff.

For more information, see [Full Configuration Plan](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_install_k12.htm&release=264.0.0&type=5 "Learn how to install Student Success Hub for K-12, including the core managed packages, unmanaged metadata configurations, and sample data.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note The Full Configuration Plan is only available in the Student Success Hub for K-12 installer. Higher education institutions that install SSH should clone the Standard User profile and then assign the required permissions for their support staff.

1. From Setup, in the Quick Find box, search for and then select **Profiles**.
2. Click **New Profile**.
3. On the Clone Profile page, for Existing Profile, select the sample support staff profile that SSH installed. Otherwise, select **Standard User**.
4. Enter a Profile Name, such as Support Staff, and save your profile.
5. Then, [Configure K-12 Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_k12_configure.htm&release=264.0.0&type=5 "Give K-12 support staff the object and field permissions they need to work in Student Success Hub.") or [Configure Higher Ed Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_configure.htm&release=264.0.0&type=5 "Give higher ed support staff the object and field permissions they need to work in Student Success Hub.").

## Enable App Access for Support Staff and Admins

App access is enabled on the support staff and System Administrator profiles included with Student Success Hub. If you're using different profiles, enable app access for them.

1. From Setup, search for and then select **App Manager**.
2. Click the action menu for Student Success Hub and select **Edit**.
3. Select **User Profiles**, and add your support staff and System Administrator profiles to Selected Profiles.
4. Save your changes.