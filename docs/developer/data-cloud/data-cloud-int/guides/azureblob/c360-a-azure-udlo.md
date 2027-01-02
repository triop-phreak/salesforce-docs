---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2540b630b9d8c77adc4afc0512475649448ebcfda21529b6d95777e5cf0f1ec
title: Create an Unstructured Data Connection from Azure Storage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azureblob/c360-a-azure-udlo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azure-udlo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c38c795e8e4e5d8e3e3531a6c92468608c02db25705ac798b0cf8868a69e390
products:
  - Data 360
---
# Create an Unstructured Data Connection from Azure Storage

Connect unstructured data from Azure Storage for use in your Agentforce, RAG, automation, and analytics workflows. First create an unstructured data lake object (UDLO) in Data 360 to reference the unstructured data. Then create a file notification pipeline to keep your UDLO up to date.

See the [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5) for a list of supported file formats for unstructured data.

**important:** To ensure your unstructured data is properly connected to Data 360, first perform the steps to connect unstructured data from your external blob store, then set up file notifications, and finally put data in your external blob store.

## Create a UDLO for Unstructured Data from Azure Storage

Create a UDLO in Data 360 to reference unstructured data from Azure Storage.

| User Permissions Needed                                   |                      |
| --------------------------------------------------------- | -------------------- |
| To connect unstructured data from an external blob store: | Data Cloud Architect |

**note:** Assign the Data Cloud Architect permission set to the user creating the UDLO. Don't also assign Data Cloud User to the same user. Assigning both removes Data Cloud from the App Launcher, which prevents you from opening the Data Cloud app to complete and verify these steps.

Before you begin:

Make sure you've set up a connection to Azure Storage.

1. From App Launcher, select Data Cloud.
2. Click **Data Lake Objects** and then click **New**.
3. From the New Data Lake Object menu, select From External Files, and click **Next**.
4. Choose the Azure Storage connector, and click **Next**.
5. From the Select Connection dropdown list, select a connection. Data Cloud auto-populates the source based on the connection that you select.
6. In the Directory field, point to a specific folder or an entire directory in your blob store. All folders and subfolders in a directory are included. Optionally, use wildcard characters to specify a file name pattern for multiple files.
   - A directory value is required in two places: the connection's Container Path and this UDLO Directory field. Neither can be saved empty. Data Cloud resolves the lookup path by concatenating the two: `<Container Path>/<Directory>`. Split your blob prefix across the two fields so that the concatenation reconstructs the real path exactly once, and don't repeat the same folder in both. For example, for blobs at `inbound/eml/`, set Container Path to `inbound/` and Directory to `eml/` so the resolved path is `inbound/eml/`, not `inbound/inbound/`. Open the connection and check its Container Path before you set this field.
   - Wildcard file name patterns are case-sensitive. `*.eml` and `*.EML` are different patterns. Use the casing your files actually use.
7. To add more directories, click **More Files**. You can include up to 5 directories.
8. Click **Next**.
9. Add an Object Name and an Object API Name for the UDLO. See [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&type=5).
   - Data Cloud appends `__dll` to the API name of the underlying Data Lake Object. For example, an Object API Name of `Email_Archive_264_UDLO` is queryable as `Email_Archive_264_UDLO__dll`. Account for this suffix in any downstream queries, tooling, or code references.
10. From the Data Space dropdown list, select a data space in which to create the new UDMO or a data space from which to select an existing UDMO.
11. Map the UDLO to a UDMO.
    - To create a new UDMO, click **New**.
    - To use an existing UDMO, click **Existing**, and select a UDMO from the list.
12. Optionally, leave the checkbox selected to create a search index configuration for the UDMO using system defaults that automatically selects text fields and a chunking strategy for each field.
    You can deselect the checkbox and create a search index configuration later if you choose not to do so now.
13. Click **Next**, or if you created a search index configuration, review the details, and save your work.
14. After establishing the connection from your external blob store, set up a file notification pipeline to notify Data Cloud whenever files are added, updated, or deleted from your external blob store.

## Send File Notifications from Azure Storage to Data 360

Create a file notification pipeline for Azure Storage to notify a Salesforce external client app whenever unstructured data files are added, updated, or deleted from a bucket.

Required User Permissions

