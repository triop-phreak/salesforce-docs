---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28b2d755b7b2328802c0de95b6ce3564b3f2cf5c0622ffee6d9dcd06d36440b1
title: Renew Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_renew_policies_4984.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_renew_policies_4984.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 185bd2f60e04b9b63259a57782cf8b72f12a4026c1b7f561d848a6deb1558d41
description: Tracking renewals made easier with email reminder notifications. A scheduled job sends out reminder notifications and the email also has a handy link to quickly renew policies.
products:
  - Insurance
release: "264"
---
# Renew Policies

Tracking renewals made easier with email reminder notifications. A scheduled job sends out reminder notifications and the email also has a handy link to quickly renew policies.

**Where:** This feature is available in the Insurance Application Suite under Property and Casualty Application.

**How:** When a policy is due for renewal, the system sends out an email notification to the policyholder reminding them that their policy is going to expire soon. The email includes links to the expiring policy as well as a link to renew it.

We've created a Scheduled Job to send out these reminder emails. If you want to have a look at the job:

1. From the App Launcher, search and open **Vlocity Scheduled Jobs**.
2. Click **PolicyRenewBatch**.

SEE ALSO

[Renew Policy Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_renew_policy_business_process.htm&release=264.0.0&type=5 "When it's time to renew your policy, you get an email with a renewal link. Then all you have to do is enter some details for the renewal and it's all done. It's that simple! Carry on reading to find out details of this process.")