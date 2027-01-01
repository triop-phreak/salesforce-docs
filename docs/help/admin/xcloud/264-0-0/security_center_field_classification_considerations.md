---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33d8680ed070d76b567d0c81a11ba4722e7e2779f0d83f66bbe67ead12e189cc
title: Field Classification Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_field_classification_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30613613a1d995a46d99f5727bae6051dc245cc2f96666c4aaa9632935d7d9be
description: Make sure you understand these considerations for classifying fields and configuring the Field Classification Fields list.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Field Classification Considerations

Make sure you understand these considerations for classifying fields and configuring the Field Classification Fields list.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

- We run a scheduled one-time job to populate the lists of objects and their fields in your environment. It can take up to 24 hours before the job is run.
- Sensitivity levels and compliance categories must exist in Settings before any field can be classified. If defaults haven't been created yet, admins must do that first.
- System fields appear on the Classification table, but they are managed by the Salesforce platform and cannot be classified.