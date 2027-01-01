---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a10e002d677336cab62b8170c6672e8eaa11a57669f0734b4c63e90581aa1357
title: Segment App Configs using the Traditional Method for App Config Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_segments_trad_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_trad_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78661b56cb3100d7e1aa0a42eb699672dd9144b7afb263dba2478246e60a8dc0
description: Assign app configurations to associates and roles through the Point of Sale CMS interface, enabling customized app experiences.
products:
  - Commerce
release: "264"
---
# Segment App Configs using the Traditional Method for App Config Segmentation

Assign app configurations to associates and roles through the Point of Sale CMS interface, enabling customized app experiences.

## Assign an App Config to an Associate

1. In CMS, go to **Store Management** | **Associates** | **Associates**.
2. Edit an associate by clicking on the pencil icon to the right.
3. Under App Configuration, select the app config for the role.
4. Click **SAVE**.

## Assign an App Config to a Role

1. In CMS, go to **Store Management** | **Associates** | **Associate Roles.**
2. Edit an associate by clicking on the pencil icon to the right.
3. Under App Configuration, select the app config for the role.
4. Click **SAVE**.

## Assign a Role to an Associate

1. In CMS, go to **Store Management** | **Associates**.
2. Edit an associate by clicking on the pencil icon to the right.
3. Under Associate Role, select a role for the associate.
4. Click **SAVE**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip For instructions on how to create associates, read [Point of Sale CMS Store Associate Custom Roles](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_roles.htm&release=264.0.0&type=5 "Create custom roles for store associates in Point of Sale CMS so that you can establish approval policies.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Role-specific app config mapping will not work in offline mode. In offline mode, the app config will default to the last app config that was set when the app was in online mode.