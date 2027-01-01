---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0adba05b2f0537a0f704b390e85d828ada65206ac9787030159f0354ce6cb90e
title: Capture Employee Details for Unified Employee License Holders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_general_uel_employee_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_uel_employee_details.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2400e55906e0d46343dd7246046fbdc31fa82da3e1056a3d1c1a134fda8fd986
description: Designate employees who have the Unified Employee license as employee users and capture more details for your reports, such as employee status and number.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Capture Employee Details for Unified Employee License Holders

Designate employees who have the Unified Employee license as employee users and capture more details for your reports, such as employee status and number.

**Where:** This change applies to Enterprise, Performance, and Unlimited editions.

**How:** To designate a user as an employee user, first create a Person Account for this user and associate the account to the user’s Employee2 record. Then, on the person’s User page, click **Enable Employee User** and fill out the necessary details.

![User page showing Enable Employee User button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_260_uel_enable_employee_user.png)

After you designate someone as an employee user, the button changes to **View Employee User**, and you can view the user’s Employee2 record page.

#### See Also

- [_Salesforce Help_: Unified Employee License Details](https://help.salesforce.com/s/articleView?id=platform.users_license_types_salesforce_unified_employee.htm&type=5&language=en_US)