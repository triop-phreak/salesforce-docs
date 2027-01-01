---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1e140bdfc3af7328c973d4ceaf16a246b53e8fb7a5ac9199ba65296873b0251
title: Set Up Flows for Opportunity Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_flows_for_opportunity_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_flows_for_opportunity_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f100d372330e869dd2d7b2b4e2a05ac243360698e5288db7574dd199ca6720f6
description: Clone and configure Education Cloud flows to create opportunities and convert leads based on academic interests.
products:
  - Education
release: "264"
---
# Set Up Flows for Opportunity Management

Clone and configure Education Cloud flows to create opportunities and convert leads based on academic interests.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To configure flows: | Education Cloud Full Access |

1. In Setup, find and select **Flows**.
2. Click **New Flow**.
3. Select **Use a Template**.
4. Select **EDU Cloud: Generate Opportunities from an Academic Interest**.
5. Click **Create**.
6. In Toolbox Manager, click **ErrorEmailAddess**.
7. In Value, enter your Salesforce admin's email address, and then click **Done**.
8. Save your changes.
9. Enter a flow label. Press Tab to automatically populate the API name.
10. Save and activate your flow.
11. Similarly, clone and update the EDU Cloud: Lead Conversion Academic Interest Updates flow.