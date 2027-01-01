---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 424cd51548ffeef967b1e53c0050871b14c729c3b8447d161ee7a72b021bc4fd
title: Copy Point of Sale Artifacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_copy_artifacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_artifacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df2dfbcedc997a1e133d6f5fd217331a5d6acd003ff3282f523533b66ed13434
description: Efficiently copy Point of Sale artifacts between environments using the CMS Copy Tools. Export and import artifacts with ease, ensuring seamless content management and deployment.
products:
  - Commerce
release: "264"
---
# Copy Point of Sale Artifacts

Efficiently copy Point of Sale artifacts between environments using the CMS Copy Tools. Export and import artifacts with ease, ensuring seamless content management and deployment.

1. In the CMS, go to **Advanced** | **Copy Tools**.
2. To create an export bundle, click **Export**.
3. Fill out the fields and click **CREATE**.![A screenshot shows the export specification dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_copy_artifacts_bundle_details.png)
4. Go to the appropriate staging environment you want to import into.
5. In the CMS, go to **Advanced** | **Copy Tools**.
6. Click **Import**, fill out the search filter to find your export bundle, and click **SEARCH**.
7. Once you've found your export bundle, click the check-mark box.
8. (Optional) To import artifacts individually, expand the bundle, click the ellipsis (three vertical dots), and click **Import this artifact**.![A screenshot of the bundle list search shows the option to import individual artifact.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_copy_artifacts_individual_export.png)
9. Click **IMPORT**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip Use the down arrow next to your export to show the contents. Doing this helps verify that it's the correct export bundle to import.