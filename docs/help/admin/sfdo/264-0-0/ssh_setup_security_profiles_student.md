---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00c2fc7b85a4a278c9e4179a6a4ea4b8781b3db05aae1c93ac94fb47ed515612
title: Set Up the Student Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_security_profiles_student.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_profiles_student.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 451f8ac09c882475b341adb1ab919c9fd90710aa787cf44f566ad8c4d9eb85fc
description: Configure a profile so that students can access Student Success Hub in a portal.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up the Student Profile

Configure a profile so that students can access Student Success Hub in a portal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

Student Success Hub installs two student profiles that you can work from: SSH Sample Student Profile, which is based on the Customer Community Plus license, and SSH Sample Student Login Profile, based on the Customer Community Plus Login license. They have identical permissions; the only difference is the license. We recommend that you clone one, which preserves the profile's permissions and access settings.

1. From Setup, search for and then select **Profiles**.
2. Look for SSH Sample Student Profile or SSH Sample Student Login Profile and click **Clone**.
3. Rename the profile and save it.
4. Then, [configure student permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_configure.htm&release=264.0.0&type=5 "Give students the object and field permissions they need to use Student Success Hub from the portal.") as needed.