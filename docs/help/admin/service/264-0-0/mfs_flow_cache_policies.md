---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed325d916e069b4c4f8226e2d4bc9691e5493147b2986561187327e2737ba8e5
title: Select a Flow Cache Policy for the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_flow_cache_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_flow_cache_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0432f9e88c86225acc2835ae3f8d96e7da5ad415268183d2964d48375aac016
description: Flow cache policies determine when and how data is fetched and used within flows for the Field Service mobile app. You can select flow cache policies that optimize your flows in low-connectivity areas.
products:
  - Field Service
release: "264"
---
# Select a Flow Cache Policy for the Field Service Mobile App

Flow cache policies determine when and how data is fetched and used within flows for the Field Service mobile app. You can select flow cache policies that optimize your flows in low-connectivity areas.

### Required Editions

## What Are Flow Cache Policies?

Salesforce Field Service customers often encounter varying data dependencies in their flows, from online-only scenarios to offline support. Flow cache policies determine when and how data is fetched and used within a flow. Defining your flow cache policy lets you optimize flow performance and ensure that flows run efficiently even under bad network conditions.

Flow cache policies determine when and how data is fetched and used within a flow. By setting a suitable cache policy, you can control whether the flow should always use the latest data from the network, rely on cached data, or a combination of the two. This can significantly affect the performance and reliability of flows, especially in environments with unstable network connectivity.

## Benefits

- Improved performance: By using cached data, flows can run quicker and more efficiently, especially in bad network conditions.
- Flexibility: Admins can tailor the cache policy to meet the specific needs of their organization, ensuring optimal performance and reliability.
- Offline support: The Cache Only policy enables flows to run smoothly even when the app is offline, enhancing the user experience in field service scenarios.

## Selecting Flow Cache Policies

The default cache policy is Network If Available. The flow first attempts to fetch data from the network. If the network is unavailable, the flow uses the cache.

You can also select the Cache Only policy. To do so, contact [Salesforce Support](https://help.salesforce.com/s/articleView?id=000384365&type=1&language=en_US) to turn on the feature. With the Cache Only policy, the flow always pulls data from the cache, without attempting to fetch data from the network. Cache Only is suitable for scenarios where the latest data is not required and performance is a higher priority. This policy can significantly improve flow performance in bad network conditions.

## Considerations

- If you choose to apply the Cache Only policy, make sure that your data is updated and refreshed through other mechanisms such as briefcase, standard offline priming, list views, or Lightning web components. If the data is not refreshed, the flow can’t access the required data.
- If updated records aren’t loading in a new Cache Only flow on your mobile device, pull to refresh and make sure you have access to the most up-to-date data.
- Online-dependent flows sometimes need to wait for the second emit to reload the flow step, causing disruptions to the flow.

## Select Your Policy

Set your cache policy in Flow Builder to optimize flows in the Field Service mobile app and control when and how data is fetched and used within a flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103954e109">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103954e109 ">To set cache policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103954e109 ">Enable Cache Policy Selection Feature for Field Service Mobile Flows</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important This feature is gated. Contact Salesforce Support to receive the Enable Cache Policy Selection Feature for Field Service Mobile Flows permission.

1. From Setup in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Select the flow you want to configure to enter Flow Builder.
3. Select **Advanced Settings**.
4. Under Cache Policy, choose the desired cache policy from these options in the dropdown menu.
    - Network If Available (Default): The flow first attempts to fetch data from the network. If the network is unavailable, the flow uses the cache.
    - Cache Only: The flow always pulls data from the cache only, without attempting to fetch data from the network.
5. Save your changes.

Test the flow in a sandbox environment to make sure it meets your requirements and works as expected.

- **[Enhance Productivity with the Cache First Policy](https://help.salesforce.com/s/articleView?id=service.mfs_cache_first.htm&release=264.0.0&type=5)**  
    The Cache First policy in the Field Service mobile app improves data load speed and performance for record details screens and related lists. This update replaces the previous online preferred policy, making the app faster and more accurate if you’re using Lightning Data Service.