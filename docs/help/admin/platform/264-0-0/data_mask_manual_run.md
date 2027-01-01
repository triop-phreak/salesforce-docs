---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bad5355020cb36aa44c7605bbd669be9caef3e062108647922bcbd8dec597318
title: Run a Data Mask Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_manual_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_manual_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1738b39a73eac10624ff2aba01f4168eb569e69c5eccbb4a07431cd006bf01c
description: While the Data Mask package can be installed and configured in your production org, data masking jobs only run in sandbox orgs. That way, the data in the production org isn’t accidentally masked. When the configuration is complete, you can mask your sandbox data. Run the mask each time you want to replace or delete the data in your sandbox. Or, set the mask to automatically run each time you refresh your sandbox.
products:
  - Salesforce Platform
release: "264"
---
# Run a Data Mask Job

While the Data Mask package can be installed and configured in your production org, data masking jobs only run in sandbox orgs. That way, the data in the production org isn’t accidentally masked. When the configuration is complete, you can mask your sandbox data. Run the mask each time you want to replace or delete the data in your sandbox. Or, set the mask to automatically run each time you refresh your sandbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

1. From your Configuration tab in your sandbox, click **Run** and then **Confirm**.
2. To monitor the progress of a masking run, click the **Jobs** tab and then the mask name link. From the Affected Records section, you can choose to wrap or clip the text for any of the fields from the dropdown. To open another masking run or investigate any errors, close the tab.
    
     
    | Summary Items | Description |
    | --- | --- |
    | Scheduled or Summary | The date and time that the mask runs. For a manual mask run, it shows a summary, otherwise it shows the scheduled run time. The summary explains the job status. For example, in the queue, it identifies whether a job is completed. It shows the configuration from where the job was created. If a configuration is deleted after a job runs, it displays \[Deleted\]. |
    | \[Object Name\] | The status of the field now being masked. For example, for a contact, you see loading records, acting on records, and clean up. |
    | Jobs Completed | A green check mark indicates that the masking job is complete. |
    | Affected Records (X) | If any of the records are affected during the mask run, you see the object name, number matched, deleted, masked, or errors. By closing the dialog, you can view another mask job or investigate any errors from the Failures section. |
    | Errors | It shows the object name, its record id, the type of error, and any associated message. |
3. To verify that records are masked properly, manually spot-check your sandbox data. Then you can grant more users access to the sandbox.

The masking process runs asynchronously and can take several hours for large sandboxes. Data Mask bypasses these automations during execution, including objects from Managed Packages.

- Triggers
- Workflow Rules
- Validation Rules
- Flows
- Feed Tracking

Data Mask also deletes all Field History Tracking associated with the Object when the masking job is complete.

If the Email Deliverability setting is set to All Emails, you receive an email when the job completes.

- **[Stop Data Mask Job](https://help.salesforce.com/s/articleView?id=platform.data_mask_manual_abort.htm&release=264.0.0&type=5)**  
    You can stop a current running data mask job.

#### See Also

- [Guidelines for Configuring Deliverability Settings for Emails Sent from Salesforce](https://help.salesforce.com/s/articleView?id=sales.emailadmin_deliverability.htm&type=5&language=en_US)
- [Data Mask Considerations](https://help.salesforce.com/s/articleView?id=platform.data_mask_considerations.htm&release=264.0.0&type=5 "When running Data Mask in your sandbox, it’s important to understand how rules and records are handled.")
- [Stop Data Mask Job](https://help.salesforce.com/s/articleView?id=platform.data_mask_manual_abort.htm&release=264.0.0&type=5 "You can stop a current running data mask job.")