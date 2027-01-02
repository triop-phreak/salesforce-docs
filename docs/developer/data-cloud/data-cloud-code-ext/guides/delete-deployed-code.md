---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e375ef2fbb44c186bb6b33643aa9dbfd5202ae52485acca30cf22409ca7fa6d1
title: Delete Code Extension Deployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/delete-deployed-code.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/delete-deployed-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 359b40bcb22d26bc9b61f9412f441eeaeaf7ba2a8decd8412a44a906f84213a0
products:
  - Data 360
---
# Delete Code Extension Deployment

Permanently remove a code extension deployment from Data 360 when you no longer need it.

**important:** - You can’t undo this deletion.
- Before deleting a code deployment, remove or disable all dependencies that reference the code extension.

| Edition Table                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| User Permissions Needed                         |                                                        |
| ----------------------------------------------- | ------------------------------------------------------ |
| To delete a code extension deployment in Data 360: | Permission set: <ul><li>Data Cloud Architect</li></ul> |

1. Go to Data Cloud Setup. Under Developer Tools, select **Code Extension**.

2. Find the code extension deployment that you want to delete, click the arrow icon next to the code, and then select **Delete**.

3. Confirm the deletion when prompted.

The deletion completes in a few minutes. Review the code deployment list after a few minutes to verify the deletion.

## See Also

- [Monitor Custom Script Deployments and Execution History](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/view-deployment-details.md)
