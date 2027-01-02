---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3778dd04128706449989d01247be5b75b597839d072ad3b6a8c7455c98628411
title: Create an Unstructured Data Lake Object (UDLO)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/gcs/c360-a-gcs-udlo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-udlo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e75540b8fd656dd37bf1a972625263b36534a361a8830b4472cc9e278f105bf8
products:
  - Data 360
---
# Create an Unstructured Data Lake Object (UDLO)

Connect unstructured data from Google Cloud Storage (GCS) for use in your Agentforce, RAG, automation, and analytics workflows. First create an unstructured data lake object (UDLO) in Data 360 to reference the unstructured data. Then create a file notification pipeline to keep your UDLO up to date.

See the [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5) for a list of support file formats for unstructured data.

**important:** To properly connect your unstructured data to Data 360, first connect your external blob store, then set up file notifications, and finally add data to the blob store.

## Create a UDLO for Unstructured Data from GCS

Create a UDLO in Data 360 to reference unstructured data from GCS.

| User Permissions Needed                                   |                      |
| --------------------------------------------------------- | -------------------- |
| To connect unstructured data from an external blob store: | Data Cloud Architect |

Before you begin:

Confirm that you've set up a connection to GCS.

1. From App Launcher, select Data Cloud.
2. Click **Data Lake Objects** and then click **New**.
3. From the New Data Lake Object menu, select From External Files, and click **Next**.
4. Choose the Google Storage connector, and click **Next**.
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

## Send File Notifications from Google Cloud Storage to Data 360

Create a file notification pipeline for Google Cloud Platform (GCP) Storage to notify a Salesforce external client app whenever unstructured data files are added, updated, or deleted from a bucket.

Required User Permissions

