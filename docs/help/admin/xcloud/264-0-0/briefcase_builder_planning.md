---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24a1af3cef35b49a833ec29f9dfe9a1aa4c55b277fd4e3d46122af5f9e46b80f
title: Briefcase Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/briefcase_builder_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bd04b6401c43b28cb60cef0822f51ef00d144967db95517ac2edd37de008acf
description: Before you create briefcases, keep in mind a few considerations to plan which records go into each briefcase.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Briefcase Planning

Before you create briefcases, keep in mind a few considerations to plan which records go into each briefcase.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

With Briefcase Builder, you can have up to five active briefcases and up to 50,000 records per user primed for offline access across those briefcases. When you create a briefcase, you assign the users or groups that have access to the briefcase’s records, and you select which apps are connected to the briefcase. These decisions can constrain where or for whom you can use a briefcase.

- Consider your use cases for accessing records offline.
- Consider the roles or teams that interact with records offline to support your use cases.
- Among the roles or teams that access records offline, consider the requirements for the records that the roles or teams can or can’t view.
- Consider the apps that each role or team uses to view records offline.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/images/icon_example.png)

Example

All your field technicians need offline access to information about the service appointments assigned to them. They also need access to the related asset and case information.

Experienced field technicians also get customer questions about services, so they need offline access to your product information. To accommodate these needs, create two briefcases.

- One briefcase for all field technicians. Add the Service Appointment, Asset, and Case objects to the briefcase as related object rules. Assign the briefcase to the group that represents all field technicians.
- One briefcase for the experienced field technicians. Add the PricebookEntry object to the briefcase. Assign the briefcase to the group that represents experienced field technicians.