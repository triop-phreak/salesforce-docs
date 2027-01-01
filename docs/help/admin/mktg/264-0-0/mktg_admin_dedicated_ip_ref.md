---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e04ee468cf4580b8dbfcb7d0ebd3e3547b2874731d94d3f22073718b48a94dd
title: Dedicated IP Pools, Requirements, and Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_dedicated_ip_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dedicated_ip_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e84c15caf5ee17c28d4c9d89424ee0bffdf602828cf5b53362180fe6d17ca88
description: See how dedicated IP addresses are organized into pools, what to confirm before you request a dedicated IP pool, and how to check provisioning status.
products:
  - Marketing
release: "264"
---
# Dedicated IP Pools, Requirements, and Status

See how dedicated IP addresses are organized into pools, what to confirm before you request a dedicated IP pool, and how to check provisioning status.

## Requirements for Requesting a Dedicated IP

A request that has missing or unknown values can delay provisioning. Marketers must meet these conditions before submitting a request.

- A dedicated IP pool request is processed only for a fully implemented org.
- The org has validated DNS for at least one email sending domain.
    
    You can access Authenticated Domain setup pages here in Salesforce **Setup** | **Authenticated Domain**.
- Understand the preferred IP pool option and transition. Then determine whether you require the Salesforce-managed provisioning option or the customer-managed provisioning option. See [Salesforce-Managed Provisioning](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dedicated_ip_provisioning.htm&release=264.0.0&type=5) and [Customer-Managed Provisioning](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dedicated_ip_provisioning.htm&release=264.0.0&type=5).

After Salesforce receives a complete, eligible request, provisioning typically takes 5–10 business days.

## IP Pools, IP Send Limits, Assignments, and Automatic Routing

Understand how Marketing Cloud Next manages IP pools, send limits, assignments, and automatic routing across domains and pools.

- 2 IP addresses are allocated: 1 for promotional traffic and 1 for transactional traffic.
- Each IP address supports a maximum of 2 million sends per day. Higher daily volume requires more IP addresses.
- IP addresses and pools are assigned at the org level.
- Marketing Cloud Next automatically routes sends across IP addresses and domains in the shared and dedicated pools.
- Marketing Cloud Next automatically separates promotional and transactional traffic by the message purpose of the content, which protects deliverability for your most important sends.
    
    To set the message purpose, see [Create an Email in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_email_create.htm&release=264.0.0&type=5 "The content editing experience in Marketing Cloud Next provides tools to build an email, preview and test it, and publish it for use with a campaign. To make major changes to a published email or to prevent it from sending in a campaign, you can unpublish it.").

## Check Provisioning Status

To see where an org is in the move from shared to dedicated IP pools, go to Salesforce **Setup** | **Sending IP Address**.

The page reflects the transition option in progress. The **IP Management Type** field shows which path the org is on, and each row's status shows its current state. What appears depends on whether the org uses a 30-day or an immediate transition.

- Standard and early 30-day transition
    
    - IP Management Type: Transition
    - The newly provisioned dedicated IP pool shows In-Process, while the shared row remains Active and continues serving traffic. After 30 days, the shared pool row no longer appears and the dedicated IP pool status shows as Active. The dedicated IP addresses then serve all traffic.
- Immediate transition
    
    - IP Management Type: Dedicated
    - The dedicated IP pools appears as Active from day one. No shared row appears, and the dedicated IP addresses serve all traffic immediately.