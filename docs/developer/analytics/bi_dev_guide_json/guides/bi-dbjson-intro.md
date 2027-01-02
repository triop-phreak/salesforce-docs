---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d92a27f3b896c44e599cdfcb58f0eb7dc120f49b90ccb92d85617ad7a0ab5ec
title: CRM Analytics Dashboard JSON Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-intro.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d01ce3a63cf251d102ccbf6ca3b85598f07e6e811713b4068a83278cd23718e6
products:
  - CRM Analytics
---

# CRM Analytics Dashboard JSON Overview

The easiest way to build a dashboard in CRM Analytics is to use the dashboard designer. However, if needed, you can further customize dashboards by editing their JSON files. The JSON defines the components of the dashboard and how they interact.

Modify a dashboard's JSON file to perform advanced customization tasks that can’t be accomplished in the designer’s user interface, like:

- Manually set up bindings to override the default faceting behavior and specify the relationships between the steps that aren’t bound by default.
- Set query limits.
- Specify columns for a values table.
