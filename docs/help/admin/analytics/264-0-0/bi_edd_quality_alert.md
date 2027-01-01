---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec6e7f3d6c42689bf98688206628cb0192d665edd2e6cc665e655516320c281
title: Handle Quality Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_quality_alert.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 830397738bb50be6d106e6fb23cb1277ce30fa960f8a22bcbf282c8ff5cbb260
description: Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Handle Quality Alerts

Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

To handle quality alerts:

1. Open the Data Alerts screen.
    1. Open the model and click **Performance**.
    2. On the Model Metrics overview page, choose **View All Alerts** in the Assess Deployment Readiness panel.
        
        ![Quality Alerts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_quality_alert_review.png)
2. Review any alerts that Einstein detected in your model or training data.
3. For each alert, decide which action to take.
    
    - If you choose to change a setting, Einstein prompts you to create a model version.
        
        ![Quality Alerts - prompt to update the model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_quality_alert_story_version.png)
        
        Einstein applies your change and creates a model version to analyze your data using the changed setting.
    - If you choose to ignore an alert, Einstein prompts you to confirm.
        
        ![Quality Alerts - prompt to confirm ignoring an alert](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_quality_alert_ignore_warning.png)
        
        Ignored alerts are moved to the Resolved tab.
        
        ![Quality Alerts - ignored alerts show up on the Resolved tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_quality_alert_resolved.png)
    - If you take no action, the alert remains on the Review tab.

- **[Disparate Impact Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_disparate_impact.htm&release=264.0.0&type=5)**  
    Indicates that there is a significant discrepancy in the way different classes are being treated, which can signal bias.
- **[Proxy Variable Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_proxy_variables.htm&release=264.0.0&type=5)**  
    Indicates that one or more variables are highly correlated to a sensitive variable, which means that the variable serves as a proxy variable in your analysis, which can signal bias. For example, a loan applicant's street address can serve as a proxy for ethnicity. Bias can be reflected in adverse approval rates if an institution's lending practices are discriminatory.
- **[Outliers Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_outliers.htm&release=264.0.0&type=5)**  
    Indicates the presence of uncommonly large or small numbers, potentially from data entry errors or rare events. Outliers influence averages, which can affect the accuracy of insights, predictions, and improvements.
- **[Strongest Predictors Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_correlation_high.htm&release=264.0.0&type=5)**  
    Indicates a variable that is so highly correlated to the outcome that it must be examined for possible data leakage. Leakage occurs when the data used to train your model includes one or more variables that contain the information that you are trying to predict.
- **[Multicollinearity Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_collinearity.htm&release=264.0.0&type=5)**  
    Indicates that two or more variables are highly correlated (for example, City and Postal Code). These variables can have a duplicate impact on the outcome. This condition is also known as multicollinearity.
- **[High Cardinality Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_cardinality.htm&release=264.0.0&type=5)**  
    Indicates that a variable contains more than 100 unique values.
- **[Missing Values Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_values_missing.htm&release=264.0.0&type=5)**  
    Indicates that a variable is missing a high percentage of values, which can lower the quality of your insights or model.
- **[Identical Values Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_values_identical.htm&release=264.0.0&type=5)**  
    Indicates that all values in a variable are identical.
- **[Recommended Buckets Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_buckets.htm&release=264.0.0&type=5)**  
    Indicates that, for a numerical value, Einstein Discovery devised an alternative set of buckets (grouping of data points based on ranges).
- **[Dominant Values Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_values_dominant.htm&release=264.0.0&type=5)**  
    Indicates that most values in a variable are in the same category, which can limit its contribution to the analysis.
- **[No Correlation Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_correlation_no.htm&release=264.0.0&type=5)**  
    Indicates that this variable explains no variation in the outcome and has no statistical significance.
- **[Imbalanced Distribution Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_imbalanced.htm&release=264.0.0&type=5)**  
    Indicates a disproportionate ratio of observations in each class in training data.
- **[Potential Data Leakage Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_values_constant.htm&release=264.0.0&type=5)**  
    Indicates that a value in an explanatory variable always results in the same outcome value, which can indicate data leakage. Data leakage occurs when your training data contains the information that you’re trying to predict. Leakage results in models that score optimistically high in training but perform less accurately on live data. To produce more realistic models that perform better at predicting outcomes, investigate and remove leaky predictor variables from your model.
- **[Area Under the Curve (AUC) Quality Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert_auc.htm&release=264.0.0&type=5)**  
    Indicates that this binary classification model's AUC metric is so high or low that it warrants further examination.
- **[R2 Quality Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert_r2.htm&release=264.0.0&type=5)**  
    Indicates that this model's R2 metric is so high or low that it warrants further examination.
- **[Cross-Validation Failure Alert](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert_cross_validation.htm&release=264.0.0&type=5)**  
    Indicates that cross-validation failed for this model.

#### See Also

- [Address Common Data Issues](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prep_data_issues.htm&release=264.0.0&type=5 "Handle common issues that you encounter during data prep for Einstein Discovery.")