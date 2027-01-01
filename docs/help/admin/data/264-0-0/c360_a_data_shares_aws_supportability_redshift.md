---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aec882f12570dd4e560bf46850fe3ea931d844eacd4f6ed492d502942a8f0754
title: Supported Regions for Amazon Redshift Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_shares_aws_supportability_redshift.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares_aws_supportability_redshift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2318df687412d77c8a9f733b0a898f4e78d962df8a85c1b337aae648af0b15ee
description: Data Cloud supports same-region and cross-region data sharing.
products:
  - Data 360
release: "264"
---
# Supported Regions for Amazon Redshift Integration

Data Cloud supports same-region and cross-region data sharing.

In same-region data sharing, both Data Cloud and Amazon Redshift are in the same region. In cross-region data sharing, Amazon Redshift can be in any region where data sharing is available. See [Regions where data sharing is available](https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html#limitations-datashare). To share data across regions, a resource link is created in one region that points to a database in another Redshift region.