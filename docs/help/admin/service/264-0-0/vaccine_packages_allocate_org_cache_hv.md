---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5335a6125ec037931da2b78a1fb3f67b9a89175b9dd92e5e871ea760c0a0fa54
title: Allocate Space to the Cache Org Partition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_allocate_org_cache_hv.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_allocate_org_cache_hv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d785fe5acc33261c34b1e4d78e30814ccc59a9571ee1df61c5e6a0570b1aae79
description: When you set up the Health Verification package, we create a platform cache org partition with 3 MB called HealthVerification in the safetycloud namespace. The Health Verification package uses the cache to improve the performance of status look-ups. Depending on your data volume, usage patterns, and performance requirements, you can allocate more space to the cache org partition.
products:
  - Salesforce Platform
release: "264"
---
# Allocate Space to the Cache Org Partition

When you set up the Health Verification package, we create a platform cache org partition with 3 MB called HealthVerification in the safetycloud namespace. The Health Verification package uses the cache to improve the performance of status look-ups. Depending on your data volume, usage patterns, and performance requirements, you can allocate more space to the cache org partition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13834e58">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13834e58 ">Allocate Space to Cache Org Partition</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13834e58 ">
            <ul>
              <li>API Enabled</li>

              <li>Modify Metadata Through Metadata API Functions</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Determine how much space your cache org partition needs

Each Health Verification record in the cache consumes approximately 750 bytes of space. So, depending on how many records you want to store in the cache for effective look-up, you can allocate the appropriate amount of space. For example, If you expect to have 20,000 Health Verification records in the cache (at 750 bytes each), you need 20,000 x 750 bytes = 15,000,000 bytes, or 15 MB,

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/images/icon_note.png)

Note If the cache capacity doesn’t meet your needs, you can request additional platform cache. For more information, see [Request Additional Platform Cache](https://help.salesforce.com/articleView?id=xcloud.data_platform_cache_additional.htm&type=5&language=en_US).

## Change the space allocated to the cache org partition

Use the Platform Cache Partition tool in Setup to increase the partition size.

1. From Setup, navigate to **Custom Code** | **Platform Cache**.
2. In the bottom panel, click **Edit**.
3. Change the value for Org Cache Allocation, and click **Save**.

## Determine how much of the platform cache is being used

To determine how much of the platform cache is being used, check the Platform Cache Diagnostics page.

1. From the User Detail page, make sure **Cache Diagnostics** is enabled for the user.
2. From the Platform Cache Partition page, select the partition name.
3. Click the link to the Diagnostics page for the partition.

#### See Also

- [Cache Lightning Platform Data](https://help.salesforce.com/articleView?id=xcloud.data_platform_cache.htm&type=5&language=en_US)