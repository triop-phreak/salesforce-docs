---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c540a33b4e01c9c771341a494c435f223716ce3e711ac0775b49f219a16c9531
title: Considerations for Partner Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/prm_consideration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.prm_consideration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6bea71c7164e77641e3cddd33b3f787f7e5aa553ea672ccee9982839d807d14
description: Get to know the potential caveats for Partner Cloud before you set up and start using Partner Cloud.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Considerations for Partner Cloud

Get to know the potential caveats for Partner Cloud before you set up and start using Partner Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for channel managers in Salesforce Classic and Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong> Editions with Sales Cloud or Service Cloud. You must have at least one <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for partners in supported Experience Cloud sites, accessed through Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong> Editions with Sales Cloud or Service Cloud. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a> is required for each partner user.</td></tr></tbody></table>

## Permission Sets for Enhanced List Views

Partners can see records that are assigned to other partners who fall below them in the External Account Hierarchy of their site prior to assigning permission sets, assuming the partner has at least Read access to the record’s corresponding object. But partners can't see where in the hierarchy partners are positioned.

The Contact Intelligence View for Partners, Lead Intelligence View for Partners, and Pipeline Inspection for Partners permission sets include the View Roles and Role Hierarchy permission. This permission gives partners visibility into the hierarchy of the partners that fall below them.

## Unavailable Enhance List View Features

These Contact Intelligence, Lead Intelligence, and Pipeline Inspection features aren’t available for partners from the Enhanced List View component in Experience Cloud sites.

- Account Insights
- Einstein Activity Capture and features that required it, such as Email Insights and Activity Metric
- Einstein Conversation Insights and features that require it, such as Conversation Insight.