---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a3a36e762058eea255808b6094c521b6bc856c6229ce75ab868823c6a94e57e
title: Editions and Permissions for Supplier Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 958f3f8b34e605e1f508b0243475d2f3f0f9922c664d0f1c11ffc04ed9acafd1
description: Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Editions and Permissions for Supplier Engagement

Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

## User Interface

Supplier Engagement is available in Lightning Experience. Suppliers access the feature through a self-service portal delivered via Experience Cloud (Digital Experiences).

## License Requirements

Supplier Engagement depends on two AddOn licenses:

- Supplier Management AddOn license
- External Supplier Management AddOn license

These two licenses are bundled into Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs), rather than sold as a standalone Supplier Management SKU. Licenses for other Supply Chain products, such as Regrello, don't grant access to Supplier Engagement. Confirm both licenses appear in Company Information before you assign access or turn on features. If either license is missing, contact your Salesforce account executive.

Your org must also be on the Summer '26 release or later.

## Required Permissions

To use Supplier Engagement, admins assign a permission set license and a corresponding permission set, depending on where the user works.

  
| User | Permission Set License | Permission Set |
| --- | --- | --- |
| Internal users | Supplier Management User | Supplier Onboarding |
| Supplier portal users | External Supplier Management User License | Suppliers Onboarding to Site |

Supplier portal users also need a Power Partner or Partner Community base license in addition to the permission set license above.

  
| Permission Set | Permission Set License | User Permissions Granted |
| --- | --- | --- |
| Supplier Onboarding | Supplier Management User | Manage Supplier Programs, Manage Supplier Targets, Manage Sustainability Unit of Measure, Onboard Suppliers |
| Suppliers Onboarding to Site | External Supplier Management User License | Manage Supplier Programs on Site, Manage Supplier Targets on Site, Onboard Suppliers to Site |

The Supplier Onboarding permission set grants Read, Create, Edit, and Delete object permissions on Accounts, Contacts, Suppliers, Sustainability Scorecards, Programs, Program Initiatives, Supplier Products, and related objects. The Suppliers Onboarding to Site permission set, used by external supplier portal users, grants more limited access: Read only on Accounts, Contacts, Programs, and Program Initiatives, and Read and Edit (no Create or Delete) on Suppliers, Sustainability Scorecards, Supplier Products, and Program Enrollment.

Turning on Supplier Engagement itself (via Salesforce Go or Supplier Preferences in Setup) requires the System Administrator permission.

For more information, see [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US), [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US), and [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).