---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb0326786ce802e0384ac1ab6a100244c66ef85593ffae856e01688de78aee24
title: Considerations for Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_prospect_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_prospect_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc3529125fc9618747fb48423b1d41d00c83701cf55b416f81177457c68899b9
description: When working with prospects in Marketing Cloud Next, keep these considerations in mind.
products:
  - Marketing
release: "264"
---
# Considerations for Prospects

When working with prospects in Marketing Cloud Next, keep these considerations in mind.

- The prospects that are converted to leads don't show up in the list view.
- After converting a prospect to an existing lead, only empty fields in the existing lead are overwritten by values in the prospect fields.
- When converting a prospect to a lead with Multi-Currency enabled in the org, if the annual revenue field is empty in the lead but populated in the prospect, the Currency ISO code and annual revenue of the prospect will replace those in the lead. If the prospect and lead have different currency codes, the prospect's currency code replaces the one in the lead to avoid currency conversion problems.
- If custom required fields are enabled for leads, you can't convert prospects into leads.
- You can't add a prospect to campaign as a campaign member.
- Prospects are not supported in Data Import Wizard.
- You can't clone or bulk delete prospects.
- The status values for prospects are the same as lead status values.