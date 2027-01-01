---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbb02e3547c1df5b18edfc0ac98c2a27b37a025e965fe392ee3dffd449c76983
title: Build Reports for Vlocity Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_build_reports_for_vlocity_attributes_26718.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_build_reports_for_vlocity_attributes_26718.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e12e45a4fa7dfd60a49d95b2295803e89d554d956e4306b5d7a6f478c92ff560
description: You can create and display reports on Vlocity Attributes. For example, to see what concerns are trending for your customers, you can display a chart of all attributes under the Noted Concerns category.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Build Reports for Vlocity Attributes

You can create and display reports on Vlocity Attributes. For example, to see what concerns are trending for your customers, you can display a chart of all attributes under the _Noted Concerns_ category.

To create attribute reports, you must enable reporting on attribute objects.

Most reports that you build for attributes can use the Attribute Assignments with Attribute report type, because this type enables you to filter attribute categories and attributes by object. The Attribute Assignments object is the intersection between object and attribute. For example, using this report type, you can report on all accounts with attributes in the Noted Concern category, or all contacts who are interested in golf and tennis.

To enable reports for attribute objects, perform the following steps:

1. From **Setup**, click **Create**, then click **Objects**, and then click **Attribute Assignment**.
2. Click **Edit**.
3. From the **Optional Features** section, click **Allow Reports**.
4. Click **Save**.
5. Repeat for the Vlocity Attribute and Vlocity Attribute Category objects.