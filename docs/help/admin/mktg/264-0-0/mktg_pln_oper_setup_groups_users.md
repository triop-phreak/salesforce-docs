---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c3e38893f785021c3cf5297fa9acee31be955e9eb352d95a218da2aa6da1ad5
title: Public Group Considerations for Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_setup_groups_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_groups_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5423d72b59b8fc0ea9ade751b2fcb86a0e130d221e5c8ddb82d30f9735db6fc
description: Users who belong to specific public groups can create marketing programs, act as compliance reviewers, and get personalized home pages. Create the public groups that your team needs, so they're ready to use.
products:
  - Marketing
release: "264"
---
# Public Group Considerations for Marketing Planning and Operations

Users who belong to specific public groups can create marketing programs, act as compliance reviewers, and get personalized home pages. Create the public groups that your team needs, so they're ready to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

## Allowed Creators for Hierarchy Levels

When you set up a planning hierarchy, you can control who creates marketing programs at each level. To allow access, add specific users, public groups, or profiles as creators. A user gets access as a named user, as a member of an allowed public group, or as part of an allowed profile.

## Reviewers for Compliance Controls

Each compliance control can name a default reviewer who evaluates the compliance reviews that the compliance control generates. A default reviewer is a user or a group. When the reviewer is a group, any member of the group can pick up the review.

## Groups and Profiles for Home Page Versions

Personalize the Marketing Planning and Operations home page for different audiences and assign each version to specific public groups or profiles. Create the public groups that you need first, so they're available when you assign a page. See [Override the Default Marketing Planning and Operations Home Page](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_page_overrides.htm&release=264.0.0&type=5 "The Marketing Planning and Operations Home page uses the Command Center Lightning page type, which supports personalization by user group and profile. Create different versions of the Home page and assign each to the right users. For example, show reviewers only their pending reviews, or give marketing managers a custom dashboard of top trending goals.").

#### See Also

- [_Salesforce Help:_ Create and Edit Public Groups](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&language=en_US)