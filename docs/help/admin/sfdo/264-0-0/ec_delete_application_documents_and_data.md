---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b973f432fc19fd86de773da9f0896b5ae19c205c0258c81a113ddcc4ed742ef7
title: Delete Application Documents and Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_delete_application_documents_and_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_delete_application_documents_and_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a9eb493e3e2402d85859df96187efd41fcd64f0885d7abf01b00685ced8a80c
description: Understand how to remove personally identifiable information from Education Cloud.
products:
  - Education
release: "264"
---
# Delete Application Documents and Data

Understand how to remove personally identifiable information from Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To delete application documents and data: | Education Cloud Full Access |

Applications contain a large amount of personal data, also known as personally identifiable information (PII). If applicants or students contact your team to remove their PII, you need a way to remove application documents and data, such as transcripts and letters of recommendation. For more information about Education Cloud and personally identifiable information, see [Data Protection and Privacy](https://help.salesforce.com/s/articleview?id=xcloud.data_protection_and_privacy.htm&type=5).

Consider these items when you delete application documents and data.

- Deleting an individual application doesn't delete its associated tasks, document checklist items, or files.
- Typically, admissions directors or Salesforce administrators manage application documents and data. If other staff members are involved, make sure they have the necessary permissions. In case of issues, ask your Salesforce administrator to verify permissions.

## Delete Documents

In Education Cloud, each application's related documents save as Document Checklist Item records. By default, you can't delete files from document checklist items.

### Enable Checklist Items with Attachments

Before users can delete documents, enable a setting that lets them ​​delete document checklist items.

1. From Setup, in the Quick Find box, search for Document Checklist Settings, and then select **Document Checklist Settings**.
2. Turn on **Checklist Items with Attachments**.

After you enable the Checklist Items with Attachments setting, if you delete a file's document checklist item while they're still related, you can't delete the file from Salesforce later.

### Delete an Application Requirement Document

1. From the App Launcher, search for and select **Document Checklist Items**.
2. Next to the file that you want to delete, click the Actions Menu ![Actions menu icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png) and select **Delete**.
3. Click **Delete** to confirm.

## Delete Data

A variety of records store the data that results from an applicant's responses to application questions. The subject of the question determines the type of record. For example, a Contact record stores a birthdate, and a Person Education record stores the information about the college an applicant previously attended.

1. From the App Launcher, search for and select the object that has the record you want to delete.
2. Click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png) and then select **Delete**. Alternatively, you can be more specific and delete individual fields from the record.
3. Click **Delete** to confirm.

See [Delete Records](https://help.salesforce.com/s/articleview?id=xcloud.basics_deleting_records.htm&type=5).