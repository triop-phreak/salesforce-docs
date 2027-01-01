---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b8f764a60cc3b55ec8a0bd7b499dcf24bce9e9be06ec4ed2591cf0d7d567fbf
title: Where To Use Lightning Web Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_lwc_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_lwc_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf79c37ec2e09414058062bc82bab3055d77c9b10b31aba4b94ebd23c73a7ff9
description: Learn where in the Salesforce Mobile App you can use standard and custom objects and Lightning global quick actions.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Where To Use Lightning Web Components

Learn where in the Salesforce Mobile App you can use standard and custom objects and Lightning global quick actions.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2043e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2043e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2043e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

The Salesforce Mobile App has

- A streamlined, customizable Landing Page that includes recently accessed records.
- A Briefcase page that displays a list of all of the records that are primed for offline access.
- A record detail view, accessed by tapping records in the lists on either the Landing Page or Briefcase pages.

The Landing Page can be customized to meet user needs, using both standard and custom objects, as well as Lightning global quick actions. It’s configured as a static resource file in JSON format.

You can’t customize the Briefcase page, but you can customize the record detail view and edit pages by creating LWCs and assigning them to the record view, create, and edit actions for the record type. Examples are available in the Offline App Developer Starter Kit.

Additionally, you can create LWCs and assign them as quick actions on the record layout. The first three quick actions display directly at the top of the record detail page, and the rest are tucked away behind the More button.

Quick actions built with Lightning web components can be simple or complex, depending on the problem you’re solving. Use them to record notes during a service call, complete a custom checklist, order a part, close a ticket, or find nearby resources.

Custom components can display information or create or change records as needed.

#### See Also

- [_Trailhead_: Build Lightning Web Components](https://trailhead.salesforce.com/content/learn/trails/build-lightning-web-components)