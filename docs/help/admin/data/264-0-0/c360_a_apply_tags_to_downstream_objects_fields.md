---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f166e93297e96f310e876b2b621014e19a49be4ae4e5ae7fe5f27e6e4e297010
title: Propagate Tags to Downstream Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_apply_tags_to_downstream_objects_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_apply_tags_to_downstream_objects_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 671bcbafd91031faa2c6e77b705c1873838b36954b66bf0c3c0ec3cd64fcf438
description: In Data 360, apply tags automatically from primary data objects to their related downstream objects to ensure consistent policy enforcement.
products:
  - Data 360
release: "264"
---
# Propagate Tags to Downstream Objects and Fields

In Data 360, apply tags automatically from primary data objects to their related downstream objects to ensure consistent policy enforcement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

 
| User permission needed |   |
| --- | --- |
| To propagate tags: | Data Cloud Architect permission set |

1. In Data Cloud, go to the Data Governance tab.
2. Click **Tagging Manager**.
3. Click **Propagate Tags**.
4. Select an object.
5. If you select a data model object or a calculated insight object, select a data space.
6. Select the object that you want to apply tags downstream to and click **Next**.
7. Review the selected objects, and click **Propagate Tags**.