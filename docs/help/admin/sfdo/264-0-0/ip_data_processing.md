---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb45f2d66e1bf0bce791b5fa326d01034ff783fb91b905ca57fcff8138550b4
title: Restrict Data Processing in IP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ip_data_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ip_data_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ee004818ac5716d75fd7bebfa811e4156c22b2b9168a5e7ff391fd75b589129
description: How to restrict data access to comply with certain data protection and privacy regulations.
products:
  - Nonprofit
release: "264"
---
# Restrict Data Processing in IP

How to restrict data access to comply with certain data protection and privacy regulations.

- **[Restrict Data Processing](https://help.salesforce.com/s/articleView?id=sfdo.ip_data_processing.htm&release=264.0.0&type=5)**  
    To comply with certain data protection and privacy regulations, you may be required to restrict certain of your constituents' data within Salesforce, including for Insights Platform.

## Restrict Data Processing

To comply with certain data protection and privacy regulations, you may be required to restrict certain of your constituents' data within Salesforce, including for Insights Platform.

We offer the following examples of common requests and considerations to help you plan how best to honor constituent requests around restrictions of data processing. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

Keep in mind that addressing constituent requests, including those provided for under the GDPR, can be challenging. A one-size-fits-all strategy may not always work, and you may need to adjust your approach when balancing organizational needs and legal obligations. For example, if exporting personal data to satisfy a GDPR data portability request may violate someone else’s rights, you might consider narrowing the fields in scope rather than exporting all data. If deleting personal data to satisfy a GDPR erasure request may conflict with other requirements around record preservation, you might consider anonymizing certain fields rather than wholesale deletion.

As always, there are pros and cons to each approach, including legal and business impacts and risks, and you are responsible for your own compliance obligations in your use of the Salesforce Services and Salesforce.org applications. You should work with your advisors, including legal counsel, to determine whether you are covered under a legal requirement, and come up with a compliance plan that’s best for your organization.

Salesforce resources:

- [Restriction of Processing: Restrict How to Process Personal Data](https://help.salesforce.com/articleview?id=restriction_of_processing.htm&type=5)
- [Export Backup Data](https://help.salesforce.com/articleview?id=admin_exportdata.htm&type=5)
- [Export results of SOQL query from workbench](https://help.salesforce.com/articleview?id=000205697&type=1)
- [Export Data with Data Loader](https://developer.salesforce.com/docs/atlas.en-us.208.0.dataloader.meta/dataloader/exporting_data.htm)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-insights_platform-264-0-0-production-enus/7926c40a-f617-4a47-9764-2ce4b6c2d394/images/icon_important.png)

Important Remember to review both Salesforce Platform documentation AND Salesforce.org product-specific documentation. In addition to the information in this table, review:

- [Restrict Data Processing for Sales Cloud](https://help.salesforce.com/articleview?id=restriction_of_processing_sales.htm&type=5)
- [Restrict Data Processing for Salesforce Platform](https://help.salesforce.com/articleview?id=restriction_of_processing_platform.htm&type=5)