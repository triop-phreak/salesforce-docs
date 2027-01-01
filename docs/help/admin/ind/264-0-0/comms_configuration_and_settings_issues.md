---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 982cdd80951aea275b00da01986a7660ab342c1ad7dd0ed2d4fca8b40326417d
title: Configuration and Settings Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuration_and_settings_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuration_and_settings_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 771acec8947030871d188c2e0435031f101fd2650131807d63920a89f34f824a
description: Resolve attribute picklist values that display in the wrong order by updating the AttributeValueDisplaySortMode setting in CPQ Configuration Setup.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuration and Settings Issues

Resolve attribute picklist values that display in the wrong order by updating the AttributeValueDisplaySortMode setting in CPQ Configuration Setup.

Attribute picklist values that show in the wrong order.

**Issue**

Attribute picklist values show in the wrong order after updating a product.

**Cause**

The `AttributeValueDisplaySortMode` setting controls the display order. When set to ID, values appear in record ID order.

**Resolution**

1. Go to CPQ Configuration Setup in CMT Administration.
2. Change `AttributeValueDisplaySortMode` to `DISPLAYSEQUENCE`.
3. Run the EPC maintenance jobs to show picklist values in the configured sequence.