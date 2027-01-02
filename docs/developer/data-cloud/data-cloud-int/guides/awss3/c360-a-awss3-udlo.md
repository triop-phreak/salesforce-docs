---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c638438df09517d1a87bcd9f9fb80269e6855aec3353023126bd5053c694d2d
title: Create an Unstructured Data Connection from Amazon S3
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awss3/c360-a-awss3-udlo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-udlo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e44d035bcc3840e65f128bfb8ba6ccdac49849f84be0527ee7e606f05ac6027
products:
  - Data 360
---
# Create an Unstructured Data Connection from Amazon S3

Connect unstructured data from Amazon S3 for use in your Agentforce, RAG, automation, and analytics workflows. First create an unstructured data lake object (UDLO) in Data 360 to reference the unstructured data. Then create a file notification pipeline to keep your UDLO up to date.

See the [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5) for a list of support file formats for unstructured data.

**important:** To ensure your unstructured data is properly connected to Data 360, first perform the steps to connect unstructured data from your external blob store, then set up file notifications, and finally put data in your external blob store.

**important:** IdP-based authentication is only supported for structured data.

## Create a UDLO for Unstructured Data from Amazon S3

Create a UDLO in Data 360 to reference unstructured data from Amazon S3.

| User Permissions Needed                                   |                      |
| --------------------------------------------------------- | -------------------- |
| To connect unstructured data from an external blob store: | Data Cloud Architect |

Before you begin:

Make sure you've set up a connection to Amazon S3.

1. From App Launcher, select Data Cloud.
2. Click **Data Lake Objects** and then click **New**.
3. From the New Data Lake Object menu, select From External Files, and click **Next**.
4. Choose the Amazon S3 connector, and click **Next**.
5. From the Select Connection dropdown list, select a connection. Data Cloud auto-populates the source based on the connection that you select.
6. In the Directory field, point to a specific folder or an entire directory in your blob store. All folders and subfolders in a directory are included. Optionally, use wildcard characters to specify a file name pattern for multiple files.
7. To add more directories, click **More Files**. You can include up to 5 directories.
8. Click **Next**.
9. Add an Object Name and an Object API Name for the UDLO. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&type=5).
10. From the Data Space dropdown list, select a data space in which to create the new UDMO or a data space from which to select an existing UDMO.
11. Map the UDLO to a UDMO.
    - To create a new UDMO, click **New**.
    - To use an existing UDMO, click **Existing**, and select a UDMO from the list.
12. Optionally, leave the checkbox selected to create a search index configuration for the UDMO using system defaults that automatically selects text fields and a chunking strategy for each field.
    You can deselect the checkbox and create a search index configuration later if you choose not to do so now.
13. Click **Next**, or if you created a search index configuration, review the details, and save your work.
14. After establishing the connection from your external blob store, set up a file notification pipeline to notify Data Cloud whenever files are added, updated, or deleted from your external blob store.

## Send File Notifications from Amazon S3 to Data 360

Create a file notification pipeline for Amazon S3 to notify a Salesforce external client app whenever unstructured data files are added, updated, or deleted from a bucket.

### Required AWS User Permissions

