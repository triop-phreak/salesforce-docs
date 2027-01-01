---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a019e7a70cc6d87d1ff8c96fe2e28d0038492670489ad3c6a9b929966c209f1
title: Use an Autolaunched Flow to Run a Data Processing Engine Definition (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_run_dpe_autolaunched_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_dpe_autolaunched_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b9b9f28749e758dc6e87529ee1896a199fae4d23c662d304710b6947bc34fb0
description: Associate a Data Processing Engine definition with an autolaunched flow. Then run the flow manually or invoke it by Apex, processes, or REST API. You can clone and use the provided Data Processing Sample flow or create a flow according to your requirements.
products:
  - Financial Services
release: "264"
---
# Use an Autolaunched Flow to Run a Data Processing Engine Definition (Managed Package)

Associate a Data Processing Engine definition with an autolaunched flow. Then run the flow manually or invoke it by Apex, processes, or REST API. You can clone and use the provided Data Processing Sample flow or create a flow according to your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the Data Processing Sample flow.
    
    ![Image showing the Data Processing Sample flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_admin_run_dpe_autolaunched_flow.png)
3. Double-click the Run Data Processing Job node to open it.
4. In the Category section, select **Data Processing Engine**.
5. In the Action field, select the data processing engine definition that you want to run.
6. Enter appropriate values for the input variables.
7. Click **Done**.
8. Save your changes, and then activate the flow.
9. To run the flow, click **Run**.
    
    Or, you can launch the flow using an Apex trigger. Here’s an example.
    
    ```
    //Trigger Code
    trigger InitiateCalcJob on MulesoftJob__c (after update) {
    for (MulesoftJob__c job: Trigger.new) {
    if(Trigger.oldMap.get(job.id).Status__c == 'In Progress' && job.Status__c == 'Completed'){
    RunFlowFuture.runFlow(job.RBL_Job_Name__c);
    }
    }
    }
    // Future method code
    global class RunFlowFuture {
    public static Flow.Interview.Data_Processing_Flow rblFlow {get; set;}
    
    @future
    public static void runFlow(String ruleName) {
    if(ruleName != null){
    Map<String, Object> myMap = new Map<String, Object>();
    myMap.put('v1', 'String');
    rblFlow = new Flow.Interview.Data_Processing_Flow(myMap);
    rblFlow.start();
    }
    }
    } 
    ```

#### See Also

- [_Salesforce Help_: Run a Data Processing Engine Definition](https://help.salesforce.com/articleView?id=task_data_processing_engine_run.htm&language=en_US)