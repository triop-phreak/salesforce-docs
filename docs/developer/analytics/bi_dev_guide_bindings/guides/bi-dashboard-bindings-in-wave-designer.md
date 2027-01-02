---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 771e5315022383c4b3f15e5ae01c131652ee3b5f051aba6838f46e45dc36d5c0
title: Interactions in Dashboards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_bindings/guides/bi-dashboard-bindings-in-wave-designer.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-in-wave-designer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bafcdbd5c43bd53f0f7881b9e1a700b97e18eadb6aa601680c01cf3aa6cb6ea
products:
  - CRM Analytics
---
# Interactions in Dashboards

The dashboard designer treats selection and results interactions the same. Both types of interactions operate on tabular data and return complete rows, even for columns not used in widgets. The dashboard designer treats multiple selections as tabular data and single selections as a single row of tabular data. The designer expresses each row of tabular data in the form of an array of objects, where each object is keyed by the column name.
