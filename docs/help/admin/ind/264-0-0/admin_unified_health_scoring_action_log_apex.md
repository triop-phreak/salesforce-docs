---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85901d540e7fc6bbc305b57d081128a91710ac396d0a319973465e205ec93704
title: Capture Scores and Score Categories in the Action Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_action_log_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_action_log_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 972a2e001dcfdf802c8a3e671d8237f24d6f28578cf0558acc02a4f3e60f4dff
description: The action history logged in Health Score Action Log doesn’t include score information by default. Use this custom Apex code with our Apex interface to capture score information in your logs.
products:
  - Health
release: "264"
---
# Capture Scores and Score Categories in the Action Log

The action history logged in Health Score Action Log doesn’t include score information by default. Use this custom Apex code with our Apex interface to capture score information in your logs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

## Custom Code

```
global class ApexClassForCustomLogs implements healthcloudext.IUnifiedHealthScore{//IMPORTANT: replace CustomActionLog with the name of the Apex class 
    public Boolean saveActionDetail(Map<String, String> request){
        try {
            String aSubject = request.get('subjectId');
            List<HealthScore> aHealthScore = [select CurrentScore from HealthScore where SubjectId=:aSubject and ScoreCategoryId='0gzRN00000001drYAA'];
            //IMPORTANT: Replace 0gzRN00000001drYAA with the Id of your score category.
            List<HealthScoreActionLog> acctList = new List<HealthScoreActionLog>();
        HealthScoreActionLog aHealthScoreActionLog = new HealthScoreActionLog(
             ActionDescription=request.get('actionDescription'),
             ActionIconUrl=request.get('actionIconUrl'),
             ActionLabel=request.get('actionLabel'),
             ActionName=request.get('actionName'),
             ActionStatus=request.get('actionStatus'),
             PerformedById=request.get('performedById'),
             SubjectId=request.get('subjectId'),
             ActionDate=datetime.now(),
            Score=aHealthScore[0].CurrentScore,
            ScoreCategoryId='0gzRN00000001drYAA'//IMPORTANT: Replace 0gzRN00000001drYAA with the Id of your score category.
        );
            acctList.add(aHealthScoreActionLog);
            Database.SaveResult[] srList = Database.insert(acctList, false);
            for (Database.SaveResult sr : srList) {
    if (sr.isSuccess()) {
        // Operation was successful, so get the ID of the record that was processed
        System.debug('Successfully inserted account. HealthScoreActionLog ID: ' + sr.getId());
    }
    else {
        // Operation failed, so get all errors
        for(Database.Error err : sr.getErrors()) {
            System.debug('The following error has occurred.');
            System.debug(err.getStatusCode() + ': ' + err.getMessage());
            System.debug('Account fields that affected this error: ' + err.getFields());
        }
    }
}
            //insert aHealthScoreActionLog;
            return true;
        }catch(DmlException e) {
          System.debug('An unexpected error has occurred: ' + e.getMessage());
          return false;
        }
    }
}
```

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Ensure that you replace the category ID in this sample code with the ID of the category that you want to log score information for. You can find the IDs of your score categories by either inspecting a category page’s URL, or you can run this query in the Developer Console Query Editor: `Select Id,CategoryName from ScoreCategory`.

And that’s it! Using this sample code, your action logs now also mention the specified score category and its score value at the time the action was triggered.