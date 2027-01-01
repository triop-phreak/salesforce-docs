---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff35dc4621e385becbdd7ecc7a7ae728a73c1b130b7fe8043d3d46ec40ae8cac
title: Learn About Health Cloud Managed Package Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_managed_package_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7e19395c83eab57eef3ef5a854f54519c5e8d5ec2a748d785b2718e6a782fd6
description: The Health Cloud managed package offers triggers for handling various operations. The functionality of some of these triggers is available on the core Salesforce platform, making it easy for customers who migrate from the package to the core Salesforce platform.
products:
  - Health
release: "264"
---
# Learn About Health Cloud Managed Package Triggers

The Health Cloud managed package offers triggers for handling various operations. The functionality of some of these triggers is available on the core Salesforce platform, making it easy for customers who migrate from the package to the core Salesforce platform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Managed Package Triggers Based on Moi Utility](https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_MOI_triggers.htm&release=264.0.0&type=5)**  
    Health Cloud has a set of managed package triggers that depend on the Moi utility's generic method. These triggers check if users have the right access to perform actions on a package object.
- **[Managed Package Triggers that Check for an Enabled Org Preference](https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_EHR_triggers.htm&release=264.0.0&type=5)**  
    Health Cloud has a set of managed package triggers that check if the existingHealthCloudOrg org preference is enabled. These triggers help users ‌perform operations on the relevant package objects.
- **[Other Managed Package Triggers](https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_functional_triggers.htm&release=264.0.0&type=5)**  
    Health Cloud offers a set of managed package triggers that go beyond performing access checks and perform certain functionality.