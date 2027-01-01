---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7b069c88e72cfc286874ce8eab3658806efc0c4f1f7d55dfa3eaa5c2584817e
title: Search for Large Group Census Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_search_for_large_group_cecnsus_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_search_for_large_group_cecnsus_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ac5adbb9894024d1d987f055190dc7d1eac1031b08488be6cb08b66ac538396
description: Quickly find census member details during large group enrollment and quoting by using the Search box in the Enrollment Census Lightning Web component and Quote Census Lightning web component respectively.
products:
  - Insurance
release: "264"
---
# Search for Large Group Census Members

Quickly find census member details during large group enrollment and quoting by using the Search box in the Enrollment Census Lightning Web component and Quote Census Lightning web component respectively.

From an Account page or Quote page, enter the name of the census member you want to search for in the Search box.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Underscore and Percent characters are not supported in the search criteria.

All the member records whose FirstName or LastName start with search criteria appear in the search results.

When the search results are more than the page size, a list of matching records are shown with pagination.

![Search results with pagination](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/search1.png)

When the search string matches only with a primary member, the primary member and their dependents are shown in a collapsed accordion view.

![Search results that show primary member and associated dependents](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/search2.png)

When you search for a dependent member, the related primary member and their dependents are shown in an expanded accordion view.

![Search criteria with dependents and primary members](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/search3.png)

If the search doesn’t return any matching records, a message appears stating that there are no search results found.

![Message that states there are no search results found](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/search4.png)