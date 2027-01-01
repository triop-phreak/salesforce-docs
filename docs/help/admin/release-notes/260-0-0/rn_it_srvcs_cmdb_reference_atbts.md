---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f550a069212ae36b5fe62cecbc020b27cfd61b9f9e383fcbef236da7f64d076a
title: Extend Attribute Configuration with Lookup Relationship Type in Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_it_srvcs_cmdb_reference_atbts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_cmdb_reference_atbts.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06250dfd2be105c3ac3bcba8188e64df7081198c29364aa1a46a79bd9540906a
description: Bring richer business context into CMDB by creating lookup relationship attributes that link Configuration Items (CI) to important Salesforce objects such as accounts, cost centers, and business units. Use these attributes to remove duplication and allow CI data to reflect organizational structures accurately. Teams gain deeper insights into ownership, financial alignment, and business dependencies directly from the CI records.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Extend Attribute Configuration with Lookup Relationship Type in Attributes

Bring richer business context into CMDB by creating lookup relationship attributes that link Configuration Items (CI) to important Salesforce objects such as accounts, cost centers, and business units. Use these attributes to remove duplication and allow CI data to reflect organizational structures accurately. Teams gain deeper insights into ownership, financial alignment, and business dependencies directly from the CI records.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service where Salesforce CMDB and Service Graph is enabled.

**Who:** To create configuration item types and attributes, users must have the IT Service Configuration Item Type Manager permission.

**Why:** Organizations store important financial and organizational data in important Salesforce objects. Lookup relationship attributes let teams bring this context directly into CMDB without duplication.

**How:** From the App Launcher, open the Salesforce CMDB & Service Graph app. In the navigation pane, go to **CI Attributes Manager**. When you create a new attribute, select **Lookup Relationship** as the Type. Select the required Salesforce object from **Reference Object** and assign the attribute to CI types that require this relationship.