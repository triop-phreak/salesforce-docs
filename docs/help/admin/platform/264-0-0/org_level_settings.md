---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3db83820291fa6df3c76d31f22b55acb4a87eac96751a33e80cff87a63f7ed97
title: Org-Level Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/org_level_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.org_level_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f071acb40d4c856740a02af0d0e84a4a8d47942bb33bfcb9df6a12e3e0e0bd55
description: Configure Org-Level settings for data masking outside of Objects and Fields.
products:
  - Salesforce Platform
release: "264"
---
# Org-Level Settings

Configure Org-Level settings for data masking outside of Objects and Fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Select from these three settings.

- To delete all case comments in the sandbox, select **Delete Case Comments**.
- To delete all data in the EmailMessage object in the sandbox org, select **Delete All Email**. EmailMessages that reference records that don’t exist aren’t deleted. Such orphaned emails must be purged in the production org before creating your sandbox. For more information about purging emails, see [Error 'Insufficient Access' and considerations for delete of EmailMessage records](https://help.salesforce.com/articleView?id=000323372&language=en_US&type=1&mode=1).
- To delete all chatter data in the sandbox, select **Delete All Chatter**.