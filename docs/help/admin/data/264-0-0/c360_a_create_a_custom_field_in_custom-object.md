---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 549031768d926dde774ebe11254eb111ca2ba39db7d4a988e5d9312f5dc70800
title: Create a Custom Field for a Custom Object in Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_custom_field_in_custom-object.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_custom_field_in_custom-object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 130e03aec7c53c630a5deb8033ed290ac80ae85cc605eb34a6030afd9a41249d
description: Add custom fields to your custom objects. You can capture your unique business data by storing it in custom fields. When you create a custom field, you can configure where you want it to appear and optionally control security at the field level.
products:
  - Data 360
release: "264"
---
# Create a Custom Field for a Custom Object in Data Cloud

Add custom fields to your custom objects. You can capture your unique business data by storing it in custom fields. When you create a custom field, you can configure where you want it to appear and optionally control security at the field level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

1. Click **Setup**.
2. Click **Object Manager** and select your custom object.
3. Click **Fields & Relationships**.
4. Click **New**.
5. Select the field type, then click **Next**.
6. Enter the field label and starting number, and then click **Next**.
7. Select the profiles that can access the custom field, and then click **Next**.
8. Select the Dynamic Forms-enabled Lightning record pages that should include the field, then click **Next**.
    
    If you don’t have any Dynamic Forms-enabled Lightning record pages for the object, this step doesn’t appear.
9. Select the page layouts where you want to add the custom field.
10. Click **Save**.