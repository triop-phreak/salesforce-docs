---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50217161b5a11a56d725649e0ef3eda8fd9bf66cd8c8eff064933fbc726f49e2
title: Set up Error Handling for Bulk Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_error_handling_capability_bulk_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_error_handling_capability_bulk_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6f81880887cdbffe1e6639847d32f7907387ef1762bf700e4c5621125427d1
description: Get notified if any errors occur during a CSV file upload and when completed asynchronous jobs identify missing or incomplete data.
products:
  - Insurance
release: "264"
---
# Set up Error Handling for Bulk Enrollment

Get notified if any errors occur during a CSV file upload and when completed asynchronous jobs identify missing or incomplete data.

- On the Insurance Contract object, create a custom field to use as a lookup for Insurance Async Bulk Request. The field stores the `asyncBulkRequestId` when the enrollment process starts using the `enrollMembersAsync` service.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Use this custom field only for error handling.
- Ensure your **Rating Procedure Type** field of your product is set to **Expression Set**, and **Rating Procedure Name** field is set to the name of the Expression Set.
- Associate the Data Mapper bundle to the rating fact product. The Data Mapper must be **OmniDataTransform** type, which is Omnistudio on core object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note If you are using a Data Mapper from managed package, use the
    
    [migration tool](https://help.salesforce.com/s/articleView?id=sf.os_migrate_get_ready_authenticate_the_salesforce_command_line.htm&type=5&language=en_US)
    
    to migrate the packaged version Data Mapper to the Omnistudio on core Data Mapper.

1. From the Setup menu, click **Developer Console**.
2. Create an **InsBatchFailureService** Apex Class. Copy and paste the Apex code provided in the LargeGroupEnrollment\_Artifacts file to this Apex Class.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important If you’ve configured the `InsBatchFailureService` Apex Class with Winter’ 24 package, replace it with the updated class provided in the LargeGroupEnrollment\_Artifacts file. Ensure the API version of the batch class is 60 or above.
3. In the code, replace **vlocityins10\_\_InsuranceAsyncBulkRequest\_\_c** with the custom field name created above, and save the Apex Class.
4. From the App Launcher, find and select **OmniStudio FlexCards**.
5. Click **Import** and upload the `GenerateFailureErrorBatch.json` file provided in the LargeGroupEnrollment\_Artifacts file.
6. Open the FlexCard and make sure it's activated and deployed.
7. On the group Account page, click the **Gear** icon and select **Edit Page**.
8. In Lightning App Builder, add a custom tab, and then and then drag and drop the FlexCard component on it. Then, select the FlexCard that's activated in step 6.