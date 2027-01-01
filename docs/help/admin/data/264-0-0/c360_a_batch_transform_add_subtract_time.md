---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6f375ad2b9b355332403bf23ddce01a72ffc8ea1bf61127ad015df0d1674a40
title: Add or Subtract Days or Months
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_add_subtract_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_add_subtract_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8aa73681a2ec2dcb41ea2dfd09d411b91f9c7c17c5359ccdbf446cb71842900d
description: Return the column date with the specified days or months added or removed.
products:
  - Data 360
release: "264"
---
# Add or Subtract Days or Months

Return the column date with the specified days or months added or removed.

1. In a Transform node, select one date column in the Preview tab.
2. Select the Formula button (![Formula button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_transformation_formula.png)) in the Transform toolbar.
3. Select **Add or Subtract Days or Months**.
4. Configure the transformation.
    
    ![Configure the Add or Subtract Days or Months function.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_date_difference.png)
    
    1. The Start Date Column is automatically filled with the date column you previously chose. To choose a different start date, cancel and restart.
    2. To add or subtract, choose **Days** or **Months**.
    3. Select the number to add or subtract with the plus and minus buttons.
    4. Choose the date format of the output column.
5. Optionally, change the label of the column that stores the result data in the Column Label field.
6. To add the transformation to the Transform node, click **Apply**. The Preview tab shows the new calculated date column.
    
    ![Preview shows the new calculated date column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_calculated_date_outcome.png)
7. To view the canvas area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_collapse.png)).