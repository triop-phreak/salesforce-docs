---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20283a847380daac76b8f8e4b01d61300062a22200412f2e62dead31efd5ce54
title: Deploy S3 Connector Metadata with Workbench
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/s3/c360-a-deploy-s3-connector-metadata-using-workbench.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-deploy-s3-connector-metadata-using-workbench.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 543bc7efd57d743595b01bb7276db0affd81589fc26f42af9963a73ef4b28642
products:
  - Data 360
---
# Deploy S3 Connector Metadata with Workbench

Use Workbench to deploy the metadata package.

Complete the prerequisite of [Creating the S3 Connectors Package for Deployment](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-rotate-s3-credentials.md)

1.  Log in to Workbench, click **migration** and select **Deploy**.

    ![S3 data connector metadata deployment via workbench](https://developer.salesforce.com/docs/media/c360a_s3dataconnector_workbench_deploy.png)

2.  Choose the package file and click **Next**.

    It’s recommended to select **Single Package** and **Check Only** to rule out deployment issues.

    ![S3 data connector metadata deployment via workbench choose package file](https://developer.salesforce.com/docs/media/c360a_s3dataconnector_workbench_deploy_zip_file.png)

3.  Verify the staged job and click **Deploy**.

    ![S3 data connector metadata deployment via workbench final deployment](https://developer.salesforce.com/docs/media/c360a_s3dataconnector_workbench_deploy_final.png)

Proceed to [Verify the Metadata Deployment](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-rotate-s3-credentials.md).
