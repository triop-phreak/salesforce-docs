---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67e4fa59428733e94489a208c6873daaddab9a6d5df29fc90c2b5258e9841c67
title: Retrieve S3 Connector Metadata with Workbench
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/s3/c360-a-retrieve-s3-connector-metadata-using-workbench.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-retrieve-s3-connector-metadata-using-workbench.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 284a5248a08d4dc88230514467917ef92848dbc115a343a91de7e50293b71235
products:
  - Data 360
---
# Retrieve S3 Connector Metadata with Workbench

You can retrieve the metadata of an S3 Connector by using Workbench.

Complete the prerequisite of [Defining the Metadata of S3 Connector](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-rotate-s3-credentials.md)

1.  Log in to Workbench, click **migration** and select **Retrieve**.

    ![Retrieve S3 connector metadata using workbench](https://developer.salesforce.com/docs/media/c360a_s3dataconnector_workbench_retrieve.png)

2.  Click **Choose File** and supply the `unpackaged xml`. Click **Next**.

    The file referenced in the command must be the name of the `unpackage.xml` created in [Defining the Metadata of S3 Connector](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-rotate-s3-credentials.md) step.

    ![S3 connector metadata Unpackage XMl file retrieval via workbench](https://developer.salesforce.com/docs/media/c360a_s3dataconnector_workbenchretrieve_unpackage_xml.png)

3.  Review the staged retrieve request and click **Retrieve**.

    In this screenshot **Expand All** link is clicked.

    ![S3 Connector metadata retrieval review on workbench](https://developer.salesforce.com/docs/media/c360a_s3dataconnector_workbenchretrieve_review.png)

4.  Click **Download ZIP File** and download the retrieved package.

    ![S3 data connector metadata download via workbench](https://developer.salesforce.com/docs/media/c360a_s3dataconnector_retrieve_workbench_download_zip.png)

    Rename the file recognizably to use in later steps.

Proceed to [Update the S3 access key and secret key attributes](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-rotate-s3-credentials.md).
