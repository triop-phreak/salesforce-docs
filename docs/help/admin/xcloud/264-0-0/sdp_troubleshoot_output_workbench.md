---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51d2d4d96468c2da3e2507ddaaaaddf716307c25df8bd38f347990ab5d5587b7
title: Troubleshoot an Unsuccessful Salesforce Output Connector Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_troubleshoot_output_workbench.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_troubleshoot_output_workbench.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fea1ca4bf071aec52b14772943dbe09264ccd60c870716703d1096dacce423b
description: The Salesforce Data Pipelines Salesforce Output Connector pushes data from Salesforce Data Pipelines into Salesforce as a Bulk API job. If a portion of the data push fails, use Salesforce Setup and the API to troubleshoot.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot an Unsuccessful Salesforce Output Connector Run

The Salesforce Data Pipelines Salesforce Output Connector pushes data from Salesforce Data Pipelines into Salesforce as a Bulk API job. If a portion of the data push fails, use Salesforce Setup and the API to troubleshoot.

1. From Setup in the Salesforce org that initiated the job, in the Quick Find box, enter Bulk Data, and then select **Bulk Data Load Jobs**.
2. Select the job corresponding to your data push.
3. From the information displayed, copy the Job ID and API version. You use this information later to find the failed rows.
4. In the Auto-Chunked Batches section, check the Records Failed column and use the API to investigate the failed records.
    
    ![The Auto-Chunked Batches section states the number of successful and unsuccessful rows transferred.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_output_troubleshoot_batches.png)
    
    A row fails because its data couldn’t create or update a record in Salesforce. Several issues can cause this failure, including incorrect date formatting or a mismatch between the source row’s and record field’s datatype.
5. To find which rows failed, create this API URI using your API version and Job ID: `/services/data/vXX.X/jobs/ingest/jobID/failedResults/`.
    
    For example, `/services/data/v51.0/jobs/ingest/751B000000JLPLt/failedResults/`For more information, see [Get Job Failed Record Results](https://developer.salesforce.com/docs/atlas.en-us.api_bulk_v2.meta/api_bulk_v2/get_job_failed_results.htm).
6. Execute the API call in Postman or [using cURL](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/walkthrough_using_curl.htm).
    
    The end of the raw response has a representation of your failed rows starting with `sf__Id`. The text after the row names is the error reason. For example, here’s a raw response.
    
    ```
    "sf__Id","sf__Error",Id,Account__c,Checkbox__c,Date__c,Text__c,Currency__c
    "","ENTITY_IS_DELETED:entity is deleted:--","a1h5G0000000OhEXTJ","003M000000YAEHJLA5","false","","","41040.0"
    ```
    
    The error component is ENTITY\_IS\_DELETED:entity is deleted.
7. To find successful rows, create the URI based on the instructions in [Get Job Successful Record Results](https://developer.salesforce.com/docs/atlas.en-us.api_bulk_v2.meta/api_bulk_v2/get_job_successful_results.htm).