---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c018c42075dc589468f77b1769c38fb3544ca6d386e94ee718c7991e43c968c
title: Loyalty Member Portal Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_member_portal_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_member_portal_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b49ec3981046b167c0e95399b96ae2907f938134ab9f6e3978337d27b0dee585
description: Here's a quick summary of all the steps an admin must complete to set up a loyalty member portal.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Member Portal Workflow

Here's a quick summary of all the steps an admin must complete to set up a loyalty member portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

1. Enable Experience Cloud Site in your Salesforce org.
2. Create a contact, and associate it with an account.
3. Enable partner users.
    - From the App Launcher, enter Accounts, and select it.
    - Open the record of the account for which you want to create a partner user. View the contact record for the person you want to add to a community.
    - On the contact detail page, click **Manage External User**, then select **Enable Partner User** or **Enable Customer User**.
4. Create a loyalty program with tiers and program currencies information.
5. Create a loyalty program member associating with the contact created in step 2.
6. Use the Loyalty Member Portal template to create and publish the portal for your loyalty program members.
7. Use Associate with Site to associate the loyalty program with the Experience Cloud site.
8. To add members to the portal, use Loyalty Member Portal Workspaces > Administration | Member page.
9. Activate the Experience cloud site. A welcome email is sent to all the members with the Loyalty Member Portal link.
10. Use the welcome email to log in to the Loyalty Member Portal, and view all the information related to the member.