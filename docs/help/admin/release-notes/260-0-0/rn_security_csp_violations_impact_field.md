---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16ab4acdcf8be10aa2de1b2bdaef0eef613793488175abbcddceb2fc5ed4b33c
title: Distinguish Between Blocked and Reported CSP Violations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_csp_violations_impact_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_csp_violations_impact_field.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e74f936e7eb3a576b16e633d164ca603682f1a4a7610a7545d470ce76fbd5806
description: See at a glance whether a recent violation blocked a resource request or redirection with the new Impact field on the Trusted URL and Browser Policy Violations list. Violations with an impact of Reported block that resource request only when you enable a stricter CSP policy, such as when you enable Adopt Updated CSP Directives in Session Settings. Previously, you used the DISPOSITION field of the CSP Violation Event Type object to determine whether a violation was enforced or reported.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Distinguish Between Blocked and Reported CSP Violations

See at a glance whether a recent violation blocked a resource request or redirection with the new Impact field on the Trusted URL and Browser Policy Violations list. Violations with an impact of Reported block that resource request only when you enable a stricter CSP policy, such as when you enable Adopt Updated CSP Directives in Session Settings. Previously, you used the DISPOSITION field of the CSP Violation Event Type object to determine whether a violation was enforced or reported.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**How:** In Setup, find and select **Trusted URL and Browser Policy Violations**. The impact of blocked redirections and malformed URLs is always Blocked.

![The violations list with the impact field circled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/security/csp_violation_list.png)

In orgs created in Spring ’26 and later, the Impact field appears by default. In orgs created before Spring ’26, add the field to the list view.

#### See Also

- [_Salesforce Help_: Manage Trusted URL and Browser Policy Violations](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_violations.htm&type=5&language=en_US)