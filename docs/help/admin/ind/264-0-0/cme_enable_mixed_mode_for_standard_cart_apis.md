---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a7824521a451dbb0ded76f409dcadbe2809a9ab46f85b5180966d68e673b662
title: Enable Mixed Mode for Standard Cart APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cme_enable_mixed_mode_for_standard_cart_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cme_enable_mixed_mode_for_standard_cart_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68978358e20033e7cd67e3dfbabfa1eb0fcbdee5884b637efc2029271d15d083
description: Use the Mixed Mode setting to selectively enable high-performance Standard APIs for specific functions. Keep complex, custom workflows in Classic mode. Accelerate adoption with lower risk. Based on high user usage, we've grouped the three most popular Cart APIs such as getCartsProducts, getCartsItems, and getCartsItemsById together.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Mixed Mode for Standard Cart APIs

Use the Mixed Mode setting to selectively enable high-performance Standard APIs for specific functions. Keep complex, custom workflows in Classic mode. Accelerate adoption with lower risk. Based on high user usage, we've grouped the three most popular Cart APIs such as getCartsProducts, getCartsItems, and getCartsItemsById together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d135175e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135175e69 ">Permission required to access Mixed Mode:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135175e69 ">CME Managed Package license</td>

          </tr>
        </tbody>
      </table>

Admins can use a single toggle at the group level to switch these APIs between Standard and Classic modes. Replace the restrictive global toggle with a granular control, allowing a phased transition to Standard Cart APIs. This flexible approach preserves backward compatibility and helps businesses ‌modernize their systems at a pace that suits their specific technical readiness.

1. From the App Launcher, find and select **Vlocity CMT Administration**.
2. From the Custom Settings, find and select **Enable Features**.
3. Click **Configure** on ‌‌the **Standard Salesforce libraries and cache with the CPQ Cart-Based APIs**.
4. Enable the **Standard Cart APIs in the Mixed Mode** setting.

## Use Case Scenario for Mixed Mode

A Telco provider optimizes high-volume cart performance while preserving complex legacy logic by splitting API execution between the Standard and Classic engines.

Action: Admin switches Cart Item Management to Standard engine for high-speed throughput and keeps Checkout and Order Submission on Classic engine to support legacy hooks.

Result: High-traffic "Add to Cart" requests use the high-performance Standard engine, while the system seamlessly switches to the Classic engine during checkout to execute specialized customizations.

A media company uses a "Selective Rollback" to fix a pricing calculation error during a high-traffic sale without losing the performance gains of other upgraded APIs.

Action: The Admin switches only the Pricing APIs group back to Classic mode while keeping other high-volume groups, like Cart Creation, on the Standard engine.

Result: Use the Mixed Mode setting to selectively enable high-performance Standard APIs for specific functions. Keep complex, custom workflows in Classic mode. Accelerate adoption with lower risk.

A customer adopts new Salesforce features incrementally by selectively upgrading only the latest Standard Cart APIs while maintaining established integrations on stable settings.

Action: Admin enables the specific subset of APIs provided in the new release level within the CPQ settings, leaving older, existing logic in its current configuration.

Result: The business integrates innovations at its own pace and tests release-specific capabilities without risking the stability of the entire cart infrastructure.