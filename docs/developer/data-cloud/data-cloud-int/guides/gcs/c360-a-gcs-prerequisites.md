---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 273cfab5d8a0d406a8cd0d90f5c6ef291c3da6c6b35bd1695845c2e273a4d84f
title: Prepare Your Google Cloud Storage Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/gcs/c360-a-gcs-prerequisites.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-prerequisites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a15a5665e6721eefe8334ed5505f15f0809859fa59ff91626a07549e0a3275c
products:
  - Data 360
---
# Prepare Your Google Cloud Storage Connection

Before you can connect your Google Cloud Storage (GCS) to Data 360, gather the required information and complete the necessary actions in Google Cloud Storage.

## Gather Info in Google Cloud Storage

1. Identify or create the GCS bucket that stores your data.
2. Identify the folder within the GCS bucket that contains the data to connect. The root directory can't serve as the parent directory.

## Authorize Access to Google Cloud Storage

**note:** These steps involve third-party products so we can’t guarantee the accuracy of the steps involving Google Cloud Console.

Interoperability access and secret keys are credentials Salesforce uses ‌to identify and access your GCS bucket. Add a [service account](https://cloud.google.com/iam/docs/service-account-overview#service-account-permissions) as a principal in your GCS bucket, set the bucket permissions, and create interoperability keys for the service account. If your GCS instance restricts access by IP address, add the Data Cloud [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlist.

### Step 1 - Create Interoperability Keys for Google Cloud Storage Bucket

Interoperability keys, also called HMAC (Hash-based Message Authentication Code) keys, are credentials that you associate with a Google Cloud service or user account. We recommend using a Google Cloud service account with HMAC keys for production workloads.

To create an HMAC key for service account:

1.  In **Google Cloud Storage Platform** click **Cloud Storage**.

2.  Under Cloud Storage, click **Settings**.

3.  On the Interoperability tab, click **Service account HMAC**.

4.  Click **Create a Key**.

### Step 2 - Add a Principal to Google Cloud Storage Bucket

Add a service account as principal to your Google Cloud Storage bucket.

1.  In **Google Cloud Storage Platform** click **Cloud Storage**.

2.  Under Cloud Storage, click **Browser**.

3.  Click your bucket name, and click the **Permissions** tab.

4.  Under Permissions, for View by, select **PRINCIPALS**.

    For source connection, add the service account with these roles as principals:
    - Storage Legacy Bucket Reader

    - Storage Legacy Object Reader

    For target connection, assign these roles to the service account:
    - Storage Bucket Viewer

    - Storage Object Viewer

    Then grant the service account these roles on the bucket:
    - Storage Legacy Bucket Owner

    - Storage Legacy Object Owner

    If you use a Customer Managed Key (CMK), also add these permissions to the service account:
    - cloudkms.cryptoKeyVersions.useToEncrypt

    - cloudkms.cryptoKeyVersions.useToDecrypt

    **note:** If you use VPC Service Controls, allowlist the permissions that these roles grant.

### Step 3 - Set Permissions for Google Cloud Storage Bucket

Set up permissions on your Google Cloud Storage bucket.

1.  In **Google Cloud Storage Platform** click **Cloud Storage**.

2.  Under Cloud Storage, click **Browser**.

3.  Click your bucket name, and click the **Permissions** tab.

4.  Configure the permissions for the bucket and save.

    We support these permission configurations for a bucket.
    - **Public Access** - **Subject to object ACLs**
    - **Access Control** - **Fine Grained/Uniform**

After gathering this information and completing these actions in Google, you can [connect your GCS instance to Salesforce](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-gcs-connection.html).

## Next steps

[Set Up a Google Cloud Storage Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-gcs-connection.html)

[Create a Google Cloud Storage Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-data-streams.html)

## Next Step

- [Set Up a Google Cloud Storage Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-gcs-connection.md)
