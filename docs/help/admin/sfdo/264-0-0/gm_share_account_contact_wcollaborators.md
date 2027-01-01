---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03e35b4295274e25fa8e2cfb29748f96ca8a8ba60d8558f40c019278e8eca018
title: "Grants Management: Share Account and Contact with Collaborators (Sample)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_share_account_contact_wcollaborators.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_share_account_contact_wcollaborators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b455f299bde57acc4567f2d1958c56ff1fe0a0823c1a71baf49242356f16736
description: Learn what's included in the flow that shares the Applying Organization and Applying Contact with a Funding Request Collaborator.
products:
  - Nonprofit
release: "264"
---
# Grants Management: Share Account and Contact with Collaborators (Sample)

Learn what's included in the flow that shares the Applying Organization and Applying Contact with a Funding Request Collaborator.

Use the Grants Management: Share Account with Collaborators (Sample) flow so collaborators can see information about the Applying Organization and Applying Contact in the grants portal.

The Share Account and Contact with Collaborators (Sample) flow:

- Assumes Contact sharing is set to Controlled by Parent.
- Isn't active by default. Activate and test this flow in a sandbox before using it in production. Record sharing in Salesforce is highly dependent on your org's configuration.

 
| Flow Element | Action |
| --- | --- |
| 1\. Start | Starts the flow when a collaborator accepts an invitation to collaborate. |
| 2\. Decision: Share Applying Organization? | Checks if the Applying Organization should be shared with the Funding Request collaborator. |
| 3\. Assignment: Set Applying Organization Sharing | Defines what Applying Organization information to include. |
| 4\. Assignment: Add Applying Organization Sharing to List | Adds the information about what to share to a list. |
| 5\. Decision: Share Applying Contact Account? | Checks if the Applying Contact's Account should be shared. |
| 6\. Assignment: Set Applying Contact Account Sharing | Defines what about the Applying Contact's Account to include. |
| 7\. Assignment: Add Applying Contact Account Sharing to List | Adds the information about what to share to a list. |
| 8\. Create Records: Insert Account Shares | Using the lists generated in previous steps, adds the Applying Organization and the Applying Contact's Account to the public group to share the Funding Request and related records. |

![Share Account with Collaborators sample flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/flow_share_acct_contact.png)