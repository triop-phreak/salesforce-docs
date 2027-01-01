---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eab6dce5a950956c2d4809ef38152fd63251f00a0423c00191d7776b70b03b2f
title: Considerations for Using Member Engagement Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75dea2fb548127102016bd7fb95b7ac95e9967a201d68a35fc775ee2b3e61659
description: Keep these points in mind when working with Member Engagement widgets.
products:
  - Loyalty Management
release: "264"
---
# Considerations for Using Member Engagement Widgets

Keep these points in mind when working with Member Engagement widgets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Images

- Check the size of images and ensure that the images fit in the real estate available on the widget.
- Ensure that the image URLs that you use aren’t placed behind authentication.

## Widgets on Experience Cloud Site Pages

- [Provide customers and members permission to view widgets on site pages](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_community_profiles_for_flexcards_42091.htm&type=5&language=en_US).
- Provide customers and members the permission to view and update data site pages.
    
    For example, customers need the Create permission on the Loyalty Program Member object and the Person Account object to join a loyalty program by using the Join Program widget template. Members need the View permission on the Transaction Journal object to view their recent transactions on the View Transaction History widget.

## Benefit Selection on Select Member Benefits Widget

Currently, members can’t select benefits on widgets that are cloned by using the Select Member Benefits widget template.