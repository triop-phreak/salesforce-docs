---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4578f3381424d2439492619a1d172024be2ee743a66511c1aefa8518375e3b9b
title: Validate Domain Information More Often
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_general_domain_validation_periods.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_domain_validation_periods.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0722ef68c5e8b550a54e4e20a7ccd72621deee4c4232f0504bc03afb772172d8
description: If you use features that rely on certificates, prepare to perform Domain Control Validation (DCV) more often. An upcoming industry-wide change decreases the maximum domain validation reuse period of time for Transport Layer Security (TLS) certificates over the next 3 years. As of March 15, 2026, the maximum period for domain validation reuse for new certificates is 200 days.
products:
  - Cross Cloud
release: "262"
---
# Validate Domain Information More Often

If you use features that rely on certificates, prepare to perform Domain Control Validation (DCV) more often. An upcoming industry-wide change decreases the maximum domain validation reuse period of time for Transport Layer Security (TLS) certificates over the next 3 years. As of March 15, 2026, the maximum period for domain validation reuse for new certificates is 200 days.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and all editions of the Salesforce mobile app. The time period applies to new certificates that a public Certificate Authority (CA) signs, regardless of whether you, Salesforce, or a third party purchases the certificate.

**When:** In August 2025, the Certification Authority Browser Forum (CA/Browser Forum) [announced](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/) a phased approach to shorten the maximum period of time during which domain validation information may be reused for new TLS certificates. That time period decreased from 398 days to 200 days on March 15, 2026. It decreases to 100 days on March 15, 2027, and to 10 days on March 15, 2029.

**Why:** Salesforce complies with the guidance of the CA/Browser Forum, the organization that sets most Web Public Key Infrastructure (WebPKI) rules. Their TLS Server Baseline Requirements change regularly. Those requirements are outside of Salesforce control, and certificate vendors are bound by the same rules.

**How:** Review your certificate use. If you get your own certificates, plan to perform Domain Control Validation more often.