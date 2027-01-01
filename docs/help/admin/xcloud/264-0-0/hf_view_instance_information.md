---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f43bf11ce2f076a507f860b2d0ffb2c30143b1ef2e665b38b1f41727ba8c333f
title: View Instance Information for Your Salesforce Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_view_instance_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_view_instance_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c099c74be0d88efa1171e999fd8975a00f123aa3617c5439f364bbd143af367d
description: Find your Salesforce instance name in Company Information or on the Salesforce Status site, and learn how to tell whether your instance is on Hyperforce.
products:
  - Cross Cloud
release: "264"
---
# View Instance Information for Your Salesforce Organization

Find your Salesforce instance name in Company Information or on the Salesforce Status site, and learn how to tell whether your instance is on Hyperforce.

Find your Salesforce instance name in [Company Information](https://help.salesforce.com/s/articleView?id=sf.company_information_fields.htm&type=5&language=en_US) or by visiting Salesforce [Status](https://status.salesforce.com/). To view details about your instance such as location and maintenance windows, visit [my.trust.salesforce.com](https://my.trust.salesforce.com).

## View Instance in Company Information

View which instance your org is on in Company Information.

1. From Setup, in the Quick Find box, enter and then select Company Information.
2. Find the **Instance** field in the Organization Detail section.

Instance names that start with two letters, such as AP0, are hosted on Salesforce-managed first-party infrastructure. Instance names that start with three letters, such as GBR10, are hosted on Hyperforce infrastructure.

A trailing S in the instance name indicates a sandbox org. For example, JPN156S is the sandbox instance corresponding to production instance JPN156.

To find out whether your Hyperforce instance is on AWS or GCP, contact Salesforce Customer Support. For more information, see [Where Is My Salesforce Instance Located?](https://help.salesforce.com/s/articleView?id=xcloud.hf_where_is_my_instance.htm&release=264.0.0&type=5 "Learn how Salesforce hosts orgs on first-party and Hyperforce infrastructure, and find the countries, public cloud providers, and regions where Hyperforce instances are located.")

## Find Instance by Domain Name

If you know your domain name, use the Trust Status page to search and find your instance.

1. Navigate to [status.salesforce.com](https://status.salesforce.com/).
2. Enter your domain name in the search bar, and then press Enter.
3. In the results, your instance is listed next to your domain name. For example, if the result is `TEST | NA01`, your org's instance is **NA01**.