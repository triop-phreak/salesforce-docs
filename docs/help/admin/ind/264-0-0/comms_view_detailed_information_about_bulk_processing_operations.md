---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 501241be3fd2146cecaf6bbb6b670c104fc1a2f625235231afc1d6c6c755f923
title: View Detailed Information About Bulk Processing Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_view_detailed_information_about_bulk_processing_operations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_view_detailed_information_about_bulk_processing_operations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24c47ac001e723ae254fcee103f2030628f84cab3c2aa9affe59359fb0d69f52
description: You can view detailed info about each operation and the jobs that make up the operation for all of your asynchronous bulk processes by using the Async Processes tab. If an operation fails, you can also see which job caused the failure and which jobs succeeded.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# View Detailed Information About Bulk Processing Operations

You can view detailed info about each operation and the jobs that make up the operation for all of your asynchronous bulk processes by using the **Async Processes** tab. If an operation fails, you can also see which job caused the failure and which jobs succeeded.

1. In **Quick Find**, enter **Async,** and then click **Async Processes**. The **Async Processes** tab is displayed.
2. Click the name of the Async Process for which you want to check the status.
    
    For example, if you made updates to Business Essential Root Bundle, the name of the async process is "Bulk Change for &lt;cart-ID&gt; Business Essential Root Bundle".
3. To view the status of individual jobs that make up the process, click **Async Process Jobs**.
    
    A list of all the jobs is displayed.
4. The **Async Process Job Name** column lists the action that the job performs and the **Message** column lists the status. As the jobs are completed, the Message field displays **COMPLETED** or **Completed Successfully** for each job.
5. For any job that displays errors in the **Message** column, click the job.
6. Note the information in the following fields to identify the failure:
    
    - Async Process Step: This field lists the bulk change that failed. For example, Bulk Update or Bulk Delete.
    - Items Processed List: This field lists assets that were processed by the job.
    - Items to Process List: This field lists the assets that weren’t processed by the job. After you fix the error, rerun the bulk change for these items.