---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5d346170037a1260e256e2d5772f44a0f21c73d649c53e6b40c368950470e39
title: Insurance Application Suite Renew a Policy Through Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_application_suite_renew_a_policy_through_email_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_application_suite_renew_a_policy_through_email_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9ac4c2dfb49a43ffbd8a37b116672ed3c4d4d0d940f9ac41a755dde6a952d51
description: "A week before your policy expires, you receive a reminder email to renew your policy. Here's what an example email looks like:"
products:
  - Insurance
release: "264"
---
# Insurance Application Suite Renew a Policy Through Email

A week before your policy expires, you receive a reminder email to renew your policy. Here's what an example email looks like:

Here's what an example email looks like:

![An example email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-fc6bb231-c061-5320-b92d-5eaecec33bb7-en.jpg)

The email has a link to see policy details as well as a link to quickly renew your policy.

1. Click the link in the email to renew your policy.
2. Modify your coverages, if required, and click **Next**.
3. That's it! Your policy is renewed. To see the new policy, click **View Policy**.
    
    ![The Policy Renewed Confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-c8dac79a-7768-84a3-5abb-660f49130fab-en.png)

- **[Results](https://help.salesforce.com/s/articleView?id=ind.insurance_results_omnistudio.htm&release=264.0.0&type=5)**  
    This email is sent out by the scheduled job **PolicyRenewBatch**. This job, in turn, calls the Integration Procedure **bulkRenewals** that checks the renewal date for all policies and then sends out an email to policies that expire within a week from the day the job is run. Schedule the job to run periodically so that all policies that are coming up for renewal can be covered.