---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc55b156cba2c8fbe9a5d38c02ac720b9e30f47054c2a850e8cd29f2fa581547
title: Facebook Public (Competitive) API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_fbpublic.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_fbpublic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c181b68b4902a852c6b604823d8cfbf11553427362e87be893fe533c139ab405
description: The Facebook Public Connector retrieves public data such as page likes, post reactions etc.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Facebook Public (Competitive) API Connector

The Facebook Public Connector retrieves public data such as page likes, post reactions etc.

- Channel: Social, Competitive

## Prerequisites

Valid Facebook user & password

## Details

- Not all fields are mapped automatically. If you wish to include a certain field that's not mapped by default, use Manual Mapping.
- Since the Facebook Public Connector retrieves public data such as page likes, post reactions etc. validate your data by comparing it to these values for the relevant element you’re tracking on the Facebook platform.
- All the measurements in the Facebook Public Connector are LIFETIME measurements.
- Since the Connector retrieves only the current date's data, you won’t be able to reprocess past dates in Facebook Public streams.

## Extended Properties

- Enter the Facebook Pages you want to track. You can enter up to 5 pages separated by a comma. You can use both page IDs and page names.
- The page name can be copied from the URL.