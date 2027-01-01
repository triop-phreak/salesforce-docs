---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fde07b6053f39993a7a189db33b5d8a0b41e9680930521e3a858dabd1e7cbea
title: App Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/briefcase_builder_app_select.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_app_select.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e39f3334355e1583cd82d6919f75239aa8d3f7285a641e621ef7cac13ed2ac1c
description: Learn important considerations about selecting external client apps to associate with your briefcases.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# App Selection

Learn important considerations about selecting external client apps to associate with your briefcases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

With the Briefcase Builder wizard, you can select and specify record data from any app enabled for offline syncing with the Briefcase Priming API, such as the Salesforce Field Service app. Being selective in your app choices helps control the resources chosen for offline access and reduces the volume of data records. Depending on the desired workflow, you can assign multiple apps to a briefcase or assign multiple briefcases to an app.

Here are a few strategies to consider when organizing briefcases around apps.

- Determine what kinds of offline record data users need from a particular mobile app. Can you separate different types of users with different needs and then map apps to briefcases and configure briefcases data records appropriately?
- Organize briefcases and app selection groupings around the separation of duties, roles, or division of responsibility of your mobile workforce.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/images/icon_warning.png)

Warning Some apps aren't enabled for offline syncing. Check if the app supports briefcase priming before adding it to the briefcase.

To associate apps to a briefcase, on the final step of the New Briefcase flow, select the location of the app in the Search Applications dropdown, then click in the Select apps search bar field.

To search for an app, start typing the app name into the search bar, and then select it from the dropdown when it appears.