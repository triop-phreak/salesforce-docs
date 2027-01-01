---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5f20ffe40e3cb2d00a0ab00ecf58922539cc68c6bbfb249d27fe523dc65dc9e
title: Data Cloud Considerations for Salesforce Foundations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/base_considerations_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.base_considerations_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a11aaae46d3894a1976313b080b066a6b237647c6dcc767e1a3ca3c4b4592ab
description: Data Cloud powers campaign segmentation and unified customer profiles for marketing and commerce use cases in Salesforce Foundations. With Data Cloud, users can take advantage of flexible consent data tools and create audiences for order confirmation emails and marketing messages.
products:
  - Cross Cloud
release: "264"
---
# Data Cloud Considerations for Salesforce Foundations

Data Cloud powers campaign segmentation and unified customer profiles for marketing and commerce use cases in Salesforce Foundations. With Data Cloud, users can take advantage of flexible consent data tools and create audiences for order confirmation emails and marketing messages.

Salesforce Foundations requires a compatible Data Cloud license. If you’re operating Data Cloud under a Customer Data Platform license, contact your Salesforce account executive. To determine whether you have a Customer Data Platform license, see [View and Manage Your Permission Set Licenses](https://help.salesforce.com/s/articleView?id=sf.users_permissionset_view.htm&language=en_US)

## Architecture Considerations for Multiple Salesforce Orgs

If you have multiple orgs, consider which ones must be provisioned with Data Cloud and which ones can be connected as Data Cloud One companion orgs. To access all Salesforce Foundations features, Data Cloud must be provisioned on the org where you want to enable Foundations. To better understand other considerations for architecture with multiple orgs, see [Data Cloud Architecture Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_architecture_strategy.htm&type=5&language=en_US).

## Segments

Although the Segments tab in the Marketing app is also available in the Data Cloud app, there are some differences to consider. Segments used with campaign flows in the Marketing app must use the default data space and segment on the Unified Individual object. If you upgraded from Starter or Pro Suite to another edition, we recommend that you continue to use the default data space and segment on the Unified Individual object to avoid issues.

To build segments with custom objects and fields, you must enable additional permissions. After you set up Data Cloud tools for Salesforce Foundations, see [Enable Object and Field Permissions to Access Salesforce CRM in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&type=5&language=en_US). Then, see [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&type=5&language=en_US) to include the object and fields in your data stream.