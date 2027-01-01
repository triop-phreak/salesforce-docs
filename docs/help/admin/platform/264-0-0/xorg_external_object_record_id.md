---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa3f3780b00b8d807cfd7229a47c639c5d3bcd2c171b0c09af2365fa86ec3530
title: Record IDs and External IDs for External Objects in Salesforce Connect—Cross-Org Adapter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/xorg_external_object_record_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.xorg_external_object_record_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60d67ba9139cead525bd3f43630f38dabbca48eae6bea81ac8cdfe6d6fa12fd6
description: External object record IDs are derived from the corresponding record IDs in the provider organization. External ID values in external object records match the record IDs in the provider organization.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Record IDs and External IDs for External Objects in Salesforce Connect—Cross-Org Adapter

External object record IDs are derived from the corresponding record IDs in the provider organization. External ID values in external object records match the record IDs in the provider organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost in:
              <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Each object in Salesforce has an object ID with a key prefix as the first three characters. When an external object is created, it’s assigned a unique key prefix.

Each external object record has a record ID that uses the same key prefix as the external object ID. The rest of the external object record ID matches the original record ID that’s in the provider organization, excluding its original key prefix.

Each record ID that comes from the provider organization becomes a case-insensitive 18-character alphanumeric string in the subscriber organization.

The original record ID is available in the subscriber organization as the value of the External ID standard field on the external object record.

Each external object has an External ID standard field. Its values uniquely identify each external object record in your org. When the external object is the parent in an external lookup relationship, the External ID standard field is used to identify the child records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example You sync the provider organization’s Account object, and the subscriber organization’s `Account__x` object is assigned the key prefix `x00`. An account in the provider organization with the ID 001B0000003SVC7IAO appears in the subscriber organization with the ID x00B0000003SVC7IAO and the external ID 001B0000003SVC7IAO.

#### See Also

- [Cross-Org Adapter for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.xorg_adapter_about.htm&release=264.0.0&type=5 "Collaborate more effectively and improve processes by connecting the data across your Salesforce orgs. With the cross-org adapter, Salesforce Connect uses Lightning Platform REST API calls to access records in other Salesforce orgs. Nevertheless, setup is quick and easy with point-and-click tools.")