| User Permissions Needed                                                                                                                                                                   |                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| [Azure storage account](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-create?tabs=azure-portal) and container                                                    | Contributor role set at the resource group level |
| [Azure Key Vault Crypto Officer, Key Vault Secrets Officer, and Key Vault Data Access Administrator](https://learn.microsoft.com/en-us/azure/key-vault/general/rbac-guide?tabs=azure-cli) | Set at the Resource Group level                  |
| [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)                                                                                                                | -                                                |
| [Azure Functions Core Tools](https://learn.microsoft.com/en-us/azure/azure-functions/)                                                                                                    | -                                                |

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

### Download the Azure Storage File Notification Installer Script and Function

1. Download the [Azure Storage file notification installer script](https://github.com/forcedotcom/file-notifier-for-blob-store/tree/main/installers/azure).
2. Download and unzip [azure_function.zip](https://github.com/forcedotcom/file-notifier-for-blob-store/blob/main/cloud_function_zips/azure_function_app.zip).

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

**note:** Depending on your downstream Data 360 usage (for example, querying or profiling ingested data), you may also need the `cdp_query_api` and `cdp_profile_api` scopes on the external client app.

### Run the Install Script

Separate installer scripts are provided for macOS/Linux and for Windows.

#### macOS and Linux

1. In the directory where you extracted the file notification installer script, go to the `installers/azure` folder.
2. Open `input_parameters_azure.conf` and replace the environment variable values with your values.
3. Run the installer script. This command makes the file notification script executable.
   ```bash
   chmod +x setup_azure_file_notification.sh
    ./setup_azure_file_notification.sh input_parameters_azure.conf
   ```

- macOS users: When you run the installer script, you are transferred to the UI to authenticate. After authentication, return to the terminal. The script continues to run in the terminal.
- Linux users: When you run the installer script, an authentication link and code is displayed in the terminal. Copy the link and code to authenticate from your browser.

#### Windows

The Windows installer uses a PowerShell script and a `.txt` configuration file instead of the `.sh` script and `.conf` file used on macOS and Linux.

1. In the directory where you extracted the file notification installer script, go to the `windows_installers/azure` folder.
2. Open `input_parameters_azure_windows.txt` and replace the environment variable values with your values. This file uses the same variables as `input_parameters_azure.conf`; see the Azure Storage Variable Reference.
3. In Windows PowerShell, run the installer script, passing the configuration file with the `-ConfigFile` parameter.
   ```
   .\setup_azure_file_notification_windows.ps1 -ConfigFile input_parameters_azure_windows.txt
   ```

- When you run the installer script, a browser window opens and redirects you to the Azure portal to authenticate. Log in and close the window. The script continues to run in PowerShell to completion.

### Azure Storage Variable Reference

Refer to these variables when creating a file notification pipeline from an Azure blob store to Data 360.

| Variable                 | Definition                                                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `RESOURCE_GROUP`         | Contains the name of your Azure resource group                                                                                                                                       |
| `LOCATION`               | Your Azure location                                                                                                                                                                  |
| `CONTAINER_NAME`         | The name of the container with your unstructured data files. Container name must start and end with a letter or number, and can only contain lowercase letters, numbers, and hyphens |
| `STORAGE_ACCOUNT`        | Contains the ID of your Azure storage account                                                                                                                                        |
| `SF_USERNAME`            | Your Salesforce org username                                                                                                                                                         |
| `SF_LOGIN_URL`           | Your Salesforce org login URL                                                                                                                                                        |
| `SOURCE_CODE_LOCAL_PATH` | The local path for your function's source code                                                                                                                                       |
| `APP_NAME`               | The name of the function app                                                                                                                                                         |
| `TOPIC_NAME`             | The name of the system topic used to publish events                                                                                                                                  |
| `SUBSCRIPTION_NAME`      | The name of the topic subscriber that listens to the system topic                                                                                                                    |
| `KEY_VAULT_NAME`         | Contains the name of your Azure Key Vault instance                                                                                                                                   |
| `CALLBACK_URL`           | Contains the callback URL (endpoint) that Salesforce calls back to your application during OAuth                                                                                     |
| `PEM_FILE_PATH`          | Contains the complete path to the keypair.pem file on your local machine. For example: `/Users/Name/Documents/keypair.pem`                                                           |
| `CONSUMER_KEY_VALUE`     | The Consumer Key created in your external client app                                                                                                                                 |

### Troubleshooting File Notifications

These common issues can occur when setting up an external client app or Azure Storage file notification in Data 360. If you don’t see data connected in your org after loading unstructured data into Azure and creating a file notification pipeline, review these requirements.

**External Client App**

Ensure that you have:

- Used a valid consumer key and RSA private key. If you're using a consumer key from a previously configured external client app, check that the external client app and Salesforce org still exists.
- Set all three required scopes in the external client app, as documented.
- Ensured that **Issue JSON Web Token (JWT)-based access tokens for named users** is unchecked. When this option is checked, the pipeline receives a JWT-format access token that Data Cloud's token-exchange endpoint rejects.
- Authenticated your external client app. In the Quick Find, search for "External Client Apps OAuth Usage". You should see your external client app and a user count of 1.
- Uploaded a `.crt` file in the external client app, not a `.pem` or `.key` file.
- Used a `.pem` file when creating the RSA private key.
- Used a single set of keys (`.crt`, `.pem`, and `.key`) for both the cloud function and the external client app.
- Used the correct pattern for key names, as specified in the variable reference.

**Unstructured Data Files and UDLO Creation**

Ensure that you have:

- Aligned the directory structure of the external blob store source directory and the UDLO directory. Data 360 looks for files at `<Container Path>/<UDLO Directory>`. For example, if the connection's Container Path is `data/` and you configure the UDLO Directory field as `files`, Data 360 looks for files at `<Cloud Provider Bucket>/data/files`. Don't repeat the same folder in both fields, as that produces a doubled path that matches no files.
- Correctly set the file type extensions and have matched the case used in the file names for the unstructured data files when creating the UDLO.

**Installer Script and Cloud Function**

Ensure that you have:

- Properly set all input parameters.
- Provided a valid Salesforce Org login url and username.
- Uploaded the correct, latest cloud function zip for your notification pipeline. For example, don't use the GCS cloud function zip for an Azure notification pipeline.
- Set up access to the Azure portal from your Salesforce account.

**Additional Troubleshooting**

| Section             | Issue                                                                                  | Reason                                                                                                                                                 | Solution                                                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| External Client App | 400 error in cloud function logs                                                       | The certificate (`.crt`) file used in the external client app is not associated with the RSA private key file (`.pem`) uploaded to the cloud provider. | Recreate the keys and replace the existing key (`.pem`) file uploaded to the cloud provider with the certificate file used in the external client app. |
| External Client App | 403 error in cloud function logs                                                       | The external client app Org URL does not properly execute or is not available.                                                                         | Ensure OAuth scopes are set properly and that the Org URL is reachable from a browser.                                                                 |
| External Client App | 400 error in cloud function logs                                                       | The external client app policy settings are incorrect.                                                                                                 | Edit the policies in the external client app: Set IP configuration to Relax IP restrictions and enable OAuth username and password.                    |
| Data explorer       | Files uploaded to the cloud bucket/container are not refreshed in UDLO/UDMO            | Incorrect file types were uploaded, for example, a UDLO is set to accept PDF files but HTML files were uploaded.                                       | Upload the correct file types, or create new UDLOs for the file types and upload the files again.                                                      |
| Azure Installer     | Storage Account can't be upper case and should be between 3 to 24 characters in length | Storage Account uses uppercase characters or the character count is 2 or above 24.                                                                     | Ensure the Storage Account uses lowercase characters and a character count between 3 and 24.                                                           |
| Azure Installer     | Not able to generate CDP access token                                                  | The name or pattern of the secret keys does not match `CONSUMER_KEY_<YOUR_OWN_SUFFIX>` and `RSA_PRIVATE_KEY_<YOUR_OWN_SUFFIX>`.                        | Ensure your secret keys use this pattern: `CONSUMER_KEY_<YOUR_OWN_SUFFIX>` and `RSA_PRIVATE_KEY_<YOUR_OWN_SUFFIX>`.                                    |

## See Also

- [_Salesforce Help_: OAuth 2.0 Authorization Errors](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flow_errors.htm&type=5)
- [_Salesforce Help_: Unstructured Data Workflow](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_workflow.htm&type=5)
- [_Salesforce Help_: Use Data 360 Search for AI, Automation, and Analytics](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_ground_ai.htm&type=5)
- [_Salesforce Help_: Create a Vector Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5)
- [_Salesforce Help_: Create a Hybrid Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&type=5)
- [_Salesforce Help_: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?id=data.c360_a_rag_overview.htm&type=5)
- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
