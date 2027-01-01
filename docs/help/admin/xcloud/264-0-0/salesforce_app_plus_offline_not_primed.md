---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96e922e4d1311a911922e799e1764b96a1b17c5c36e938a15351f503b6c56342
title: Data That Isn’t Primed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_not_primed.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_not_primed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3f5c6b4417237e02efe57adbbb1da821fb1cb76f82a7a956b2c6f256a812b28
description: Learn what data isn’t primed.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Data That Isn’t Primed

Learn what data isn’t primed.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1810e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1810e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1810e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

Anything that doesn’t meet the criteria in [Data That Is Primed](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_primed.htm&release=264.0.0&type=5 "Each user’s Briefcase-driven record data, and the LWCs associated with quick actions for these records, are primed, or preloaded, in preparation for going offline.") isn’t primed in Mobile Offline.

Specifically, this data isn’t primed:

- Any LWC quick action for which the user’s Briefcase configured for the Salesforce Mobile App doesn’t include any records of the relevant Object. For example, if an `Account.view` quick action is defined, but the Briefcase doesn’t contain any accounts for the user, it isn’t primed. This can occur even if the Briefcase is configured to include Accounts, but the Briefcase criteria for a user are such that all Accounts are excluded.
- Any portions of records not requested in `@wire` annotations. For example, if an `@wire` for `getRecord` only includes the Name field of Accounts, the Phone field for each account isn’t primed.
- Any LWCs not statically imported by other primed LWCs.
- Data loaded outside offline-supported `@wire` annotations. `@wire` allows the app to statically analyze and fulfill data requirements. Imperatively invoked APIs of any kind can’t participate in priming for later offline use.
- Any quick actions or records that could be navigated to at runtime, but aren’t otherwise primed. You can programmatically navigate the user to another quick action screen using [NavigationMixin.Navigate](https://developer.salesforce.com/docs/component-library/bundle/lightning-navigation/documentation) with a Page Reference like: `{ type: "standard__quickAction", attributes: { actionName: "Account.view" }, state: { recordId: "xyz", objectApiName: "Account" } }` However, the priming static analyzer doesn’t follow these potential navigations. If the `recordId` isn’t part of the user’s Briefcase, the UI and data for this Page Reference isn’t primed for offline availability.
- `@wired` data that isn’t driven by static inputs.