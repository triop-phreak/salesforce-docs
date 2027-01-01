---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8541c870e2ba374ea235f89fc1d46f4701dca704a8f9ccac5723e77536dab085
title: Rate the Product in a Group Benefits Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_rate_the_product_in_a_group_benefits_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_rate_the_product_in_a_group_benefits_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0f60341b93653fb5269ea80da69c79347cca7648e2a341c0507d193a4751492
description: After uploading and correcting census data, rate the selected products. If census data continues to change, the rate automatically gets recalculated.
products:
  - Insurance
release: "264"
---
# Rate the Product in a Group Benefits Quote

After uploading and correcting census data, rate the selected products. If census data continues to change, the rate automatically gets recalculated.

1. To rate a product for the first time, click **Rate Now**.
    
    Later, if you upload a new census or change group member and dependent values such as birthdate and gender, the rate is adjusted based on the new data.
    
    ![Dental Premium plan rating on a quote](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_dentalplan.png)
2. After the quote is approved and the customer signs a contract, use an OmniScript to create a contract. In the background, the `createUpdateContract` method runs and creates a new Contract Group Plan.
3. Take the next step in the Group Benefits flow: Enrollment.