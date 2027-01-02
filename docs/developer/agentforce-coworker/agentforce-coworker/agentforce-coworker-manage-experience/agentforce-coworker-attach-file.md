---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f11b345241cbcd02099c4ffc81f831925538dd98f16e7d040c33aaef2c0e1e6a
title: Attach a File in Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-manage-experience/agentforce-coworker-attach-file.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-attach-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d19538caac6f7b899a0dd1983f18b0227acbc3a44d547591bc74dab71d846676
products:
  - Agentforce
---
# Attach a File in Agentforce Coworker

Attach a PDF or image to an Agentforce Coworker chat so Agentforce Coworker can use that file as context with your Salesforce data. Supported files are PDF (up to 25 MB) and JPEG or PNG (up to 3.75 MB). The file stays with the conversation, and only you can see it.

| REQUIRED EDITIONS AND PERMISSIONS |                                                  |
| :-------------------------------- | :----------------------------------------------- |
| Available in:                     | Enterprise, Unlimited, and Agentforce 1 Editions |
| To attach a file:                 | Agentforce Coworker User Permission Set Group    |

You attach a file from the chat. Dragging a file and pasting an image from the clipboard aren't supported. For type, size, count, and deletion limits, see [Agentforce Coworker Limits and Guidelines](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-about/agentforce-coworker-limits-and-guidelines.md).

1. Open an Agentforce Coworker chat.
2. Click the attach button (paperclip) and select a file.
3. Enter your request and send it.

The file stays with that conversation. Open the chat from conversation history to use the file without attaching it again.

## Considerations

Keep these behaviors in mind when you attach a file.

- Agentforce Coworker can also read a file that's in a record's Files related list. The same file types and size limits apply.
- Other users and Salesforce admins can't open a file that you uploaded. Uploaded files aren't automatically deleted, and you can't permanently delete them.
- File uploads aren't available for admin audit review.
- Usage-based licenses consume credits for file upload. How many credits you consume depends on the file size and question complexity. Seat-based and per-user-per-month plans don't consume credits for file upload. See [Billing Considerations for Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-about/agentforce-coworker-billing-considerations.md).
- Admins can't turn off file upload in Setup. To hide the attach button for your org, contact your Salesforce account executive. Request the change for each production org and sandbox. The setting doesn't apply to sandboxes created or refreshed from that org.

## Examples

Use file upload to work from a document you have on hand.

- Attach a photo of a business card and ask Agentforce Coworker to create the contact on the matching account.
- Attach a long contract and ask which customers it names. Agentforce Coworker lists the accounts and cites where it found them.
