---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7d46259327f789a55e68fed5cb21602c940a802f8e24b27031d53c22565a1a8
title: Before You Install an AppExchange Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pkg_subscriber_before_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pkg_subscriber_before_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04b3475f1646b9f8e609c0edb166b893c6452708a5db8eb01539ad5c82e4b16f
description: Before you install a managed package from AppExchange, review any limits or requirements, and consider trying a Test Drive first.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Before You Install an AppExchange Package

Before you install a managed package from AppExchange, review any limits or requirements, and consider trying a Test Drive first.

## Take a Test Drive

A test drive is a fully functional Developer Edition Salesforce environment that contains the managed package. Go to [AppExchange](https://appexchange.salesforce.com/), find a solution, and click **Test Drive** to try out the solution before you install it.

## Verify Requirements

Every package has its own requirements. To verify that a package is compatible with your Salesforce org, review any requirements listed in the solution’s listing.

## Understand Edition and Org Limits

Consider how installing a managed package impacts edition and org limits in each of these scenarios.

 
| Scenario | Impact on Edition or Org Limit |
| --- | --- |
| Custom objects, custom fields, tabs, and apps from a managed package installed from AppExchange. | These components don’t count against your edition allocation, but they do count against the total limit for your Salesforce org. |
| Custom objects, custom fields, tabs, and apps from a managed or unmanaged package not publicly listed on AppExchange. | Custom objects, custom fields, tabs, and apps count against the allocation for your Salesforce edition. |
| Components from an expired or suspended managed package. | Custom fields in an expired or suspended package count against the custom field limit for your Salesforce edition. To fix this issue, reactivate your license or uninstall the package. |
| Data stored in the records associated with custom objects in managed packages. | Record data counts against your org’s data storage limit. |