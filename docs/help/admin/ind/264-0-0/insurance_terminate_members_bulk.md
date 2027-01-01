---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7fcf574624b746325c7583baa3ac8fcd6e11314b3bcf930959cc871381a12db
title: Terminate Member Policies in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_terminate_members_bulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_terminate_members_bulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a90813a11b6a0d937cd588ec784f13df0b1f029e8945fdfde3b23f4bea1e2d42
description: Terminate policies of the primary members and dependents in bulk in the middle of a contract.
products:
  - Insurance
release: "264"
---
# Terminate Member Policies in Bulk

Terminate policies of the primary members and dependents in bulk in the middle of a contract.

1. From the Mid-Term Adjustments tab on the Account page, click **Download Template**.
2. Select **Bulk Terminate Members**, and then click **Download**.
3. Enter termination details of all the members you want to terminate in the .csv file.
4. Upload the .csv file, and then click **Bulk Terminate Members**.
5. To confirm the termination, click **Terminate**.
    
    ![Bulk terminate members confirmation dialog box with the Terminate button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/bulk_terminte.png)
    
    A notification message appears stating that the termination process has been initiated.
    
    When you initiate the bulk termination process for another batch, both of the tasks run asynchronously.
    
    ![Mid-Term Adjustments tab showing that the tasks are running with list of asynchronously tasks in progress.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/async_mid_term_termination.png)

- **[Error Handling for the Termination Process](https://help.salesforce.com/s/articleView?id=ind.insurance_handling_errors_termination_process.htm&release=264.0.0&type=5)**  
    During the termination process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the termination is completed, and receive a list of errors if termination couldn't be completed.