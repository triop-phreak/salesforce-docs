---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 583fe9f988c8ad253fc336252cbcb42632fd30c7cc3ef2d0dd3414ff1faf1e06
title: Permission Sets and Permissions for Einstein Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_setup_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79632d7f6e5cdf8f82b37cb1b4bac6618f838a152dcf2aa315d21a1696aa15a4
description: To provide user access to Einstein Discovery functionality, the CRM Analytics Plus license and Einstein Predictions license provide standard permission sets and permissions that you can assign to user accounts.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Permission Sets and Permissions for Einstein Discovery

To provide user access to Einstein Discovery functionality, the CRM Analytics Plus license and Einstein Predictions license provide standard permission sets and permissions that you can assign to user accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Identical Permission Sets for Both Licenses

Both the CRM Analytics Plus license and Einstein Predictions license provide two identical permission sets.

 
| Permission Set | Provides |
| --- | --- |
| CRM Analytics Plus User | Restricted access to use a model, including getting predictions and improvements derived from a model |
| CRM Analytics Plus Admin | Admin-level access to all Einstein Discovery features, including the ability to create and deploy models |

These permission sets are automatically created when the CRM Analytics Plus or Einstein Predictions license is provisioned in your org. To learn more, see [License and Permission Requirements for Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_about_license.htm&type=5&language=en_US).

.

## CRM Analytics Plus User Permission Set

The CRM Analytics Plus User permission set provides single-user access to read-only features enabled by the CRM Analytics Plus or Einstein Predictions license.

 
| User Permission | What It Enables |
| --- | --- |
| Use Einstein Discovery | Use Einstein Discovery and view the models that you have permission to view. |
| View Einstein Discovery Recommendations | View Einstein Discovery predictions, improvements, and related details that are derived from a deployed model. To learn more, see [Predict & Improve Outcomes](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prediction.htm&type=5&language=en_US). |

## CRM Analytics Plus Admin Permission Set

The CRM Analytics Plus Admin permission set provides admin-level access to all features enabled by the CRM Analytics Plus or Einstein Predictions license.

  
| User Permission | What It Enables | To Learn More |
| --- | --- | --- |
| Can Deploy and Manage Einstein Discovery predictions | Deploy and manage Einstein Discovery prediction definitions and models. | [Deploy Models](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy.htm&type=5&language=en_US) and [Manage Prediction Definitions and Models](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager.htm&type=5&language=en_US) |
| Can Run Einstein Discovery for Reports | Run Einstein Discovery analysis on reports. | [Analyze Reports with Einstein Discovery for Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_intelligent_overview.htm&type=5&language=en_US) |
| Create and Update Einstein Discovery Models | Create models to discover relationships between a business relevant metric and the explanatory variables that are potential influencers of that metric. | [Create and Manage Stories](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story.htm&type=5&language=en_US) |
| (Deprecated) Ignore predicate when creating model from dataset | (Deprecated) Previously required to create an Einstein Discovery model from a dataset with a predicate. |   |
| Manage Einstein Discovery | Access all Einstein Discovery features and see all datasets and models created by users. | [Create and Manage Stories](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story.htm&type=5&language=en_US), [Deploy Models](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy.htm&type=5&language=en_US) and [Manage Prediction Definitions and Models](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager.htm&type=5&language=en_US) |
| Use Einstein Discovery | Use Einstein Discovery and view the datasets and models that you have permission to view. | [Open a Story](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_open.htm&type=5&language=en_US) and [Navigate a Story](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_navigate.htm&type=5&language=en_US) |
| View Einstein Discovery Recommendations | View Einstein Discovery predictions and improvements that are derived from a model. | [Predict & Improve Outcomes](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prediction.htm&type=5&language=en_US) |

## Custom Permission Sets for Einstein Discovery Users

In addition to the standard permission sets provided with your CRM Analytics Plus or Einstein Predictions license, you have the option to create custom permission sets that give users access to specific combinations of analytics functionality, including Einstein Discovery features. If you create a custom permission set:

- For **Licenses**, select **CRM Analytics Plus**.
- For **System Permissions**, select the Einstein Discovery permissions you want to grant in this permission set.

#### See Also

- [Assign Einstein Discovery Permission Sets to Users](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_assign_permsets.htm&release=264.0.0&type=5 "After you have defined permission sets for Einstein Discovery users, you can assign the appropriate permission sets to individual users or groups of users. You can assign multiple permission sets to an individual user account.")