---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4200b534a57ec6138b7432e9f45262a389cbff3cfc34104ad8d3dd6395c3e526
title: Control Who Sees the Record Research Component with a User Permission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_account_record_research_user_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_account_record_research_user_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26581c651ed92b9f4f61803f44fbf3f2ecb6cda3f2618be40edf24a189f58a3f
description: Give users access to the Record Research component by using the Record Research User permission. This Research Records permission set includes this permission so that you don't have to assign it manually, and you can assign users all of the necessary permissions to research records at once.
products:
  - Cross Cloud
release: "264"
---
# Control Who Sees the Record Research Component with a User Permission

Give users access to the Record Research component by using the Record Research User permission. This Research Records permission set includes this permission so that you don't have to assign it manually, and you can assign users all of the necessary permissions to research records at once.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited Editions with the Agentforce for Sales add-on, or is included in Agentforce 1 Sales Edition.

**When:** This user permission is available on a staggered basis starting in early November.

**Who:** To see the Record Research component, users need the Record Research User permission.

**How:** From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**. Assign the Research Records permission set, which contains the Record Research User permission, to the users who need the component.

Depending on when your org refreshes, the Record Research User permission can take up to 24 hours to become available in the Research Records permission set.