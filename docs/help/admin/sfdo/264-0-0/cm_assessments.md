---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d84bc4a82815fc2bea8417a10e21f0418086348da92e590b2feb94d40172a263
title: Manage Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e085d7d735769ff34cff36dd19163e27566c41fe0f4ddc7af66682464842c74a
description: Use assessments, assessment scores, and charts to track your clients' progress.
products:
  - Nonprofit
release: "264"
---
# Manage Assessments

Use assessments, assessment scores, and charts to track your clients' progress.

- **[Overview](https://help.salesforce.com/s/articleView?id=sfdo.cm_assessments.htm&release=264.0.0&type=5)**  
    Assessments are numeric measurements of characteristics related to a client's care, such as English language proficiency or a financial literacy score.
- **[Enter Assessment Scores](https://help.salesforce.com/s/articleView?id=sfdo.cm_assessments.htm&release=264.0.0&type=5)**  
    Use assessment scores and charts to track your clients' progress.
- **[Add Threshold Markers to Assessment Charts](https://help.salesforce.com/s/articleView?id=sfdo.cm_assessments.htm&release=264.0.0&type=5)**  
    Add horizontal threshold lines to your Assessment Charts and quickly see your client's progress towards the goals you set. You decide the number of thresholds, their values, line colors, and labels.

## Overview

Assessments are numeric measurements of characteristics related to a client's care, such as English language proficiency or a financial literacy score.

Case Managers can track their clients’ Assessment scores over time and see a chart of those scores. Your admin will configure the available Assessment scores and Assessment types.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_tip.png)

Tip Since each organization works with Assessments in different ways, Assessment Score fields are flexible. You can continue using the scoring systems you already have in place (for example, a scale of 1-10 or even a monetary value, such as monthly income). As long as Assessment Scores use numeric values, Case Management can store and render them on the Assessment Chart.

## Enter Assessment Scores

Use assessment scores and charts to track your clients' progress.

To record Assessment Scores for a client:

1. Navigate to the client's Contact record.
2. Click the **Assessments** related list, then click **New**.
    
    ![Assessments related list showing Assessment Name, Client, Total Score, Comments, and more](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/createassessment.png)
3. Enter the **Assessment Name**. We recommend using a standardized naming convention, such as: Client Name, Assessment type, Date.
4. Enter the **Assessment Completed Date**.
5. Optionally, add a Program Engagement.
6. Enter the Assessment score. It must be a numeric value.
7. Optionally, add comments.
8. Click **Save**.
    
    ![Assessments chart showing three months of Assessments and a comment on the last score](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/assessmentchart.png)
9. Click **Refresh** to see your Assessment scores on the Assessment Chart. Note that clicking a score name in the legend toggles that score on and off. Also, hovering over the score displays the comment.

If your org has configured multiple Assessment types, choose the record type and click **Next** to enter Assessment scores.

![New Assessment showing Select a record type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/chooseassessmenttype.png)

To select from multiple Assessment types on the Assessment Chart, select the Assessment Record Type from the Record Type dropdown.

![Assessments chart showing Assessment type selection dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/recordtypefilter.png)

You can also control the display by filtering on Start and End Dates.

## Add Threshold Markers to Assessment Charts

Add horizontal threshold lines to your Assessment Charts and quickly see your client's progress towards the goals you set. You decide the number of thresholds, their values, line colors, and labels.

For example, you have an assessment for measuring where a client is in terms of financial literacy. You could set threshold lines of Basic with a blue line at 20, Average with a yellow line at 40, and Advanced with a green line at 80.

Create thresholds in Custom Metadata Types:

1. In Setup, enter Custom Metadata Types in Quick Find, and then click **Custom Metadata Types**.
2. Next to Assessment Thresholds, click **Manage Records**.
3. Click **New**.
4. Enter your threshold details. Label is what you use internally to identify the threshold and Title is the display name.
5. Save your threshold.