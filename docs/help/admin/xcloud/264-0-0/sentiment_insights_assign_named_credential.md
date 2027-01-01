---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33281c6d673a7051bd4191e11ea050c5acb3fc435f43a83d1a6ba89ef04d4b48
title: Assign the External Named Credential Permission Set to the Automated User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sentiment_insights_assign_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights_assign_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eade1da94154947460eba618731ab4a31656291dfbb7be9c31894326da06a3fd
description: Since the Survey Data Mapping for Sentiment Insights executes as an automated user, it's essential to assign the external named credential’s permission set to the automated user.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Assign the External Named Credential Permission Set to the Automated User

Since the Survey Data Mapping for Sentiment Insights executes as an automated user, it's essential to assign the external named credential’s permission set to the automated user.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses, and the Sentiment Insights license</td></tr></tbody></table>

1. In the Developer Console, click **Debug** and then click **Open Execute Anonymous Window** to open the Enter Apex Code window.
2. In the Enter Apex Code window, enter the following code to assign the external named credential’s permission set to the automated user.
    
    ```
    insert new PermissionSetAssignment(
        AssigneeId = [SELECT Id FROM User WHERE alias = 'autoproc'].Id,
        PermissionSetId = 'SELECT PermissionSet Id'
    );
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Enter the IDs of the automated user and the external named credential permission set.
3. Execute the code:
    1. To execute the entire code in the window, click **Execute** or press CTRL+E.
    2. To execute only selected lines of code, select the lines and click **Execute Highlighted** or press CTRL+SHIFT+E.