---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a754dd89dfdefca1c144f071a2b6032a25e56491be7009d87d051bbe915ebcdf
title: Use a Join Node on the Add Input Screen (Salesforce Objects Only)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_join_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_join_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdeac3da112962fea0d34d419a561d382fbb7b11c984bd2f4c1a523860329742
description: When working with Salesforce objects in Salesforce Data Pipelines, you can create your dataset and join data source in one step on the Input Data screen. Add Input Data also recommends columns that match each of your data sources and can serve as join keys.
products:
  - Cross Cloud
release: "264"
---
# Use a Join Node on the Add Input Screen (Salesforce Objects Only)

When working with Salesforce objects in Salesforce Data Pipelines, you can create your dataset and join data source in one step on the Input Data screen. Add Input Data also recommends columns that match each of your data sources and can serve as join keys.

1. From the Add Input Data screen of a Data Prep recipe, select an object. This object is the left side of the join operation.
    
    ![Select an object from the Add Input Data screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_data_prep_join_input.png)
2. In the right pane, the Related Objects tab lists the columns that have other objects related by a matching column. The selected related object is the right side of the join operation. When you select one, a number appears in the left column to indicate the order in which it was joined.
    
    ![Recommended join keys display under the Related Objects tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_data_prep_related_object.png)
3. Click **Next**.
4. The recipe displays the joined objects.
    
    ![Joined Salesforce objects display in a Data Prep recipe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_data_prep_join_result.png)