---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1618968ba213de76e390c27ed5803aaa216dad957f807aa967970752b92ad57
title: Use Call Coaching on Video Calls to Drive Seller Success
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_ci_call_coaching.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_ci_call_coaching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 461a7d93bd96adadaeca20d33b635da55353604c533745ae63fab3e2bbd00334
description: Define and track key competencies to standardize coaching for your sales teams. Call Coaching works across video calls for Momentum or Einstein Conversation Insights users. You can use an agent for AI-powered evaluations or manually evaluate calls if you don’t have Agentforce for Sales.
products:
  - Cross Cloud
release: "264"
---
# Use Call Coaching on Video Calls to Drive Seller Success

Define and track key competencies to standardize coaching for your sales teams. Call Coaching works across video calls for Momentum or Einstein Conversation Insights users. You can use an agent for AI-powered evaluations or manually evaluate calls if you don’t have Agentforce for Sales.

**Where:** This feature requires Momentum or Einstein Conversation Insights and is available in Lightning Experience in Enterprise, Performance, Unlimited, and Agentforce 1 Sales editions. Agentforce for Sales is required for AI evaluations, but is not required to manually evaluate calls.

**Why:** See call evaluations from the Coaching tab on video call records.

![Coaching tab on video call record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/ci_call_coaching1.png)

See ratings for competencies that you want to track for your sales teams, including review notes for each of the competencies. And leverage AI-powered coaching to deliver feedback to your reps automatically.

**How:** Call Coaching can be enabled from the Agentforce for Sales page.

From Salesforce Go, navigate to the **Agentforce for Sales** page under Features. Then enable Call Coaching.

After you’ve turned on Call Coaching, select and customize the call competencies that are important to your teams. Competencies are the behaviors that you want your sales reps to follow. Select and edit template competencies, or create custom competencies that fit your team’s needs.

![Set Up Competencies modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/ci_call_coaching_modal1.png)

You can always set up and manage competencies from the **Coaching Competencies** page from Agentforce for Sales or from Salesforce Go under Features. You can have up to 8 active competencies.

![Manage Competencies modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/ci_call_coaching_manage1.png)

For AI-powered evaluations, a coaching agent handles your evaluations. After the feature’s turned on and you’ve set up competencies, recorded calls for Momentum or Einstein Conversation Insights users get evaluated automatically and each of the competencies are assigned a score based on the rep's performance.

For orgs not using Agentforce for Sales, you can still configure and rate competencies manually on a 3-rating scale and add related notes. Evaluations can’t be edited after they’re submitted, and manual rating isn’t available for orgs with Agentforce for Sales.

#### See Also

- [_Salesforce Help:_ Call Coaching](https://help.salesforce.com/s/articleView?id=sales.ci_call_coaching.htm&language=en_US)
- [_Salesforce Help:_ Set Up Call Coaching](https://help.salesforce.com/s/articleView?id=sales.ci_call_coaching_setup.htm&language=en_US)