---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d843de8c3bc20d661a36912b63d38d5929083f2ddae050d531d46382f4c3c104
title: Flag and Fix Outdated Employer Data with Secondary Research Data Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_airr_post_research_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_airr_post_research_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ec6485e9bd9a23d297d927020cff606da57f423d64f4711319781015fafadb3
description: When AI Relationship Research detects that a contact's or lead's current employer doesn't match the associated account in your CRM, it flags the discrepancy directly on the relationship graph. Users can open the flagged node to identify the correct employer and resolve the conflict.
products:
  - Cross Cloud
release: "264"
---
# Flag and Fix Outdated Employer Data with Secondary Research Data Validation

When AI Relationship Research detects that a contact's or lead's current employer doesn't match the associated account in your CRM, it flags the discrepancy directly on the relationship graph. Users can open the flagged node to identify the correct employer and resolve the conflict.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To use AI Relationship Research, your org requires an AI Relationship Research license, a provisioned Data 360 org, and Einstein Generative AI enabled. Assign the AI Relationship Research Admin permission set to admins who set up and configure the feature, and the AI Relationship Research User permission set to end users who generate and view relationship insights.

**How:** From Setup, go to AI Relationship Research and create a configuration that includes secondary research validation. Select **Contact** or **Lead** as the anchor object, select the CRM and Web data sources, and then enable the Employer Verification validation rule. Add the validation-enabled AI Relationship Research component to the Contact or Lead record page. At runtime, a warning icon appears on any relationship graph node where the employer information doesn't match. Users can select the node to review the discrepancy, click **Review & Resolve**, choose the correct employer value, and confirm the update.

#### See Also

- [_Salesforce Help for AI Relationship Research_: Secondary Research Data Validation](https://help.salesforce.com/s/articleView?id=xcloud.airr_secondary_research_validation.htm&language=en_US)