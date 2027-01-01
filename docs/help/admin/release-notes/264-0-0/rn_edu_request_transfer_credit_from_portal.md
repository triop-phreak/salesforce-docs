---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b016b1b772cf6644555e66dc14ed813346428dc88f546c191c545cd37d85ecae
title: Accept Transfer Credit Requests from Current Students on an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_edu_request_transfer_credit_from_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_request_transfer_credit_from_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1ced564c8823e8e007172448d4c98e16b5fae96ff2bb47233899cd195db3c7b
description: Current students can request official transfer credit for prior learning directly from your Experience Cloud site. Students open the transfer credit application from a Unified Catalog service, add their prior learning, and submit a request, so they can pursue credit for prior learning throughout their time at your institution.
products:
  - Cross Cloud
release: "264"
---
# Accept Transfer Credit Requests from Current Students on an Experience Cloud Site

Current students can request official transfer credit for prior learning directly from your Experience Cloud site. Students open the transfer credit application from a Unified Catalog service, add their prior learning, and submit a request, so they can pursue credit for prior learning throughout their time at your institution.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where the Education Cloud license is enabled. Current students access the transfer credit application on an Experience Cloud site.

**Who:** Users with the Education Cloud Full Access permission set can set up transfer credit requests. Current students submit requests as Experience Cloud users.

**How:** Clone the TransferCreditPetitionWrapper Omniscript, create a Unified Catalog service that uses it as an intake form, and add the Unified Catalog component to your Experience Cloud site. A student opens the transfer credit application from the site, adds their prior learning, and submits a request. For setup instructions, see Set Up Transfer Credit Requests from an Experience Cloud Site.

#### See Also

- [_Salesforce Help_: Set Up Transfer Credit Requests from an Experience Cloud Site (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_transfer_credit_requests_from_site.htm&language=en_US)