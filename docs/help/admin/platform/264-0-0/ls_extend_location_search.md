---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 659411a0ab0d9f4d0c98b5f62b81b33da475d97d45e4012ca08005d3724d8bef
title: Extend Location Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_extend_location_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_extend_location_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d17e36eeec88df10c8c3e428d81758585d55b2cca3fda047b5e93f105154666
description: Enable location search to let users search for and select appointment locations when scheduling appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Extend Location Search

Enable location search to let users search for and select appointment locations when scheduling appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In Setup, add these URLs as trusted URLs. For details, see [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US).

- For a production org, enter https://location.force.com.
- For a sandbox org, enter https://test-location.force.com.