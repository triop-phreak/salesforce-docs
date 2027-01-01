---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8020f099a0a4909df1dffed84e48465ed075f1bba3adcef8001c48743e61aa56
title: Insurance Application Suite Renew a Policy Through Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_application_suite_renew_a_policy_through_email_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_application_suite_renew_a_policy_through_email_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc3478eeb659f579d936726022c7bf933dfd68a0fb282b0886d4c53ce3c87e7d
description: "A week before your policy expires, you receive a reminder email to renew your policy. Here's what an example email looks like:"
products:
  - Insurance
release: "264"
---
# Insurance Application Suite Renew a Policy Through Email

A week before your policy expires, you receive a reminder email to renew your policy. Here's what an example email looks like:

Here's what an example email looks like:

![Illustrates an example policy renewal email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/sample_email.jpg)

The email has a link to see policy details as well as a link to quickly renew your policy.

1. Click the link in the email to renew your policy.
2. Modify your coverages, if required, and click **Next**.
3. That's it! Your policy is renewed. To see the new policy, click **View Policy**.

This email is sent out by the scheduled job **PolicyRenewBatch**. This job, in turn, calls the Integration Procedure **bulkRenewals** that checks the renewal date for all policies and then sends out an email to policies that expire within a week from the day the job is run. Schedule the job to run periodically so that all policies that are coming up for renewal can be covered.