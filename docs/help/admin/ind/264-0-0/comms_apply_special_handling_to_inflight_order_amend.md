---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3167e557ccd6b1d90225329e13f84d363a4a3959d85f2a91f4c36be1b4967422
title: Apply Special Handling to Inflight Order Amend (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_apply_special_handling_to_inflight_order_amend.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_apply_special_handling_to_inflight_order_amend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68fdca6a996afe8248e56fb8620a7480fa855070f8cbd0818fd1ff5f454c93d3
description: To control user access for the Inflight Order Amend feature, which allows users to modify in-progress orders, you need to explicitly add a permission filter to the Amend Order to Quote button.
products:
  - Communications
release: "264"
---
# Apply Special Handling to Inflight Order Amend (Managed Package)

To control user access for the Inflight Order Amend feature, which allows users to modify in-progress orders, you need to explicitly add a permission filter to the **Amend Order to Quote** button.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

_Standard user permissions that grant the ability to access the Enterprise Sales App and manage quotes are required._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note The Create Amendment Order button on the Summary page is controlled by the ESMCreateFinalOrder permission.

1. From Setup on the Order record page, click **Edit Page**.
2. On the Order record page layout, click **Amend Order to Quote**.
3. In the Actions list, click the **Amend Order to Quote** action.
4. On Set Action Visibility, click **\+ Add Filter**.
5. Click **Advanced**, then select **Field**.
6. Select **Permissions** > **Custom Permission** > **ESMInflightOrderAmend**, and click **Done**.
7. On Add Filter, click **Done**.
8. On Set Action Visibility, select **All filters are true** for the Show component when section, and click **Done**.
9. Save your changes to the Order record page layout.