| User Permissions Needed                                                        |                                                                                                                                                          |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GCP                                                                            | <ul><li>Minimum role: Editor</li><li>Either the Project IAM Admin role or the `resourcemanager.projects.setIamPolicy` permission</li></ul>               |
| [Cloud Storage bucket](https://cloud.google.com/storage/docs/creating-buckets) | -                                                                                                                                                        |
| [gcloud CLI](https://cloud.google.com/sdk/docs/install)                        | -                                                                                                                                                        |
| [GCP Secret Manager](https://cloud.google.com/secret-manager/docs)             | Either the Secret Manager Admin role or these permissions: <ul><li>`secretmanager.secrets.setIamPolicy`</li><li>`secretmanager.secrets.create`</li></ul> |

### Create a Private-Public Key Pair and Certificate

To configure OAuth for the external client app you will use in your file notification pipeline, create a private/public RSA key pair and a digital x509 certificate.

**note:** If you already have an external client app that you want to use, confirm that you have the private/public RSA key pair you used to create the x509 certificate for that app, as you need them to enable OAuth in a subsequent step.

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

### Download the GCS File Notification Installer Script and Function

1. Download the [GCS file notification installer script](https://github.com/forcedotcom/file-notifier-for-blob-store/tree/main/installers/gcs).
2. Download and unzip [gcp_cloud_function.zip](https://github.com/forcedotcom/file-notifier-for-blob-store/blob/main/cloud_function_zips/gcp_cloud_function.zip).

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

### Run the Install Script

The install script is supported on macOS and Linux operating systems.

1. In the directory where you extracted the file notification installer script, go to the `installers/gcs` folder.
2. Open `input_parameters_gcs.conf` and replace the environment variable values with your values.
3. Run the installer script. This command makes the file notification script executable.
   ```bash
   chmod +x setup_gcs_file_notification.sh
   ./setup_gcs_file_notification.sh input_parameters_gcs.conf
   ```

- macOS users: When you run the installer script, you are transferred to the UI to authenticate. After authentication, return to the terminal. The script continues to run in the terminal.
- Linux users: When you run the installer script, an authentication link and code is displayed in the terminal. Copy the link and code to authenticate from your browser.

### Google Cloud Storage Variable Reference

Refer to these variables when creating a file notification pipeline from a GCS blob store to Data 360.

| Variable                  | Definition                                                                                                                         |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `PROJECT_ID`              | Your GCS project ID                                                                                                                |
| `GCS_REGION`              | Contains the region of your GCS bucket. (If multi-region, select any region available in that location.)                           |
| `SF_USERNAME`             | Your Salesforce org username                                                                                                       |
| `SF_LOGIN_URL`            | Your Salesforce org login URL                                                                                                      |
| `LOCATION`                | Your GCS bucket region                                                                                                             |
| `SOURCE_CODE_BUCKET_NAME` | Contains the blob store bucket name where you will set up file notifications                                                       |
| `SOURCE_CODE_LOCAL_PATH`  | The local path for your function's source code                                                                                     |
| `TRIGGER_REGION`          | Your trigger region                                                                                                                |
| `CONSUMER_KEY_NAME`       | Contains the name of the secret you create in Secret Manager when you upload the Consumer Key created in your external client app. |
| `CONSUMER_KEY_VALUE`      | The Consumer Key created in your external client app                                                                               |
| `RSA_PRIVATE_KEY`         | Contains the name of the secret you create in Secret Manager when you upload the RSA private key (.pem file).                      |
| `PEM_FILE_PATH`           | Contains the complete path to the keypair.pem file on your local machine. For example: `/Users/Name/Documents/keypair.pem`         |
| `CALLBACK_URL`            | Contains the callback URL (endpoint) that Salesforce calls back to your application during OAuth                                   |

**note:** When an external client app certificate changes, you must perform these actions:

1. Store the updated RSA private key in a new `.pem` file. The name of this new file must differ from the name of the previous file.
2. Update the `RSA_PRIVATE_KEY` value with the new file name.
3. Run the install script.

### Troubleshooting File Notifications

These common issues can occur when setting up an external client app or GCS file notification in Data 360. If you don’t see data connected in your org after loading unstructured data into GCS and creating a file notification pipeline, review these requirements.

**External Client App**

Confirm that you have:

- Used a valid consumer key and RSA private key. If you're using a consumer key from a previously configured external client app, check that the external client app and Salesforce org still exists.
- Set all three required scopes in the external client app, as documented.
- Authenticated your external client app. In the Quick Find, search for "External Client Apps OAuth Usage". You can see your external client app and a user count of 1.
- Uploaded a `.crt` file in the external client app, not a `.pem` or `.key` file.
- Used a `.pem` file when creating the RSA private key.
- Used a single set of keys (`.crt`, `.pem`, and `.key`) for both the cloud function and the external client app.
- Used the correct pattern for key names, as specified in the variable reference.
- Stored an updated RSA private key in a new `.pem` file with a new file name when the external client app certificate has changed.

**Unstructured Data Files and UDLO Creation**

Confirm that you have:

- Aligned the directory structure of the external blob store source directory and the UDLO directory. For example, if the external blob store parent directory is named `data`, and you configure the UDLO directory field as `files`, Data 360 looks for files at this path: `<Cloud Provider Bucket>/data/files`.
- Correctly set the file type extensions and have matched the case used in the file names for the unstructured data files when creating the UDLO.

**Installer Script and Cloud Function**

Confirm that you have:

- Properly set all input parameters.
- Provided a valid Salesforce Org login url and username.
- Uploaded the correct, latest cloud function zip for your notification pipeline. For example, don't use the GCS cloud function zip for an Azure notification pipeline.
- Set up access to the GCS project with secret manager credentials.

| Section             | Issue                                                                                            | Reason                                                                                                                                                 | Solution                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| External Client App | 400 error in cloud function logs                                                                 | The certificate (`.crt`) file used in the external client app is not associated with the RSA private key file (`.pem`) uploaded to the cloud provider. | Recreate the keys and replace the existing key (.pem) file uploaded to the cloud provider with the certificate file used in the external client app.                                   |
| External Client App | 403 error in cloud function logs                                                                 | The external client app Org URL is invalid or unreachable.                                                                                             | Verify that OAuth scopes are set properly and that the Org URL is reachable from a browser.                                                                                            |
| External Client App | 400 error in cloud function logs                                                                 | The external client app policy settings are incorrect.                                                                                                 | Edit the policies in the external client app: Set IP configuration to Relax IP restrictions and enable OAuth username and password.                                                    |
| Data explorer       | Files uploaded to the cloud bucket/container are not refreshed in UDLO/UDMO                      | Incorrect file types were uploaded, for example, a UDLO is set to accept PDF files but HTML files were uploaded.                                       | Upload the correct file types, or create new UDLOs for the file types and upload the files again.                                                                                      |
| GCS console         | Could not deserialize the data format                                                            | The consumer key and private keys were not added properly.                                                                                             | Rename `keypair.key` to `keypair.pem`, upload it as a secret for RSA PRIVATE KEY, and add the consumer key properly.                                                                   |
| GCS installer       | Trigger location us-east1 not matching location us-east1                                         | For a multi-region bucket, trigger-location was added as `us-east1`, or `GCS_REGION` was added as "us".                                                | Add the trigger location as "us" for a multi-region bucket, and add `GCS_REGION` as any valid location, such as `us-east1`. You can pass `--trigger-location=us` if the command fails. |
| GCS installer       | Deployed cloud function missing                                                                  | You reused a name from existing cloud function.                                                                                                        | Use unique cloud function names.                                                                                                                                                       |
| GCS installer       | Can't add or set IAM policy settings for `CONSUMER_KEY` and `RSA_PRIVATE_KEY`                    | The necessary secret manager permission is missing from your account for the respective GCP project.                                                   | Add the necessary secret manager permissions to your account for your GCP project.                                                                                                     |
| GCS installer       | Not able to generate JWT token in cloud function logs or cloud event not reaching beacon service | You provided an invalid username, an invalid Salesforce URL, or an invalid consumer key.                                                               | Verify that your username is valid, the Salesforce URL is accessible, and the consumer key in your secret matches the one in your external client app.                                 |
| GCS installer       | Not able to generate CDP access token                                                            | The name or pattern of the secret keys does not match `CONSUMER_KEY_<YOUR_OWN_SUFFIX>` and `RSA_PRIVATE_KEY_<YOUR_OWN_SUFFIX>`.                        | Verify that your secret keys use this pattern: `CONSUMER_KEY_<YOUR_OWN_SUFFIX>` and `RSA_PRIVATE_KEY_<YOUR_OWN_SUFFIX>`.                                                               |

## See Also

- [_Salesforce Help_: OAuth 2.0 Authorization Errors](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flow_errors.htm&type=5)
- [_Salesforce Help_: Unstructured Data Workflow](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_workflow.htm&type=5)
- [_Salesforce Help_: Use Data 360 Search for AI, Automation, and Analytics](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_ground_ai.htm&type=5)
- [_Salesforce Help_: Create a Vector Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5)
- [_Salesforce Help_: Create a Hybrid Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&type=5)
- [_Salesforce Help_: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?id=data.c360_a_rag_overview.htm&type=5)
- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
- [Google Cloud Storage Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-connector-limitations.md)
