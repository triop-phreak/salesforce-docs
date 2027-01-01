---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41eb856a86e760f925f62fa662b6ea07675ea2983ad12263ffdfe09ef213d533
title: Managed Dedicated IP Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_managed_dedicated_ip_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_managed_dedicated_ip_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26c8ec7b2d4533b02e7bc36ef6e906fb13c9db190b8ba9f6e0ccd307acef57ab
description: Managed dedicated IP addresses help reduce the time required to start sending email. Whether sending your first message or scaling to larger audiences, they provide easier access to sending infrastructure that aligns with your business needs as they grow.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Managed Dedicated IP Addresses

Managed dedicated IP addresses help reduce the time required to start sending email. Whether sending your first message or scaling to larger audiences, they provide easier access to sending infrastructure that aligns with your business needs as they grow.

As sending volume reaches predefined thresholds, Salesforce transitions your account to a dedicated sending pool of IP addresses. This transition ensures that your infrastructure is right-sized for your current needs and provides a dedicated route to mailbox providers.

Key benefits of managed infrastructure include:

- **Elastic resource management**: The platform dynamically provisions or recovers IP addresses based on your 30-day sending history pattern. Your infrastructure remains optimally provisioned and reduces the need for additional purchases or manual requests.
- **Automated rebalancing**: When dedicated sending is enabled, the system rebalances traffic to the new address over a 30-day period. It incrementally shifts sending your email from the shared pool to your dedicated pool until the transition is completed. When additional addresses are required, the system adds them using this same process.

## Monitor Your Sending IP Addresses

You can monitor the allocation and status of your IP addresses in Marketing Cloud Next Setup.

1. From **Setup**, enter Unified Messaging in the Quick Find box, then select **Unified Messaging**.
2. Click **Email** > **Settings** > **Sending IP Addresses** and create a permission set.
3. Review the Sending IP Addresses table to see your current configuration, pool types, and assigned addresses.

## Email Sending IP Addresses

Here are the various IP statuses that explain the current state of your sending infrastructure:

**IP Management Type**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:21.474358974358974%"> <col style="width:78.52564102564102%"></colgroup><tbody><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Type</strong></td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">General</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Default state. Emails are sent using Salesforce shared IP pools.</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Transition</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">A dedicated pool is created and assigned. Email traffic is gradually shifted to the new IP addresses.</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Dedicated</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">All outbound email is sent through the dedicated IP pool linked to your account.</td></tr></tbody></table>

**Pool Type**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:21.474358974358974%"> <col style="width:78.52564102564102%"></colgroup><tbody><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Type</strong></td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">General</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shared pool of IP addresses used across all accounts within a deployment region.</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Dedicated</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Isolated pool of one or more IP addresses assigned to a single customer.</td></tr></tbody></table>

**IP Status**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:21.474358974358974%"> <col style="width:78.52564102564102%"></colgroup><tbody><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Type</strong></td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">In Progress</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">A transition period where traffic is being rebalanced from the shared pool to a newly assigned dedicated pool.</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Active</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The IP address is fully provisioned and actively processing your outbound email traffic.</td></tr></tbody></table>