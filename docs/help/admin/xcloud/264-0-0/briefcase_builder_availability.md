---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b915369db42ef3cdf114d2047108b3c3c8b66fbd074223fa348c3ce865ade2f2
title: When to Use Briefcase Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/briefcase_builder_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c62a2e5252c0b09e2578325de825bb812e827a73013e87f4ac15be902b0b82c
description: Learn the ways that Briefcase Builder can complement your Salesforce-connected mobile app.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# When to Use Briefcase Builder

Learn the ways that Briefcase Builder can complement your Salesforce-connected mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

A _briefcase_ is a set of rules and filters that select records to prime for offline use. Using Briefcase Builder, you can create and manage your organization’s briefcases. By connecting a briefcase with a [compatible mobile app](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_compatible_apps.htm&release=264.0.0&type=5 "Learn the prerequisites for mobile apps that you can connect with a briefcase."), you can enable your mobile workforce to access the most relevant records, even while offline.

You can use a briefcase with your mobile app when:

- Your mobile workforce requires a large volume of records to be viewable offline. Briefcase Builder supports up to 50,000 records that can be retrieved offline.
- Your mobile workforce requires information stored in both standard and custom Salesforce objects.
- Your mobile workforce requires information stored across different but related objects. When you create a briefcase, you can create related rules that select records to prime across objects so that your end users can seamlessly access information across objects while offline.

#### See Also

- [Related Object Rules](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_related_record_priming.htm&release=264.0.0&type=5 "To give your briefcase users access to related records across different objects, set up related object rules.")