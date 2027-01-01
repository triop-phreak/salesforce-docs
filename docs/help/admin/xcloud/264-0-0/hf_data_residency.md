---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09fcc7f226b8f56e9926032ec4724b2f40f66834cd8e43be6f693b2f9c993d3b
title: Hyperforce Data Residency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_data_residency.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_data_residency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 299422d23ed3fdfb80aa1feecca569bcd98a1437dd5e9e98c3202923134e0db1
description: Learn where Hyperforce stores customer data, what local data storage means on Hyperforce, and the countries where Hyperforce is available.
products:
  - Cross Cloud
release: "264"
---
# Hyperforce Data Residency

Learn where Hyperforce stores customer data, what local data storage means on Hyperforce, and the countries where Hyperforce is available.

In general, customer data is stored in the country where their org is located, provided that the services the customer is using are available in that Hyperforce country. There may be scenarios where a product has multiple components that run in different countries, or includes integrations to services not yet on Hyperforce, or on a different Hyperforce substrate.

It's important to review the [Infrastructure and Sub-processors Documentation](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/salesforce-infrastructure-and-subprocessors.pdf) for the services you're using to understand where data is located. Additionally, please note that there may be customer data that is stored outside of a particular country for support purposes and to run and operate the services. Non-customer data, such as Salesforce controller data, could leave the country. Salesforce does not prevent the customer themselves from moving customer data.

Local data storage of products currently in Hyperforce means that customer data is stored _at rest_ in the country, and that Salesforce won't relocate it. Data can be transferred out of the country for processing, or because the customer implements an action that moves the data. [Hyperforce Operating Zone](https://www.salesforce.com/platform/public-cloud-infrastructure/operating-zone/) (HF OZ) is a paid offering built on Hyperforce that provides customers with greater control over what data gets transferred out of the countries/regions in which HF OZ is supported. HF OZ is available only for Hyperforce on AWS.

Hyperforce is currently available on AWS in Australia, Brazil, Canada, France, Germany, India, Indonesia, Israel, Italy, Japan, Singapore, South Africa, South Korea, Sweden, Switzerland, United Arab Emirates†, the United Kingdom, and the United States for products built on the Salesforce platform.

† Due to recent disruptions to [AWS infrastructure in the Middle East](https://health.aws.amazon.com/health/status), Hyperforce United Arab Emirates (ARE) instances are currently located in the European Union.

Salesforce plans to make Hyperforce available on GCP in the United States in November 2026, and in the EU in Q1 2027, subject to our [Safe Harbor](https://investor.salesforce.com/financials/safe-harbor/default.aspx) disclosures.

Not all products are available in all countries or to all customers. Any roadmap and planned countries information shared by Salesforce is for informational purposes only and is not a binding commitment on Salesforce to make Hyperforce available in such countries. Salesforce may change its plans at its sole discretion, and you should not rely on this possibility when entering into any agreement or making any purchasing decision with Salesforce.