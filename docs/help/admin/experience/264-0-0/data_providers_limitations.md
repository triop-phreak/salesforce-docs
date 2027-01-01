---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91392eca724a086230e541cf1c71abe4bb939256be8dcb8caf6428abe81cda85
title: Data Provider Considerations (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/data_providers_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.data_providers_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c86b4f4e8d0ebcb4335d4125a89a96cf666a8ce5553c106a1c29451c2fc2560
description: When configuring data providers on an LWR site page, keep these considerations in mind.
products:
  - Experiences
release: "264"
---
# Data Provider Considerations (Beta)

When configuring data providers on an LWR site page, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Data Provider Configuration is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

- Operations supported when configuring a data provider are create, view, and delete.
- Reconfiguring an Apex data provider by modifying the Apex methods and parameters isn’t supported.
- If components such as reports and dashboards reference a data provider, then deleting this data provider can cause errors. Delete the references before you delete the data provider.
- When you configure multiple data providers for a page, you see only one data provider listed as Inherited Content for the component in the property panel.
- When you configure multiple data providers for a page, you see only one data binding expression for one data provider in the Text or Expression field in the property panel.