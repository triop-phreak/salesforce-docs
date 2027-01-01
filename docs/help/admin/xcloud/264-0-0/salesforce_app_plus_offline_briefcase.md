---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eabb3570b97d4876db0d8c9508b6373fdd97bf318d599da36444e7f22b8caa17
title: Briefcase Building
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_briefcase.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_briefcase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c27624e930a5977b2e839c4ff1e42d78727fb779e4bd567ccb303759fee6620
description: Briefcase Builder is how you choose which records are available offline for your users. It's important to think about your users and which records they need access to while offline.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Briefcase Building

Briefcase Builder is how you choose which records are available offline for your users. It's important to think about your users and which records they need access to while offline.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_important.png)

Important Offline capabilities are no longer available with new Salesforce Mobile App Plus contracts as of July 31, 2026. If you currently use offline capabilities, you can continue using and renewing them with your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Offline available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d835e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d835e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d835e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

## Tips For Briefcase Use With Mobile Offline

- Consider grouping users into specific roles and choosing records that are relevant for that user group.
- Keep in mind that records that load on the Landing Page (Mobile Offline’s home page) rely on the Briefcase to populate the record details.
- Ensure that all records that appear on a users Landing Page are also in their Briefcase.

The [Briefcase Builder help documentation](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.briefcase_builder_overview.htm&type=5) and [Offline Briefcase](https://trailhead.salesforce.com/content/learn/modules/offline-briefcase) Trailhead module are excellent resources to help you create a briefcase, set of rules, and filters that select records for offline use for your org.

#### See Also

- [_Salesforce Help_: Briefcase Builder](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_overview.htm&type=5&language=en_US)
- [_Trailhead_: Offline Briefcase](https://trailhead.salesforce.com/content/learn/modules/offline-briefcase)