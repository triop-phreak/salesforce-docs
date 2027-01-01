---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4671c9f28fc05ab49d51e957d726b410acd854557c1fdf26c8b049ce81385b0c
title: "Flow Screen Input Component: Display Verification Results"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/flow_screen_input_component_display_verification_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.flow_screen_input_component_display_verification_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 295a3bbeef59e1f3e5e41508cb07d7f28b2b7590ee1b3916f48e7688a4e85cb6
description: Display a message to a CSR or CCA indicating that verification was successful. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Flow Screen Input Component: Display Verification Results

Display a message to a CSR or CCA indicating that verification was successful. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)

Note This screen component requires Lightning runtime.

 
| ATTRIBUTE | DESCRIPTION |
| --- | --- |
| API Name | An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| Automatically Navigate to Details | Indicates whether the subtab with the caller details is automatically opened when the identity is verified. |
| Enable Secondary Message Hyperlink | Indicates whether a hyperlink in the secondary message is active. |
| Secondary Message | The message to display in the flow screen beneath the primary message. |
| Primary Message | The primary message displayed in the flow screen. |
| Initial Object Name | The object for the record selected in the initial search. |
| Initial Record ID | The ID of the selected record from the initial search. |
| Initial Record Name | The name of the person whose identity was verified. |
| Verification Failed | Indicates whether the verification process failed. |
| Linked Object Name | The object for the record selected in the associated search. |
| Linked Record ID | The ID of the selected record from the associated search. |
| Linked Record Name | The name of the associated person whose identity was verified. |
| Linked Verification Context | The identity verification context for the customer by using the specified identity verification process definition. |
| Primary Verification Context | The identity verification context for the customer or the customer's representative by using the specified identity verification process definition. |