| User Permissions Needed                                                                         |                                                                                                           |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [AWS IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html)                   | AWS IAM `iam:AttachRolePolicy`                                                                            |
| [Amazon S3 bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html) | Create one bucket for your unstructured data and one bucket to store your AWS Lambda function source code |
| [AWS Lambda](https://docs.aws.amazon.com/lambda/)                                               | <ul> <li>`iam:CreateRole`</li><li>`lambda:CreateFunction` </li><li>`lambda:InvokeFunction`</li></ul>      |
| [AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/)                              | <ul><li>`secretsmanager:CreateSecret`</li> <li>`secretsmanager:PutResourcePolicy`</li></ul>               |

### Additional Tools

Before you begin install these additional tools.

- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- [jq](https://formulae.brew.sh/formula/jq)

### Create a Private-Public Key Pair and Certificate

To configure OAuth for the external client app you will use in your file notification pipeline, create a private/public RSA key pair and a digital x509 certificate.

**note:** If you already have an external client app that you want to use, ensure that you have the private/public RSA key pair you used to create the x509 certificate for that app, as you need them to enable OAuth in a subsequent step.

1. From your terminal, change directories to any folder.
2. Create the private/public key pair.
   ```
   openssl genrsa -out keypair.pem 2048
   ```
3. Create a digital certificate from the key pair.
   ```
   openssl req -new -x509 -nodes -sha256 -days 365 -key keypair.pem -out certificate.crt
   ```
4. Complete the questions as prompted.
5. Create a pkcs8 private key from the key pair.

   ```
   openssl pkcs8 -topk8 -nocrypt -in keypair.pem -out private.key
   ```

6. Keep the private/public key pair and the digital x509 certificate, as you need them in the following task.

### Download the S3 File Notification Installer Script and Function

1. Download the [S3 file notification installer script](https://github.com/forcedotcom/file-notifier-for-blob-store/tree/main/installers/aws).
2. Download and unzip [aws_lambda_function.zip](https://github.com/forcedotcom/file-notifier-for-blob-store/blob/main/cloud_function_zips/aws_lambda_function.zip).

### Set Up an External Client App and OAuth Settings

Set up an external client app to use in the file notification pipeline and apply necessary OAuth settings.

1. In Salesforce Setup, use the Quick Find box to search for and select **External Client App Manager**.
2. Click **New External Client App** and complete these basic information fields:
   - **External Client App Name**
   - **API Name**
   - **Contact Email**
3. Expand **API (Enable OAuth Settings)** and select **Enable OAuth**.
4. In the **Callback URL** field, enter a placeholder HTTPS URL (for example, `https://localhost/callback`).

   **note:** Salesforce requires a Callback URL to save OAuth settings, though the JWT Bearer flow does not use it at runtime.

5. Under **Selected OAuth Scopes**, add these scopes required by the pipeline:
   - **Manage user data via APIs (api)**
   - **Perform requests at any time (refresh_token, offline_access)**
   - **Manage Data Cloud Ingestion API data (cdp_ingest_api)**
6. Under **Flow Enablement**, select **Enable JWT Bearer Flow**.
7. Click **Upload Files** and upload your `certificate.crt` file.
8. Save the external client app.
9. On the newly created external client app’s detail page, open the **Policies** tab and click **Edit**.
10. Expand **OAuth Policies**:
    - Under **Plugin Policies**, set **Permitted Users** to **Admin approved users are pre-authorized**, then click **OK** on the confirmation prompt.
    - Under **App Policies**, select the **Profiles** or **Permission** Sets assigned to your pipeline’s Salesforce integration user.
11. Click **Save**.
12. Return to the **Settings** tab, expand **OAuth Settings**, and click **Consumer Key and Secret** to copy and save your consumer key.

### Run the Installation Script

The installation script is supported on macOS and Linux operating systems.

1. Download and install jq.
2. Download and install the AWS CLI.
3. From your terminal, enter your AWS credentials (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, and AWS_SESSION_TOKEN) and region.
4. In the directory where you extracted the file notification installer script, go to the `installers/aws` folder.
5. Open `input_parameters_s3.conf` and replace the environment variable values with your values.
6. Run the installer script. This command makes the file notification script executable.

   ```
   chmod +x setup_s3_file_notification.sh
   ./setup_s3_file_notification.sh input_parameters_s3.conf
   ```

- macOS users: When you run the installer script, you are transferred to the UI to authenticate. After authentication, return to the terminal. The script continues to run in the terminal.
- Linux users: When you run the installer script, an authentication link and code is displayed in the terminal. Copy the link and code to authenticate from your browser.

### Amazon S3 Variable Reference

Refer to these variables when creating a file notification pipeline from Amazon S3 to Data 360.

| Variable                                    | Definition                                                                                                                                                                             |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SF_USERNAME`                               | Your Salesforce org username                                                                                                                                                           |
| `SF_LOGIN_URL`                              | Your Salesforce org login URL                                                                                                                                                          |
| `AWS_ACCOUNT_ID`                            | Contains your [AWS Account Id](https://docs.aws.amazon.com/IAM/latest/UserGuide/console_account-alias.html#ViewYourAWSId).                                                             |
| `REGION`                                    | Your AWS region                                                                                                                                                                        |
| `EVENT_S3_SOURCE_BUCKET`                    | The S3 bucket that contains your unstructured data source                                                                                                                              |
| `EVENT_S3_SOURCE_KEY`                       | The data folder within your `EVENT_S3_SOURCE_BUCKET`                                                                                                                                   |
| `LAMBDA_FUNCTION_S3_BUCKET`                 | Contains the name of the S3 bucket that contains the source code ZIP file to run your Lambda function.                                                                                 |
| `LAMBDA_FUNC_LOC_S3_KEY`                    | Contains the S3 key for the Lambda function inside the S3 bucket                                                                                                                       |
| `SOURCE_CODE_LOCAL_PATH`                    | The local path for your function's source code                                                                                                                                         |
| `LAMBDA_ROLE`                               | The name of the execution role to run the Lambda function. This can be any string.                                                                                                     |
| `LAMBDA_FUNCTION_NAME`                      | The name of the Lambda function to be deployed in your AWS account. This can be any string.                                                                                            |
| `RSA_PRIVATE_KEY`                           | Contains the name of the secret you create in AWS Secret Manager when you upload the RSA private key (PEM file). Note: Do not put the contents of keypair.pem file into this variable. |
| `CONSUMER_KEY_NAME`                         | Contains the name of the secret you create in AWS Secret Manager when you upload the Consumer Key created in your external client app                                                  |
| `CONSUMER_KEY_VALUE`                        | The Consumer Key created in your external client app                                                                                                                                   |
| `PEM_FILE_PATH`                             | Contains the complete path to the keypair.pem file on your local machine. For example: `/Users/Name/Documents/keypair.pem`                                                             |
| `CALLBACK_URL`                              | Contains the callback URL (endpoint) that Salesforce calls back to your application during OAuth.                                                                                      |
| `AWS_ACCESS_KEY_ID`                         | Contains the access key associated with your IAM user or role                                                                                                                          |
| `AWS_SECRET_KEY`                            | Contains the credentials needed to connect to your access key                                                                                                                          |
| `AWS_SECURITY_TOKEN` or `AWS_SESSION_TOKEN` | Contains the credentials needed to sign API requests to AWS                                                                                                                            |

### Troubleshooting File Notifications

These common issues can occur when setting up an external client app or S3 file notification in Data 360. If you don’t see data connected in your org after loading unstructured data into S3 and creating a file notification pipeline, review these requirements.

**External Client App**

Ensure that you have:

- Used a valid consumer key and RSA private key. If you're using a consumer key from a previously configured external client app, check that the app and Salesforce org still exists.
- Set all three required scopes in the external client app, as documented.
- Authenticated your external client app. In the Quick Find, search for "External Client Apps OAuth Usage". You should see your external client app and a user count of 1.
- Uploaded a `.crt` file in the external client app, not a `.pem` or `.key` file.
- Used a `.pem` file when creating the RSA private key.
- Used a single set of keys (`.crt`, `.pem`, and `.key`) for both the cloud function and the external client app.
- Used the correct pattern for key names, as specified in the variable reference.

**Unstructured Data Files and UDLO Creation**

Ensure that you have:

- Aligned the directory structure of the external blob store source directory and the UDLO directory. For example, if the external blob store parent directory is named `data`, and you configure the UDLO directory field as `files`, Data 360 looks for files at this path: `<Cloud Provider Bucket>/data/files`.
- Correctly set the file type extensions and have matched the case used in the file names for the unstructured data files when creating the UDLO.

**Installer Script and Cloud Function**

Ensure that you have:

- Properly set all input parameters.
- Provided a valid Salesforce Org login url and username.
- Uploaded the correct, latest cloud function zip for your notification pipeline. For example, don't use the GCS cloud function zip for an Azure notification pipeline.
- Used valid and non-expired AWS JIT credentials for the admin access role (`AWS_SESSION_KEY`, `AWS_ACCESS_KEY`, `AWS_SECRET_ACCESS_KEY`).

**Additional Troubleshooting**

| Section             | Issue                                                                       | Reason                                                                                                                                                 | Solution                                                                                                                                               |
| ------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| External Client App | 400 error in cloud function logs                                            | The certificate (`.crt`) file used in the external client app is not associated with the RSA private key file (`.pem`) uploaded to the cloud provider. | Recreate the keys and replace the existing key (`.pem`) file uploaded to the cloud provider with the certificate file used in the external client app. |
| External Client App | 403 error in cloud function logs                                            | The external client app Org URL does not properly execute or is not available.                                                                         | Ensure OAuth scopes are set properly and that the Org URL is reachable from a browser.                                                                 |
| External Client App | 400 error in cloud function logs                                            | The external client app policy settings are incorrect.                                                                                                 | Edit the policies in the external client app: Set IP configuration to Relax IP restrictions and enable OAuth username and password.                    |
| Data explorer       | Files uploaded to the cloud bucket/container are not refreshed in UDLO/UDMO | Incorrect file types were uploaded, for example, a UDLO is set to accept PDF files but HTML files were uploaded.                                       | Upload the correct file types, or create new UDLOs for the file types and upload the files again.                                                      |

## See Also

- [_Salesforce Help_: OAuth 2.0 Authorization Errors](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flow_errors.htm&type=5)
- [_Salesforce Help_: Unstructured Data Workflow](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_workflow.htm&type=5)
- [_Salesforce Help_: Use Data 360 Search for AI, Automation, and Analytics](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_ground_ai.htm&type=5)
- [_Salesforce Help_: Create a Vector Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5)
- [_Salesforce Help_: Create a Hybrid Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&type=5)
- [_Salesforce Help_: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?id=data.c360_a_rag_overview.htm&type=5)
- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
- [Troubleshoot SSE-KMS with VPC Endpoint Errors](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-bucket-policies-troubleshooting.md)
