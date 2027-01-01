---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5cf1fe145efa5365260c2872dd9f03151716d5e3650ba5f96c05c5a55dd6215
title: "Flow Screen Input Component: Display Search Results"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/flow_screen_input_component_display_search_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.flow_screen_input_component_display_search_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88d05fd31b7db13e31b3776de36f488ec25bd412661cf5a37a52631f947d34ca
description: Display the results of searches for callers and customers to the CSR or CCA. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Flow Screen Input Component: Display Search Results

Display the results of searches for callers and customers to the CSR or CCA. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)

Note This screen component requires Lightning runtime.

 
| ATTRIBUTE | DESCRIPTION |
| --- | --- |
| Allow Next When No Search Results Found | Specifies whether to allow the contact center agent to proceed to the next screen when a search with the specified criteria produces no results. |
| API Name | An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| Search Criteria | An Apex `id_verification.SearchFilters` record that contains a search type and keywords. |
| Keywords | The keywords used to perform the search on the selected object. |
| Verification Context | As input, an Apex `id_verification.VerificationContext` record containing a verification process definition record, a record ID, and the name of the object to search. As output, an Apex `id_verification.VerificationContext` record containing the caller's identification verification context. |