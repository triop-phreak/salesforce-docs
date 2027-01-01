---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f36cfcbf6d54a4c0f92ed69c443d4a623b9161aa65549756b4b76a8e9a56d26
title: Update References to Legacy Host Names (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_domains_update_legacy_ru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_domains_update_legacy_ru.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba80a8332cf88256fec142070701840d6918ccffffa1568d2c95693023c4439e
description: Prevent disruption for your customers and end users when the temporary redirection of legacy (non-enhanced) Salesforce host names ends. With this release update, those redirections end in all orgs. First available in Spring ’25, this update is enforced in Spring ’26.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Update References to Legacy Host Names (Release Update)

Prevent disruption for your customers and end users when the temporary redirection of legacy (non-enhanced) Salesforce host names ends. With this release update, those redirections end in all orgs. First available in Spring ’25, this update is enforced in Spring ’26.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in Group, Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** Salesforce enforces this release update in Spring ’26. To get the major-release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com), search for your My Domain name or instance, and then click the maintenance tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note The task that disables legacy redirections is completed gradually after the major release. Usually that task finishes within a few hours after you get the release, but it can take up to 24 hours. To control the timing of when those redirections stop in your org, disable legacy host name redirections from the My Domain page in Setup.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Update References to Legacy Host Names, follow the testing and activation steps.

#### See Also

- [_Salesforce Help_: Prepare for the End of Redirections for Non-Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_non_enhanced.htm&type=5&language=en_US)
- [_Salesforce Help_: Enhanced Domains Timeline](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_timeline.htm&type=5&language=en_US)
- [Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&release=260&type=5 "Salesforce periodically provides release updates that improve the performance, logic, security, and usability of our products. The Release Updates page provides a list of updates that can be necessary for your organization to enable. Some release updates affect existing customizations.")