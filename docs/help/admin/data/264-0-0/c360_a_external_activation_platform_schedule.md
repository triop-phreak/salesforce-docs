---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e331d9bbcc28d00ef3a7e3aa97c637135405dee82b3eec827278ec92432a6423
title: Create an External Activation Platform Using the Manual Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_external_activation_platform_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_external_activation_platform_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd0ffbbdc4ae923e114401dc0554cd9257b134151795f170ea1193ed14a691b4
description: Create an external activation platform in a Data 360 Developer Edition org to help you reach your customers on your platform.
products:
  - Data 360
release: "264"
---
# Create an External Activation Platform Using the Manual Workflow

Create an external activation platform in a Data 360 Developer Edition org to help you reach your customers on your platform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Developer Edition</td></tr></tbody></table>

1. Click the gear icon and click Data 360 Setup.
2. Click **External Activation Platform**.
3. Click **New**.
4. Click **Manual**.
5. Enter information about the platform that you want displayed for the Data 360 admin. A preview appears on the right-hand side.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important The Developer Name you create in Data 360 is needed later when you create custom metadata.
6. Click **Next**.
7. For each field:
    1. Configure the required AccountId field by clicking the dropdown button. Click **Edit**.
    2. In the Help Text, provide instructions for your Data 360 admin on how to find their AccountId.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note The Value stored in the AccountId field is in the file path and metadata file so you know where to ingest the data.
    3. If you’d like to add more fields, click **Save & Add**. If you’re done adding fields, click **Save & Close**.
8. Click **Next**.
9. Select at least one Contact Point (also known as identifiers) you want to receive.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Select a hash method for Phone Number and Email Address Contact Points. The email address is trimmed of whitespace and converted to lowercase.
10. Click **Next**.
11. Select your Activation Schedule, Delivery Platform, and Data Delivery Options.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)
    
    Warning Enter the S3 Bucket Name where you want segments delivered. We ask for your S3 AccessKey and SecretKey when you create custom metadata.
12. Click **Save**.

Your external activation platform is created.