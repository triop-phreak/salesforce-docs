---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98c4d973d1f594fa5a7f2e6c76a2d182a6382ab1ac117de0bb7a9944dc1d9c09
title: Writable External Objects Considerations for Salesforce Connect—Cross-Org Adapter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/xorg_considerations_writable_external_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.xorg_considerations_writable_external_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0f79385c469487208e5cc9a9f4169d0e72047536fd622b2de4655b428d58e0e
description: Some behaviors and limitations affect writable external objects that are associated with the cross-org adapter for Salesforce Connect.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Writable External Objects Considerations for Salesforce Connect—Cross-Org Adapter

Some behaviors and limitations affect writable external objects that are associated with the cross-org adapter for Salesforce Connect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience (not for high-data-volume
            external objects)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost
              in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

- Some fields remain read only on writable external objects, such as fields that are creatable but not editable and fields that have derived or calculated values. For example:
    - Address fields such as Billing Address and Shipping Address, which are derived from writable fields, such as Street Address, State, and Zip)
    - Auto-number fields
    - Created by fields
    - Formula fields
    - Last Modified fields
    - Roll-up summaries
- Picklist values on external objects can get out of sync with picklist values on the provider org. If picklist values are changed on the provider org, resync or manually delete and recreate the associated picklist fields on the subscriber org.

Also review the considerations that apply to all Salesforce Connect adapters.

#### See Also

- [Writable External Objects in Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations_writable_external_objects.htm&release=264.0.0&type=5 "Select Writable External Objects when you define an external data source and use Salesforce Connect external objects to create, update, and delete data. External objects are read only by default.")
- [Sync an External Data Source for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations_sync.htm&release=264.0.0&type=5 "When you validate and sync an external data source, it creates or overwrites Salesforce external objects that map to the external system’s schema. Syncing doesn’t copy any data into your Salesforce org or write data from your org to the external system.")
- [Cross-Org Adapter for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.xorg_adapter_about.htm&release=264.0.0&type=5 "Collaborate more effectively and improve processes by connecting the data across your Salesforce orgs. With the cross-org adapter, Salesforce Connect uses Lightning Platform REST API calls to access records in other Salesforce orgs. Nevertheless, setup is quick and easy with point-and-click tools.")