---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 033d417097c317f6ac796654955db6be7e5295b2baf5b587ec30f3fac0ba8140
title: Clone a Product Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_cloning_a_product_class_606673.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_cloning_a_product_class_606673.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e23774aff3ea6abd6db243fd638bc54d2efa8c4d5bde5c054b95df85082fe627
description: If you plan to create multiple product classes with many similar details, child specs, rules, or attributes, save time by cloning the first one you create. Then edit the cloned product classes as needed.
products:
  - Insurance
release: "264"
---
# Clone a Product Class

If you plan to create multiple product classes with many similar details, child specs, rules, or attributes, save time by cloning the first one you create. Then edit the cloned product classes as needed.

1. From the Product list view, open the product class you want to clone.
2. Click Deep Clone in Batch.
    
    Depending on your UI, you may need to click the carat at the top right of the Product detail page, then choose Deep Clone in Batch.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Because this cloning process copies all parts of a product class, which can include dozens of coverages and lots of rules in large product classes, it's run as a batch job.
3. On the **Deep Clone in Batch** window that appears, click **Continue**.
4. When the message appears telling you that the job has started, click the X to close the window.
5. Go back to the Product list view. When the clone job is finished, a new product named `OriginalProductClassName - Cloned` appears.
6. Open the cloned product class. On the **Details** tab, click **Edit**.
7. Change the **Product Name** to a new product class name.
8. Change the **Product Code** to a new product class code.
9. Make any other changes to the details of the product class.
10. Click **Save**.