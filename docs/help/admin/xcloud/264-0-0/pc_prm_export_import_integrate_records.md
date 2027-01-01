---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cfb3de2fe24862a1d93625256742bdb0364ce935096e9b8fc37c14024e0a4c1
title: How Partner Connect Exports, Imports, and Integrates Records Across Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_prm_export_import_integrate_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_export_import_integrate_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3be9e5c822b2149bc2f2c3d7f9364109786a28cfef2b4c5224b4502c79cd999c
description: Learn about how Partner Connect lets vendors and partners work on shared records independently while still providing cross-org visibility into how each record is progressing.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# How Partner Connect Exports, Imports, and Integrates Records Across Orgs

Learn about how Partner Connect lets vendors and partners work on shared records independently while still providing cross-org visibility into how each record is progressing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>. Partners aren’t required to purchase any licenses to use Partner Connect.</td></tr></tbody></table>

## Kicking Off Partner Connect Across Salesforce Orgs

To get started with Partner Connect, vendor and partner admins work together to set up the product. They securely connect their Salesforce orgs, agree on which shared object fields to integrate, and configure the user experience. When both orgs are ready to roll out the feature, vendor admins grant export permissions only to the partner users they select.

During setup, an admin enables Partner Connect in Salesforce Go and grants access to channel managers, admins, and partner users. Then they establish a Salesforce connection and map it to a partner account. They verify object and field mappings and add a record page component to show shared record updates.

## Exporting and Importing Records

After setup is complete, partner users can log in to the vendor’s Experience Cloud partner site (1), select records of interest, and export the records to the partner’s own Salesforce org. If Partner Connect exports the records successfully from the vendor’s org (2), Partner Connect then attempts to import the records to the partner’s org (3).

![Exporting and importing records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/partner_cloud/images/prm_pc_diagram_export_import.png)

Partner Connect respects the vendor's sharing settings, making sure that partner users see only the records explicitly shared on the Experience Cloud site. Also, vendor admins can limit which objects and fields are available for export during setup.

For example, a vendor admin makes a subset of their accounts, contacts, leads, and opportunities available from the partner site. Vendor and partner admins can then configure Partner Connect to let partner users export the object records. If the vendor and partner agree to export opportunities only, the vendor admin can further narrow the shared data by limiting the available opportunity fields. If a vendor has 25 opportunity fields but wants the partner to export data for only 10 fields, the vendor admin proposes that selection during setup.

Upon import, a version of each exported vendor record is created in the partner's org. Because separate versions now exist in both environments, vendor and partner users can update their respective copies independently over time.

## Sending Record Updates Across Salesforce Orgs

During setup, the vendor admin can choose whether updates keep flowing between the original vendor record and the new partner record in both orgs. That lets vendor and partner users see how the other org’s record is progressing over time. Each company can track its own sales stage, deal size, or outcome on shared business, while the other org follows along efficiently.

Vendor admins can select data by field. That gives the vendor fine-tuned control over one-time exports versus ongoing sharing. As a result, the companies can be transparent about their mutual interests while maintaining data privacy where it’s required.

If vendors choose to send and receive updates between orgs, Partner Connect creates a read-only version of the record on the connected external object. The original vendor record maps to the partner’s connected external record across both orgs. When a vendor user updates a field the admin chose for cross-org updates, that update appears on the partner’s connected external record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)

Note The Account Name and Primary Campaign Source lookup fields on the Opportunity object are exceptions. A vendor can propose these fields for integration, but a partner can see only the name of the referenced field. These lookup fields don’t support sending or receiving updates.

![Sharing records with partner org.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/partner_cloud/images/prm_pc_diagram_partner_cnncted_extl_rec.png)

When a partner user updates a field that sends and receives updates, a read-only copy of the record is created in the vendor’s org. Each later update on that record appears on the corresponding connected external record in the vendor org.

![Receiving record updates from partner org.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/partner_cloud/images/prm_pc_diagram_vendor_cnncted_extl_rec.png)

Vendor admins can add the Synced Record Preview component to the record pages of the shared objects. Doing so lets users see the synced records that reflect the latest data saved in the peer’s system.