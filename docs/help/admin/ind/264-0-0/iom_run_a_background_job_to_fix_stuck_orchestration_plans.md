---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65d111ae1813a9fee1ce66dec781900b45dffaaf0dff1951bba7857160e89d6a
title: Run a Background Job to Fix Stuck Orchestration Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_run_a_background_job_to_fix_stuck_orchestration_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_run_a_background_job_to_fix_stuck_orchestration_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5b645a587fc904cbb07061820d3afec938b7c5978fe9b69056798bbb524a7a6
description: In rare cases, an orchestration plan has completed all its tasks, but is still in the In Progress state. You can run a background job that marks such plans as complete.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Run a Background Job to Fix Stuck Orchestration Plans

In rare cases, an orchestration plan has completed all its tasks, but is still in the In Progress state. You can run a background job that marks such plans as complete.

When XOMOrchestrationPlanCompletionBatchJob runs, Order Management finds and completes any orchestration plans that have completed all their tasks, but are still in an In Progress state.

1. Click ![The Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom_setup_60.png) and select **Developer Console**.
2. From the Debug menu, click **Open Execute Anonymous Window**.
3. Paste in the following code, adjusting the batch size for your needs. The batch size is the second parameter in the executeBatch() method:
    
    ```
    public String cron = '0 0 12 1/1 * ? *';
    vlocity_cmt.XOMOrchestrationPlanCompletionJob scJob= new 
    vlocity_cmt.XOMOrchestrationPlanCompletionJob();
    System.schedule('XOMOrchestrationPlanCompletionJob Scheduler', cron, scJob);
    ```
4. Click **Execute**.