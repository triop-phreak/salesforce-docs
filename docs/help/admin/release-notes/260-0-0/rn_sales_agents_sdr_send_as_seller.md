---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09fb4a34eed97742b1bd39ce634fa571f1ba223efbee64bd9d5d48d0ba933df2
title: Connect with Prospects More Effectively by Letting Lead Nurturing Agents Use Sellers’ Email Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_agents_sdr_send_as_seller.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_sdr_send_as_seller.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12fdd3e76d8c6dc4bd0750d57cf8c44a5855497c7ffb83249eda6658467c8e03
description: Make Lead Nurturing agent emails feel more authentic and increase prospect engagement by letting the agent send emails on behalf of the prospect record owner. Send as Seller combines the scale and efficiency of a Lead Nurturing agent with the trusted identity of a human sales rep. The agent uses the seller’s email address to send outreach and listen for prospect replies.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Connect with Prospects More Effectively by Letting Lead Nurturing Agents Use Sellers’ Email Addresses

Make Lead Nurturing agent emails feel more authentic and increase prospect engagement by letting the agent send emails on behalf of the prospect record owner. Send as Seller combines the scale and efficiency of a Lead Nurturing agent with the trusted identity of a human sales rep. The agent uses the seller’s email address to send outreach and listen for prospect replies.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Sales Cloud and the Agentforce Lead Nurturing add-on. Setup for agents is available on the desktop site.

**When:** This feature is available beginning February 13, 2026.

**How:** In Lead Nurturing Setup, turn on **Send as Seller** in the agent’s Email settings. If you have already activated a Lead Nurturing agent, create a new agent to turn on Send as Seller. You can create an agent with the new configuration and then deactivate the old agent. When Send as Seller is on, the agent uses the prospect owner’s email address, signature, and business hours.

When sending as the seller, the agent can send up to 1000 emails per day per record owner. The agent adds an AI disclosure to the beginning of each generated email. If Require Manual Approval is on in the agent email settings, generated emails don’t include the default AI disclosure. The default AI disclosure can be modified in Agentforce Studio, but should be done according to your local regulations. For more information, see the Salesforce [Ethical Use Policy](https://www.salesforce.com/company/ethical-use-policy/).

![The Send as Seller setting in Lead Nurturing Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/agentforce_sales_sdr_send_as_seller_setup.png)

On the Lead Nurturing Monitoring page, a new Sent From column shows the email address used for each prospect outreach.

![The Sent From column in Lead Nurturing Control Center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/agentforce_sales_sdr_ctrl_ctr_sent_from_kpi.png)