---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca3cb8bf0f78ddbfbf95a739afa491876eb7f15f711fa2f621ecc8d198356190
title: Set Up Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2d78c293e316cc1dad83ea653a4a06806409b367ad8b8b951e9004703e7732d
description: Enable Billing, assign the required permission sets, and set up features.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Billing

Enable Billing, assign the required permission sets, and set up features.

- **[Select Default Billing Treatment, Tax Treatment, and Legal Entity](https://help.salesforce.com/s/articleView?id=ind.billing_setup_default_records.htm&release=264.0.0&type=5)**  
    If there's no billing policy specified for order products, the default billing treatment defines how those order products are billed. The default tax treatment is used with all order products unless overriden on specific order products or tax policies. The default legal entity is used with quotes and orders to calculate taxes unless overriden for specific quotes and orders.
- **[Configure Context Definitions for Billing](https://help.salesforce.com/s/articleView?id=ind.billing_configure_context_definitions.htm&release=264.0.0&type=5)**  
    Context definitions in Billing act as a central data-mapping layer that helps information flow seamlessly from orders or external transactions into billing schedules. They transform data from Salesforce objects into a standardized format that enable the Billing APIs to read the details required to create accurate billing records. By configuring these context definitions, businesses can automate the transfer of custom field data.
- **[Add New Billing Fields to Page Layouts](https://help.salesforce.com/s/articleView?id=ind.billing_page_layout.htm&release=264.0.0&type=5)**  
    Provide users more context by adding new fields to the default page layouts each release.