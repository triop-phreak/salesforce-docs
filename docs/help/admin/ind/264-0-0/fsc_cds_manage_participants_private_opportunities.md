---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7343c9d91ee744d155a3f866079a8f23a811c7d642ca65584bebaf716eee367
title: Manage Participants for Private Opportunities in Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_cds_manage_participants_private_opportunities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_cds_manage_participants_private_opportunities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6bb858dfbf984bf833978dfeb1ccc27421fd863c918692819715ea8a9497399
description: Private opportunities behave differently from other objects that use Compliant Data Sharing. When an opportunity is private, it can’t be shared using Compliant Data Sharing and you can’t assign opportunity participants to an opportunity that’s set to Private.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Participants for Private Opportunities in Compliant Data Sharing

Private opportunities behave differently from other objects that use Compliant Data Sharing. When an opportunity is private, it can’t be shared using Compliant Data Sharing and you can’t assign opportunity participants to an opportunity that’s set to Private.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

If an opportunity record has opportunity participants with the associated share table entries, the share table records are deleted when Private is enabled for the opportunity. The opportunity participant records aren’t deleted when Private is enabled for the opportunity.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_note.png)

Note We recommend that you delete all opportunity participants for an opportunity before you enable Private for that opportunity.

To share a previously private opportunity by using Compliant Data Sharing:

- Delete and recreate the opportunity participant.
- Edit the opportunity participant record, deselect **Active** and save your work. Then edit the same opportunity participant record, select **Active**, and save your work.