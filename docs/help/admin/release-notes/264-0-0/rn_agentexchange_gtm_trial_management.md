---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66374c40e9404e0d42772c884dc22213de35aaecf1b1b7a303366729d32f1de1
title: Configure Trials for 2GPs with Permission Set Licenses in the Go-To-Market App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_gtm_trial_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_gtm_trial_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f77b24449918201112f35c09bacadff243638011f708371a87b8b8e2b60a73ac
description: Edit the number of trial seats and the trial expiration date for a customer's trial of your package in the AgentExchange Go-To-Market (GTM) app. Extend a trial to give customers more time to evaluate your solution. You continue to set the default trial length in the package metadata when you build the package.
products:
  - Cross Cloud
release: "264"
---
# Configure Trials for 2GPs with Permission Set Licenses in the Go-To-Market App

Edit the number of trial seats and the trial expiration date for a customer's trial of your package in the AgentExchange Go-To-Market (GTM) app. Extend a trial to give customers more time to evaluate your solution. You continue to set the default trial length in the package metadata when you build the package.

**Where:** This change is available in the AgentExchange GTM app.

**Who:** This change applies to Salesforce Partners who use the AgentExchange GTM app to build second-generation managed packages (2GPs) that include permission set licenses (PSLs).

**When:** This feature is available to partners starting November, 2026.

**Why:** Give customers more time to evaluate your solution before they buy, and add trial seats when more users want to try the package.

**How:** To edit an active trial, in the GTM app, open a Partner tenant permission set license, and then click **Edit Trial**. In the Edit Trial window, enter a whole number of 1 or more for **Trial Seats**, select a **Trial Expiration Date**, and save your changes. If a value isn't valid, the GTM app explains the reason so that you can correct it before you save.

To convert a trial to a paid subscription, send an offer to the customer. When the customer accepts the offer, the paid subscription begins.

![Partner Tenant Permission Set License record in the AgentExchange Go-To-Market app, with the Edit Trial button highlighted in the upper-right corner.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/development/rn_agentexchange_gtm_trial_management.png)

After you save your changes, tracked field changes appear in the Related tab of the Partner Offer record page in the GTM app.

#### See Also

- [_ISVforce Guide_: Edit Trial Length and Seats for 2GPs with PSLs in the Go-To-Market App](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-edit-trial-length.html)
- [_ISVforce Guide_: Trial, Management, and Subscriber Fields on Tenant License Records](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-trial-management-fields.html)