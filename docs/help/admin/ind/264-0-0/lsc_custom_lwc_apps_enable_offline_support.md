---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 857daf63f2f04361613064421e4eee62f50275a84b9f406ae73bd501c9b8e7e5
title: Turn On LSC Apps Offline Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_lwc_apps_enable_offline_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_enable_offline_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d2fceb4d323115bc0439074cfa111edccd9699f9db9f562e9ea9f3662a02b21
description: Turn on offline support so reps can use your custom Life Sciences Cloud (LSC) Apps without a network connection.
products:
  - Life Sciences
release: "264"
---
# Turn On LSC Apps Offline Support

Turn on offline support so reps can use your custom Life Sciences Cloud (LSC) Apps without a network connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55608e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55608e66 ">To configure LSC mobile app settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55608e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the Admin Console, select **Mobile**.
2. Select **Application Settings**.
3. Under **LSC Mobile Apps**, turn on **Use Mobile Apps offline**.
    
    When this setting is on, the app initializes the offline subsystem and enables interception. When it's off, all requests pass through to the network.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When you turn on this setting, the app also turns on priming for LWC bundles. During each sync, the app automatically downloads components with the `lscMobileInline_` prefix for inline placements and components with the `lscMobileQuickAction_` prefix for quick actions. No additional configuration is needed.