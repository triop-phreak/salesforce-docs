---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06bdf5e940a5e6ed4292f1499f955c221da5a2f84ac90bf0be548f12b4c2189f
title: Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5c3946fd8a435a16f287667d0358d845b3cc72ff1198c58e3c1c30bcc42e109
description: "Built on the world’s #1 CRM platform, Financial Services Cloud enables financial services institutions to build trust by unifying the customer experience across channels, geographies, and lines of business—both commercial and consumer. Purpose-built industry functionality and the capabilities of Sales Cloud and Service Cloud enable financial services firms to increase employee productivity, accelerate time to value, and deepen customer trust with every interaction."
products:
  - Financial Services
release: "264"
---
# Financial Services Cloud

Built on the world’s #1 CRM platform, Financial Services Cloud enables financial services institutions to build trust by unifying the customer experience across channels, geographies, and lines of business—both commercial and consumer. Purpose-built industry functionality and the capabilities of Sales Cloud and Service Cloud enable financial services firms to increase employee productivity, accelerate time to value, and deepen customer trust with every interaction.

Financial Services Cloud provides your users with the tools that let them focus on high-value customer activities instead of routine, administrative tasks. As an admin, you get the trusted power, security, and scalability of the Salesforce platform—tailored to streamline implementation for financial institutions. Start with a Financial Services Cloud trial org. Connect data from your banking, portfolio management, financial planning, and other systems. And then configure the app to suit how your users like to work.

## Implementation Options

The default and recommended approach for implementing Financial Services Cloud is directly within the core Salesforce platform. Most of the features you need for your org are available without a managed package. This simplifies implementation and provides a more streamlined user experience.

If your use case requires features that are only available with a managed package, such as a dependency on an Independent Software Vendor (ISV) solution, you can find the instructions in our [Managed Package Installation Guide](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_preinstall_tasks.htm&language=en_US).

## Financial Services Cloud Managed Package and Standard Features

Financial Services Cloud at launch delivered features by using the managed package. However, starting in 2019, all features are delivered on the standard platform. Currently, the majority of the Financial Services Cloud features are available on the standard platform and don’t require the managed package to be installed.

A managed package is an installable collection of metadata designed to enhance your current Salesforce org. To add more value for customers, Salesforce periodically pushes updates to the package. This method makes sure that feature enhancements are delivered only to the customers who require them.

Here are a few limitations of the managed package.

- Involves additional implementation steps
- Needs a push upgrade for each release, which can cause it to be out of sync with standard release schedules
- Restricts the ability to leverage the latest innovations in the standard Salesforce platform
- Redirects innovation efforts towards maintenance tasks

Salesforce is consistently enhancing its architecture to incorporate more features directly into the platform, eliminating the need to install the managed package. This strategy to release standard features without installing the managed package aims to simplify and enhance the customer experience.

Many of the Financial Services Cloud foundational capabilities, such as Financial Goals, Financial Accounts Data Model, Groups and Households, and Rollups were made available in the Salesforce standard platform with Winter ‘23 and Summer ‘24. See [Considerations for Designing Your Financial Services Cloud Implementation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_impl_design_considerations.htm&type=5&language=en_US).

#### See Also

- [_Financial Services Cloud Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_api_access_and_usage.htm)
- [_Salesforce Release Notes_](https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm&language=en_US)
- [_Financial Services Cloud User Guide_](https://help.salesforce.com/s/articleView?id=ind.fsc.htm&type=5&language=en_US)