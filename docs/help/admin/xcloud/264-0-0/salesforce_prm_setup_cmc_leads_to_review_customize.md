---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 755ab2c32cc91a0b5ac6e31cf15ca31ad1edd49220f47b22a8def23e7247198f
title: Customizing the Leads to Review Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_prm_setup_cmc_leads_to_review_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_cmc_leads_to_review_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de2cd075e2c1aa15d93da022e0fb56c607c43b891b5d7dc8a9f4fa2de132f68c
description: Leads to Review lets channel managers review deals that partners register from their Experience Cloud sites. Learn about the default functionality for Leads to Review and review some considerations for Salesforce admins who want to customize it.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Customizing the Leads to Review Component

Leads to Review lets channel managers review deals that partners register from their Experience Cloud sites. Learn about the default functionality for Leads to Review and review some considerations for Salesforce admins who want to customize it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for channel managers in Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud or Service Cloud. You must have at least one <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>.</td></tr></tbody></table>

## About Leads to Review

Leads to Review is a Lightning Web Component that’s included with supported Partner Relationship Management add-on licenses. Salesforce admins can give channel managers access to the Leads to Review component by adding it to the Channel Management Console or any other Lightning app meant for managing leads.

Leads to Review shows a list of leads, each with an action menu. The default experience displays the first five leads from the Leads Created by Partners This Month list view. Each lead includes an action menu that lets channel managers approve or reject the deal for the assigned partner.

![The leads to review panel from the Channel Management Console, showing a list of leads and an action menu with the Approve a Deal option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/partner_cloud/images/prm_cmc_leads_to_approve.png)

To learn more about how Leads to Review works, see [Monitoring Channel Business from the Channel Management Console](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_cmc_overview.htm&release=264.0.0&type=5 "Channel managers can see a complete view of partners’ sales activity from the Channel Management Console. Follow the performance metrics you care about most from the console dashboard. Review and approve partners’ leads and easily access frequently-used objects.").

## Customizing the Component

You can customize this behavior from Lightning App Builder.

- The list view that displays leads to channel managers
- How many leads display in a single view (up to 10)
- Which flow-based actions are available for the channel manager from the action menu
- Who can see the component on their console, by filtering visibility by user or user permissions.

If you decide to customize the component, keep these considerations in mind.

- The default list view, Leads Created by Partners This Month, shows only leads that are related to partner accounts. If your company doesn’t use partner accounts, consider using a different list view to show inbound leads from partners.
- You can customize the actions available on the action menu using flows built with Flow Builder. Leads to Review supports only flows in which the Lead ID field is used as a flow variable, and that the variable is available for input from outside of the flow.