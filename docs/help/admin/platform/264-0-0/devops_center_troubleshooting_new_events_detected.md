---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20b17143b8accff02b6a795502473603b5d04a52fbca06ef9c612c2c3b3c7b34
title: "Error: Promotion Stopped Due to New Events Dialog"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_troubleshooting_new_events_detected.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_new_events_detected.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e60e23251675979b16c0cade5aff9615d4b7cdfa7e179b59abf3af538072da3
description: This error can occur if you attempt to promote work items but DevOps Center is processing pending events from the source control system. You sometimes see this dialog in combination with the “Too Many Callouts” error message. To fix this error, you perform a SOQL query to determine if event processing is continuing as expected or has stalled.
products:
  - Salesforce Platform
release: "264"
---
# Error: Promotion Stopped Due to New Events Dialog

This error can occur if you attempt to promote work items but DevOps Center is processing pending events from the source control system. You sometimes see this dialog in combination with the “Too Many Callouts” error message. To fix this error, you perform a SOQL query to determine if event processing is continuing as expected or has stalled.

1. In DevOps Center, click the Home button.
2. Click the quick access menu (![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/resources-global/_corporate/images/gear.png)) then click **Developer Console**.
    
    In this example, the target stage is UAT.
    
    1. Select the Query Editor tab.
    2. Execute this SOQL query to list the current commit information that DevOps Center is processing.
        
        Substitute the name of your target stage and DevOps Center project name.
        
        ```html
        SELECT Id, Name, sf_devops__Branch__r.sf_devops__Remote_Reference__c, sf_devops__Branch__r.sf_devops__Remote_Reference_Date__c
        FROM sf_devops__Pipeline_Stage__c WHERE Name = 'UAT' and sf_devops__Pipeline__r.sf_devops__Project__r.Name = 'Recruiting App'
        ```
    3. Note the values in the sf\_devops\_Remote\_Reference\_\_c and sf\_devops\_Remote\_Reference\_Date\_\_c fields.
    4. Attempt the promotion again.
        
        If the promotion is successful, you can continue with your work. If the promotion is unsuccessful, go to the next step.
    5. In Developer Console, execute the query again.
    
    - If the values in the sf\_devops\_Remote\_Reference\_\_c and sf\_devops\_Remote\_Reference\_Date\_\_c fields changed, DevOps Center is processing the events correctly. Keep trying the promotion until all external events are processed.
    - If the values in the sf\_devops\_Remote\_Reference\_\_c and sf\_devops\_Remote\_Reference\_Date\_\_c fields didn’t change between executions, DevOps Center has encountered an error processing the events. Go to the next step.
3. In Pipeline Stages, click the dropdown menu in the target stage, then select **View Branch in Source Control**.
    
    In this example, the target stage is UAT.
4. In GitHub, find the unique ID (SHA) for the latest commit.
    1. Click the Commits history icon, which is a clock next to the total number of commits for this branch.
        
        ![The GitHub UI, where you can click the Commits icon to view a list of commits.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/ts-github-commits-icon.jpg)
        
        The most recent SHA is listed first.
    2. Click the Copy Full SHA icon.
        
        ![The Commits list in GitHub for the UAT branch. You can click the Copy icon to copy the SHA for later use.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/ts-github-commits-list.jpg)
    3. Keep the SHA in your clipboard, or paste it in a text file to save it for use in the next step.
5. View the list of branches.
    1. In DevOps Center, in the org URL, delete `sf_devops/DevOpsCenter.app` and replace it with `lightning/o/sf_devops__Branch__c/list`.
        
        ```html
        https://<my-domain>.lightning.force.com/lightning/o/sf_devops__Branch__c/list
        ```
    2. Find the branch record that corresponds to the target branch, for example, recruiting\_app\_uat.
        
        If you don’t see any branches or the repo contains many branches, create a list view to display your branches. To find the exact branch, include the branch name.
        
        ![Branches list view with branch name field added.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/ts-branches-list-view.jpg)
    3. Delete the existing value for Remote Reference and paste the SHA that you copied.
    4. Update the Remote Reference Date field to the current date and time.
    5. Click **Save**.
6. Promote the work items.