---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95eac0d51d5f52c96c3ca7b2ee30500eeb48aac9b1fe3e38d28b242b457d3cc2
title: Identify CRM Analytics Platform User Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_identify_user_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_identify_user_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97b5c3fca4dc359e870f526bb8b3c88eeb4d57818613f01345819d1e66ec97fc
description: Identifying types of CRM Analytics platform users helps assure that custom permission sets meet your team’s analytics needs.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Identify CRM Analytics Platform User Types

Identifying types of CRM Analytics platform users helps assure that custom permission sets meet your team’s analytics needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

The CRM Analytics Growth license includes the permissions that enable users in your organization to import, work with, and explore data using the CRM Analytics platform. The license also includes permissions that let administrators manage CRM Analytics. To set up CRM Analytics in the most useful way, think through the different ways people access CRM Analytics features and categorize them into user types. Here are a few examples.

Most people on your team fall into two basic categories:

- Users, who view CRM Analytics dashboards, lenses, and datasets and occasionally import data to CRM Analytics.
- Administrators or managers, who access to the full range of CRM Analytics functionality to create apps, dashboards, lenses, and datasets, edit data, and otherwise customize the CRM Analytics experience.

Accordingly, when you set up the CRM Analytics platform, creating two basic permission sets can meet the needs of most of your organization:

- A “view” permission set that contains the permissions needed by most basic-level users when they access CRM Analytics.
- A “manage” permission set that’s reserved for a select few administrators and managers and contains permissions to use all CRM Analytics features

You can set up CRM Analytics however you want, defining other user types and permissions sets based on the needs of users in your organization. For example, you can create a “superuser” permission set for users who create and share apps and dashboards. Or, a “data wizard” permission set would enable other users to work closely with datasets.

We focus on two main types of people on your team -- users and administrators -- in the example permission sets we describe in our detailed setup instructions.