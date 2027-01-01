---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8acfdaae44b77bfb0825c4a61cb4099aa110b8c3690bc0228e2b957de6f3097
title: Configure Apply to Group for Changed Members Only
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_apply_to_group_for_changed_members_only.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_apply_to_group_for_changed_members_only.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4127302474562e94455e0ebe53f9c5ee2689105ffe17ccbe1429a01071948c80
description: A multi-site Quote or Order may consist of a large number of premises, service points, locations, accounts, or subscribers grouped in single or multiple groups. To create multi-site Quote or Order, you may perform multiple iterations to add or remove groups or group members in a master Quote or Order. The multi-site framework optimizes the Apply to Group functionality by adding product line items in the Group-Cart/Group-Quote or Order only to the newly added or changed group members.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Apply to Group for Changed Members Only

A multi-site Quote or Order may consist of a large number of premises, service points, locations, accounts, or subscribers grouped in single or multiple groups. To create multi-site Quote or Order, you may perform multiple iterations to add or remove groups or group members in a master Quote or Order. The multi-site framework optimizes the **Apply to Group** functionality by adding product line items in the Group-Cart/Group-Quote or Order only to the newly added or changed group members.

Consider a scenario where a multi-site Quote consists of a group that contains 100 service points. You add another 5 service points to this group and click **Apply to Group** action button. In this case, the Apply to Group batch job is executed only on the newly added 5 service points, instead of 105 group members. However, if you change the configuration in the Industries Cart, then the Apply to Group batch is run on all the 105 group members.

This functionality is enabled by default. You can disable it if you want to invoke **Apply to Group** for all the group members instead of just the delta or the newly added members.

To disable Apply to Group for delta members:

1. From the App Launcher, go to the **OmniStudio Integration Procedures**.
2. Find **MultiService/StartApplyToGroup** in the list and expand it.
3. Click the active version of the **Start ApplyToGroup** Integration Procedure to open it.
4. Click **Deactivate Version** so you can edit the Integration Procedure.
5. In the Structure panel, click the **StartApplyToGroupJob** component.
6. Under the **ADDITIONAL INPUT/OUTPUT/FAILURE RESPONSE**, change the value of the `processDeltaMembers` element to `false`.
7. Click **Activate Version**.