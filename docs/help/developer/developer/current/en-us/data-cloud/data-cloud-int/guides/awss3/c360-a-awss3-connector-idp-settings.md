---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c5e94472ffccfc854b26bf084093a3351166bbd0ad2e5171d008a5c69fbf8c4
title: Use Identity Provider–Based Authentication for S3 Connectors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awss3/c360-a-awss3-connector-idp-settings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector-idp-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3769c13efa235ecdd9b710bd73bd09e701ce3ce48e85f754a72de4cbc573a887
products:
  - Data 360
---
# Use Identity Provider–Based Authentication for S3 Connectors

Add an identity provider (IdP) and create the necessary policies in AWS to use IdP-based authentication when connecting to an S3 bucket using S3 connectors.

Before you begin, refer to [Set Up Amazon S3 Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awss3-connection.md) and create an S3 connection. Copy the generated External ID.

**important:** IdP-based authentication is only supported for structured data.

1.  Add an identity provider for Salesforce in AWS.
    1.  In the navigation pane of IAM, choose **Identity providers**, and then choose **Add provider**.

    2.  For **Configure provider**, choose **OpenID Connect**.

    3.  Enter the My Domain URL details for the provider URL and audience.

        | IdP Details in AWS Management Console | URL Format                          | Example                                                                                      |
        | ------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------- |
        | Provider URL                          | _My Domain URL_/services/connectors | `https://dlt0000007luz2am-dev-ed.develop.test1.my.pc-rnd.salesforce.com/services/connectors` |
        | Audience                              | _My Domain URL_                     | `https://dlt0000007luz2am-dev-ed.develop.test1.my.pc-rnd.salesforce.com`                     |

        **tip:** To find the My Domain URL of your org, go to Setup, click Settings, and then Company Settings. Click My Domain to find your Current My Domain URL. For more information, see [My Domain](https://help.salesforce.com/s/articleView?id=domain_name_overview.htm).
        In addition, to avoid errors, don't add special characters (such as '/') to the end of URLs.

    4.  Verify the information you provided and choose **Add provider**.

        IAM attempts to retrieve and use the top intermediate CA thumbprint of the OIDC IdP server certificate to create the IAM OIDC identity provider.

2.  Create the necessary roles in AWS for the Data Cloud S3 connector to connect with an S3 bucket. See [Creating a role using custom trust policies (console)](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-custom.html).

3.  Associate a permission policy to the role. See [Amazon S3 Bucket Policies and Permissions](https://help.salesforce.com/s/articleView?id=c360_a_s3_bucket_policies.htm&language=en_US&type=5) for applicable permission policies.

    The example policy includes two distinct sets of permissions:
    - **Test Connection** (`ManageTestConnectionFile`): `s3:PutObject`, `s3:GetObject`, and `s3:DeleteObject` on the `tempValidationFile*.tmp` pattern are required for the **Test Connection** to pass.
    - **Data operations** (`WriteToParentDirectory`): Additional permissions, such as `s3:PutObject` on the target path, are required for Data 360 to perform the intended data operations (for example, writing a segment to S3).

    Example permission policy:

    ```nolang
    {
        "Version": "2012-10-17",
        "Statement": [
            {
                "Sid": "LocateTargetBucket",
                "Effect": "Allow",
                "Action": "s3:GetBucketLocation",
                "Resource": "arn:aws:s3:::example-data360-target"
            },
            {
                "Sid": "ListParentDirectory",
                "Effect": "Allow",
                "Action": "s3:ListBucket",
                "Resource": "arn:aws:s3:::example-data360-target",
                "Condition": {
                    "StringLike": {
                        "s3:prefix": ["inbound/", "inbound/*"]
                    }
                }
            },
            {
                "Sid": "WriteToParentDirectory",
                "Effect": "Allow",
                "Action": "s3:PutObject",
                "Resource": "arn:aws:s3:::example-data360-target/inbound/*"
            },
            {
                "Sid": "ManageTestConnectionFile",
                "Effect": "Allow",
                "Action": ["s3:PutObject", "s3:GetObject", "s3:DeleteObject"],
                "Resource": "arn:aws:s3:::example-data360-target/tempValidationFile*.tmp"
            },
            {
                "Sid": "UseTargetKeyThroughS3",
                "Effect": "Allow",
                "Action": ["kms:GenerateDataKey", "kms:Decrypt"],
                "Resource": "arn:aws:kms:us-east-1:123456789012:key/11111111-2222-3333-4444-555555555555",
                "Condition": {
                    "StringEquals": {
                        "kms:ViaService": "s3.us-east-1.amazonaws.com"
                    },
                    "StringLike": {
                        "kms:EncryptionContext:aws:s3:arn": [
                            "arn:aws:s3:::example-data360-target/inbound/*",
                            "arn:aws:s3:::example-data360-target/tempValidationFile*.tmp"
                        ]
                    }
                }
            }
        ]
    }

    ```

4.  Associate a trust policy to the role using the External ID obtained during the [S3 connection setup](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awss3-connection.md).

    Example trust policy:

    ```nolang
    {
        "Version": "2012-10-17",
        "Statement": [
            {
                "Effect": "Allow",
                "Principal": {
                    "Federated": "arn:aws:iam::240852588578:oidc-provider/dlt0000007luz2am-dev-ed.develop.test1.my.pc-rnd.salesforce.com/services/connectors"
                },
                "Action": "sts:AssumeRoleWithWebIdentity",
                "Condition": {
                    "StringEquals": {
                        "dlt0000007luz2am-dev-ed.develop.test1.my.pc-rnd.salesforce.com/services/connectors:sub": "app:DE809C7E:1E96683A"
                    }
                }
            }
        ]
    }

    ```

5.  Get the Amazon Resource Name (ARN) of the role and use it as the IAM Role Name to [Set Up Amazon S3 Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awss3-connection.md).
