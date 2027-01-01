---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc3ffa3946eabe0bdfc8d18c5096e9ab1cbd0d8dde283d2d8c1ec661c5dc7522
title: Give Analytics Integration User Access to B2B Marketing Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_access_for_integrations_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_access_for_integrations_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf1ecabb0aabe750028de2ccc509a7a32e9686216389ea096ea5fe069212a887
description: The Analytics Integration User in your org facilitates the transfer of analytics data to B2B Marketing Analytics. For transfers to work properly, add field-level security to the Analytics Cloud Integration User profile.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Give Analytics Integration User Access to B2B Marketing Analytics

The Analytics Integration User in your org facilitates the transfer of analytics data to B2B Marketing Analytics. For transfers to work properly, add field-level security to the Analytics Cloud Integration User profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

Pardot Grade and Pardot Score aren’t standard fields. Install the Account Engagement AppExchange package to use these fields.

For each of these fields, set the field-level security to visible.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Object</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Fields</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event</td><td class="slds-cell-wrap" style="vertical-align:top;">Type</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Contact</td><td class="slds-cell-wrap" style="vertical-align:top;">Lead Source, Pardot Grade, Pardot Score</td></tr></tbody></table>

#### See Also

- [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US)