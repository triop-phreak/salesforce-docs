---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a27f7b73f9efa072c3a991d4400724b585dd1f7e9e12cb5cc3b834284289c41a
title: "Flow Screen Input Component: Search for Customer"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/flow_screen_input_component_search_for_customer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.flow_screen_input_component_search_for_customer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: affbb277bf7094b2544185d695a5042ebf12f409de636e7ed26c0f1c751945ef
description: Enable users to search Salesforce or an external data source for callers and customers as part of the identity verification process. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Flow Screen Input Component: Search for Customer

Enable users to search Salesforce or an external data source for callers and customers as part of the identity verification process. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)

Note This screen component requires Lightning runtime.

 
| ATTRIBUTE | DESCRIPTION |
| --- | --- |
| API Name | An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| Verification Context | As input, an Apex `id_verification.VerificationContext` record containing a verification process definition record, a record ID, and the name of the object to search. If the verification context includes the search type, the Search Type field isn't displayed to the flow user when the flow runs. As output, an Apex `id_verification.VerificationContext` record containing details about the selected search type. |
| Keywords | The keywords used to perform the search on the selected object. |
| Search Type | An Apex `id_verification.SearchFilter` record selected by the user. If the Verification Context attribute contains search type, this field isn't displayed to the flow user when the flow runs. |