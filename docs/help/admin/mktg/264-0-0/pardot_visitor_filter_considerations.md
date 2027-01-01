---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2ad2b3552adc6a27d98cb2b745ac1d2de259b5df684f65dfea9c4dc194856f4
title: Considerations for Visitor Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_visitor_filter_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_visitor_filter_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a1a13a1b45bc9ed313fca064616a8d9048f02e7cd1d38a2fd4c3f76ef4cf1d2
description: Keep these considerations in mind when using filters.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Visitor Filters

Keep these considerations in mind when using filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

- New filters evaluate and apply to visitors from the previous 90 days, but activities and visits from the previous 90 days aren’t affected. However, the new filters do apply to all future activities or visits of the filtered visitors.
- A filter goes into effect for new visitors immediately after the filter is created. For visitors related to a specific IP address or hostname, the filter considers up to 90 days of previous engagement.
- Filtering by hostname filters only the domain of the visitor hostname, not the prospect’s email domain.
- When a filter is created, autoresponders, notifications, email completion actions, and other actions, including scoring actions, associated with filtered activities don’t fire.
- Some system-generated filters are available by default. These filters are marked with the prefix `[PD-SYS]` and remove activities associated with email security scanners. If you don’t want to filter scanner activities from reports and triggers, you can remove the filters.
- Filters don’t work on unsubscribe link clicks in emails. If a bot or email security scanner clicks the unsubscribe link, it unsubscribes that prospect.