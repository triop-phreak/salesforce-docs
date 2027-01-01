---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44ae2b9cdfbb4965ff86f44a492113c18308ad0357db05992837581860e215ae
title: Collating by Alphabetic Ranges (Example) (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_collating_by_alphabetic_rangesexample.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_collating_by_alphabetic_rangesexample.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c600981e8cf0e851100d2c19f8f210d6dca19addf14f12cdd67ce2d119da925a
description: "For the managed package runtime, suppose you want to assign Contacts into one of three buckets by last name such that:"
products:
  - Omnistudio
release: "264"
---
# Collating by Alphabetic Ranges (Example) (Managed Package)

For the managed package runtime, suppose you want to assign Contacts into one of three buckets by last name such that:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- I = Contacts whose last names begin with A-I
- J = Contacts whose last names begin with J-R
- S = Contacts whose last names begin with S-Z

Set up the matrix as follows:

![The input column, a range, is Last Name Starts With, and its values are I, J, and S. The output column is Group, with values A-I, J-R, and S-Z.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/activepricingmatrixex.png)