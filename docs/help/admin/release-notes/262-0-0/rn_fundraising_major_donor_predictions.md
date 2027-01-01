---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 898ba08e192191ac0d51ff7cedf22268a0f3f3638f3e303b4af63041dd2b2539
title: Identify Potential Major Donors with AI Predictions (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fundraising_major_donor_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_major_donor_predictions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b62aa4910d3e241047d023b182fe819c3c490a4fbadbdd9feaad3f0a4e2bb41c
description: Proactively identify donors who are likely to make major gifts by using an AI predictive model template trained on your fundraising data. The major donor prediction AI model template uses AI Models, formerly Einstein Studio Model Builder, to analyze giving history and donor attributes. The model then scores each donor's potential to become a major donor. Fundraising teams can use these predictions to prioritize outreach, allocate stewardship resources, and shift from reactive to preemptive major gift cultivation.
products:
  - Cross Cloud
release: "262"
---
# Identify Potential Major Donors with AI Predictions (Pilot)

Proactively identify donors who are likely to make major gifts by using an AI predictive model template trained on your fundraising data. The major donor prediction AI model template uses AI Models, formerly Einstein Studio Model Builder, to analyze giving history and donor attributes. The model then scores each donor's potential to become a major donor. Fundraising teams can use these predictions to prioritize outreach, allocate stewardship resources, and shift from reactive to preemptive major gift cultivation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Major Donor Predictions is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Where:** This feature is available in Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Nonprofit add-on license where Fundraising and Data 360 are enabled.

**When:** The Major Donor Predictions template is available starting the week of August 24, 2026.

**Who:**

- Admins with the AI Accelerator User permission set and the AI Accelerator with Scoring Framework permission set license can set up, train, and manage prediction models.
- Admins of Fundraising with Agentforce Education, turn on Fundraising in Agentforce Education and then create and assign a permission set to their users.
- Admins with the Data Cloud Architect permission set have admin-level access to all AI Models features.
- Users with the Data Cloud User permission set have restricted access to get predictions derived by using the Major Donor Prediction model.
- Users with the FundraisingAccess permission set can use Agentforce Nonprofit.
- Users with the AI Accelerator User permission set can get predictions from a trained model.

**Why:** Fundraising teams often rely on intuition or manual analysis to identify which donors have the potential to make major gifts. This approach misses opportunities, leads to inconsistent prioritization, and makes it difficult to scale a major gifts program. With AI predictions, fundraising staff can focus their time on the donors most likely to give at higher levels—backed by data rather than guesswork.

**How:** In AI Models, formerly Einstein Studio Model Builder, create a new predictive model by using the Potential to Become a Major Donor template. Configure the model to your specifications. The model trains on your gift transaction data and donor attributes to produce a prediction score for each donor.

After the model finishes training, prediction scores are available through the AI Accelerator card web component, or in custom reports by using Data 360. Use these scores to identify high-potential donors and prioritize outreach.