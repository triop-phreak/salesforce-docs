---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cdbdc1b31a017098c7140a54912b300fcbb0d30997d98721472da8f283e1835
title: Configure Category Icons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_configure_category_icons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_configure_category_icons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88839640996e86c846c73cd4e07fa40b8131ac4cbb1bc5ec307c9d4d453a44d4
description: Map-specific icons to your product catalog categories to provide a visual representation of services like electricity and gas.
products:
  - Energy and Utilities
release: "264"
---
# Configure Category Icons

Map-specific icons to your product catalog categories to provide a visual representation of services like electricity and gas.

In the decision table, if a category is repeated, such as dual fuel for both electricity and gas, the icon also repeats.

1. Download the [CatalogCategoryConfigDT\_sample](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CatalogCategoryConfigDT_sample_csv.zip) CSV file.
2. From the App Launcher, find and select **Business Rule Engine**.
3. Select **Lookup Tables**, and then click **New**.
4. Select **Decision Table**, and then click **Next**.
5. Select **Default** in **Application Usage**.
6. Select **CatalogCategoryConfigDT** from the template list.
7. Add the API name to the **CatalogToCategoryAndServiceTypeDecisionTable** field, which is the default value used in the flow.
8. Click **Save and Next**, and then click **Finish**.
9. Click **Upload CSV** and upload the downloaded file.
10. After the upload is complete, click **Activate**.