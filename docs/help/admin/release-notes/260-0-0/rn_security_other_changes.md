---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba7a22e8878ac68d9607a9f84dd08f03e0f96dc228b1a31c11edc22c54feb83b
title: Other Security Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_other_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_other_changes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bbd1c6ff9ee5e49ccb76010ea49e010590c01402d076f691e26bea1040ab01f
description: Quickly see the impact of each violation in the Trusted URL and Browser Policy Violations list.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Other Security Changes

Quickly see the impact of each violation in the Trusted URL and Browser Policy Violations list.

- **[Distinguish Between Blocked and Reported CSP Violations](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_csp_violations_impact_field.htm&release=260&type=5)**  
    See at a glance whether a recent violation blocked a resource request or redirection with the new Impact field on the Trusted URL and Browser Policy Violations list. Violations with an impact of Reported block that resource request only when you enable a stricter CSP policy, such as when you enable Adopt Updated CSP Directives in Session Settings. Previously, you used the DISPOSITION field of the CSP Violation Event Type object to determine whether a violation was enforced or reported.
- **[Salesforce Sites Display the Specified Favicon Only](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_other_sites_favicon.htm&release=260&type=5)**  
    Salesforce Sites now support an empty value in the Site Favorite Icon field.