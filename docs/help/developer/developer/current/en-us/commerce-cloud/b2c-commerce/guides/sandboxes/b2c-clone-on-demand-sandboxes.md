---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf30802af37f72330f1ffdd8ce0417eb79a02ed077f786939ef3a885e3932a7d
title: Clone On-Demand Sandboxes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/sandboxes/b2c-clone-on-demand-sandboxes.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-clone-on-demand-sandboxes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bfcba3fe0b4c278fa6c0be5620ed10f4338bd80457c4fa83307d08e867c95e4
products:
  - B2C Commerce
---
# Clone On-Demand Sandboxes

Use on-demand sandbox cloning to create exact replicas of existing sandboxes in minutes, not hours. It helps teams move faster while reducing risk by providing fully isolated environments for development, testing, and operational workflows.

With a single API call, provision a fully isolated replica of your sandbox that includes your database, application code, platform configurations, and all configured feature toggles.

To maintain a consistent and reliable clone, the source sandbox is automatically placed in a protected Stopped state during the initial backup phase of the cloning process. This safeguard guarantees data integrity and configuration consistency. After the backup completes, the source sandbox becomes available again, while the remaining clone phases continue in the background.

Each cloned sandbox is fully isolated, with dedicated compute, storage, and database resources.

Typical use cases include:

- Reproducing production bugs safely without impacting live systems
- Validating disaster recovery plans in isolated replicas
- Spinning up development or test environments for teams quickly
- Validating upgrades and configuration changes before deployment
- Testing feature or performance changes before deployment
- Supporting CI/CD pipelines with on-demand test environments
- Providing realistic training or experimentation environments
- Optimizing costs by cloning sandboxes only when needed

## What Is Included in a Clone

A sandbox clone includes:

- Database schema and data
- Custom code and cartridges
- Storefront, site data, and configurations
- Catalogs and pricebooks
- Orders and content data
- Feature toggles
- Maintenance pages
- Standard platform configuration files

## What Is Not Included

The following data is excluded to protect security, privacy, and tenant integrity:

- Logs and jobs history
- Customer PII and GDPR-related data
- Analytics data
- Geolocation data
- Order activity
- Exchange rate data
- Change logs
- Tenant-specific configurations

Sensitive data is either omitted or transformed to ensure compliance with platform security and privacy requirements.

## How Sandbox Cloning Works

The cloning process includes six detailed steps grouped into four main progress stages:

1. **Prep Instance**
   - Validation: Checks the source sandbox status, permissions, and resource availability.
2. **Data Backup**
   - Backup Creation: Creates a consistent snapshot of the source database, sharedata and configurations.
3. **Data Restore**
   - Target Provisioning: Allocates compute, storage, and network resources for the new sandbox.
   - Data Restoration: Copies database tables, indexes, and files to the cloned environment.
   - Configuration Transformation: Updates system files and credentials to ensure independence.
4. **Post Validation**
   - Activation: Validates sandbox health, tests connectivity, and makes the clone available.

Total duration is typically 10–30 minutes, depending on sandbox size and data volume.

The source sandbox is unavailable only during the initial backup phase of the clone operation. Once the backup is complete, the source sandbox becomes available again. If the source sandbox was running when the clone operation was initiated, it's automatically restarted after the backup completes. If it was already stopped, it remains in the stopped state.

The remaining phases of the clone operation continue in the background and don't require the source sandbox to be stopped.

Although the source sandbox becomes available before the clone operation finishes, you can't start another clone from the same source until the current clone completes. See the [Sandbox Cloning FAQ](#sandbox-cloning-faq) for more details.

A clone request can target either a single sandbox (one-to-one cloning) or multiple sandboxes (one-to-many cloning), with up to five target sandboxes per request. With one-to-many cloning, the source sandbox is backed up once, and that backup is used to restore all target sandboxes in parallel. The source availability behavior remains the same regardless of the number of targets.

Each target sandbox progresses through cloning independently. If one target encounters an error, the remaining targets continue processing and can complete successfully.

## Prerequisites

To clone sandboxes, you need:

**Account Requirements**

- Sandbox API User role assigned in B2C Commerce Account Manager with realm/tenant-level access.

**Source Sandbox Requirements**

- Source sandbox must be in Running or Stopped state
- Source sandbox should be in Enabled state
- Source sandbox must not have pending operations
- Permissions to access source sandbox data

**note:** Sandbox cloning is also available through Control Center. For more information, see [Clone On-Demand Sandboxes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_cc_clone_ods_instance.htm&type=5).

## Clone a Sandbox Using the API

Sandbox cloning is available through the B2C Commerce On-Demand Sandbox REST API. Use the clone API to programmatically create and manage sandbox clones, giving developers and admins full control over provisioning and monitoring of the clones.

Access documentation for the Clone APIs and issue API calls from the Sandbox API user interface at [https://admin.dx.commercecloud.salesforce.com/](https://admin.dx.commercecloud.salesforce.com/). Click **Authorize** to log in with the API Client ID you configured using Account Manager.

### Create a Clone

Initiate a clone operation using the POST endpoint.

**Request**

```http
POST /sandboxes/{sandboxId}/clones HTTP/1.1
Host: admin.dx.commercecloud.salesforce.com
Authorization: Bearer {access_token}
Content-Type: application/json
{
  "targetProfile": "xlarge",
  "emails": ["email1@example.com"],
  "ttl": 24
}
```

**cURL**

```
curl -X 'POST' \
  'https://<host>/api/v1/sandboxes/{sandboxId}/clones' \
  -H 'accept: application/json' \
  -H 'authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{
  "targetProfile": "medium",
  "emails": [
    "email1@example.com"
  ],
  "ttl": 24
}'
```

**Parameters**

| Parameter     | Type          | Required | Description                                                                                                                                                                                   |
| ------------- | ------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| sandboxId     | string (UUID) | Yes      | Unique identifier of the source sandbox to clone                                                                                                                                              |
| targetProfile | string        | Yes      | Resource profile for the cloned sandbox: medium, large, xlarge, or xxlarge. Note: Target Profile can't be lower than the source sandbox.                                                      |
| targetCount   | int           | No       | Number of sandbox clones to create from this source. Valid values: 1–5. Default: 1 (a single one-to-one clone). When greater than 1, the clones are created as a batch that shares a batchId. |
| emails        | List          | No       | Email addresses for notifications                                                                                                                                                             |
| ttl           | int           | No       | Number of hours for the sandbox clone lifetime. Default: 24 hours                                                                                                                             |

**Success Response (201 Created)**

```
{
  "cloneId": "abcd-001-180620251331"
}
```

The cloneId can be used to track the clone operation status.

**Error Responses**

**400 Bad Request** - Illegal Argument

```
{
  "kind": "Status",
  "code": 400,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "Profile downgrade not allowed. Current profile: large, Requested profile: medium. Only same profile or upgrades are permitted.",
    "reason": "IllegalArgument"
  }
}
```

**403 Forbidden** - AccessDenied

```
{
  "kind": "Status",
  "code": 403,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "User doesn't have access to this realm",
    "reason": "AccessDenied"
  }
}
```

**404 Not Found** - Sandbox not found

```
{
  "kind": "Status",
  "code": 404,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "Sandbox '34801747-1011-43d0-a3b5-5d46f1b49dfb' doesn't exist.",
    "reason": "SandboxNotFound"
  }
}
```

### Create Multiple Clones (One-to-Many)

Set `targetCount` to a value from 2–5 to create multiple sandbox clones from the same source in a single request. The source sandbox is backed up once, and the backup is used to create each target sandbox in parallel. This approach reduces source downtime compared to submitting separate one-to-one clone requests.

To create multiple clones, add `targetCount` to the request body.

**Request**

```http
POST /sandboxes/{sandboxId}/clones HTTP/1.1
Host: admin.dx.commercecloud.salesforce.com
Authorization: Bearer {access_token}
Content-Type: application/json
{
  "targetProfile": "xlarge",
  "targetCount": 3,
  "emails": ["email1@example.com"],
  "ttl": 24
}
```

**cURL**

```
curl -X 'POST' \
  'https://<host>/api/v1/sandboxes/{sandboxId}/clones' \
  -H 'accept: application/json' \
  -H 'authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{
  "targetProfile": "medium",
  "targetCount": 3,
  "emails": [
    "email1@example.com"
  ],
  "ttl": 24
}'
```

**Success Response (201 Created)**

```
{
  "cloneId": "abcd-001-1784379488544",
  "batchId": "batch-abcd-001-1784379488543-dfa36a1d",
  "siblingCloneIds": [
    "abcd-001-1784379488544",
    "abcd-001-1784379488545",
    "abcd-001-1784379488546"
  ]
}
```

Use the individual clone IDs in `siblingCloneIds` to monitor each target clone. See [Monitor Sandbox Clone Operations](#monitor-sandbox-clone-operations).

**Error Responses**

**400 Bad Request** - Illegal Argument

```
{
  "kind": "Status",
  "code": 400,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "targetCount must be between 1 and 5. Requested: {n}",
    "reason": "IllegalArgument"
  }
}
```

### Monitor Sandbox Clone Operations

Monitor the progress of a clone operation using the clone ID and source sandbox ID. This can also be used to retrieve details for a specific cloned sandbox.

**Request**

```
GET /sandboxes/{sandboxId}/clones/{cloneId}
Host: admin.dx.commercecloud.salesforce.com
Authorization: Bearer {access_token}
Content-Type: application/json
```

**cURL**

```
curl -X 'GET' \
  'https://<host>/api/v1/sandboxes/<sandboxId>/clones/<cloneId>' \
  -H 'accept: application/json' \
  -H 'authorization: Bearer <token>' \
  -H 'Content-Type: application/json'
```

**Parameters**

| Parameter | Type          | Required | Description                              |
| --------- | ------------- | -------- | ---------------------------------------- |
| sandboxId | string (UUID) | Yes      | Unique identifier of the source sandbox  |
| cloneId   | string        | Yes      | Unique identifier of the clone operation |

**Success Response (200 OK)**

For a single (one-to-one) clone:

```
{
  "cloneId": "abcd-001-1771055271197",
  "realm": "abcd",
  "sourceInstance": "001",
  "targetInstance": "002",
  "sourceInstanceId": "0c7bd46d-3300-4880-984f-cf8df01685e6",
  "targetInstanceId": "2b2d1805-a66f-4b07-943f-9ef6808f5efa",
  "targetProfile": "medium",
  "createdAt": "2026-02-14T07:45:07.742Z",
  "createdBy": "test@example.com",
  "lastUpdated": "2026-02-14T07:45:07.742Z",
  "status": "IN_PROGRESS",
  "elapsedTimeInSec": 240,
  "progressPercentage": 23,
  "lastKnownState": "Data Backup In Progress",
  "customCodeVersion": "SFRA_01_01_2026",
  "storefrontCount": 1,
  "filesystemUsageSize": 1024,
  "databaseTransferSize": 2048
}
```

For a target that's part of a one-to-many batch, the response also includes `batchId` and `siblingCloneIds`:

```
{
  "cloneId": "abcd-001-1784379488544",
  "realm": "abcd",
  "sourceInstance": "001",
  "targetInstance": "002",
  "sourceInstanceId": "0c7bd46d-3300-4880-984f-cf8df01685e6",
  "targetInstanceId": "2b2d1805-a66f-4b07-943f-9ef6808f5efa",
  "targetProfile": "medium",
  "createdAt": "2026-02-14T07:45:07.742Z",
  "createdBy": "test@example.com",
  "lastUpdated": "2026-02-14T07:45:07.742Z",
  "status": "IN_PROGRESS",
  "elapsedTimeInSec": 240,
  "progressPercentage": 23,
  "lastKnownState": "Data Backup In Progress",
  "customCodeVersion": "SFRA_01_01_2026",
  "storefrontCount": 1,
  "filesystemUsageSize": 1024,
  "databaseTransferSize": 2048,
  "batchId": "batch-abcd-001-1784379488543-dfa36a1d",
  "siblingCloneIds": ["abcd-001-1784379488544", "abcd-001-1784379488545", "abcd-001-1784379488546"]
}
```

Each target has its own cloneId and its own independent status, so poll each cloneId from `siblingCloneIds` separately. One target completing, failing, or still running has no effect on the reported status of the others. Each response represents a single target in the batch, not the entire batch. All targets in the batch share the same `batchId`, and `siblingCloneIds` is identical in every target's response, listing all clones in the batch.

**Response Fields**

| Field                | Type              | Description                                                                                                              |
| -------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------ |
| cloneId              | string            | Unique identifier for the clone operation                                                                                |
| realm                | string            | Four-letter realm identifier                                                                                             |
| sourceInstance       | string            | Source instance number                                                                                                   |
| targetInstance       | string            | Target instance number                                                                                                   |
| sourceInstanceId     | string (UUID)     | UUID of the source sandbox                                                                                               |
| targetInstanceId     | string (UUID)     | UUID of the cloned sandbox                                                                                               |
| targetProfile        | string            | Resource profile: medium, large, xlarge, or xxlarge                                                                      |
| createdAt            | string (ISO 8601) | Timestamp when clone was initiated                                                                                       |
| createdBy            | string (email)    | Email of user who initiated the clone                                                                                    |
| lastUpdated          | string (ISO 8601) | Timestamp of most recent status update                                                                                   |
| status               | string            | Current status: IN_PROGRESS, COMPLETED, or FAILED                                                                        |
| elapsedTimeInSec     | integer           | Elapsed time since clone started (seconds)                                                                               |
| progressPercentage   | integer           | Completion progress (0-100)                                                                                              |
| lastKnownState       | string            | Current state of the clone progress                                                                                      |
| storefrontCount      | integer           | Count of storefronts                                                                                                     |
| filesystemUsageSize  | integer           | Share data transfer size in megabytes                                                                                    |
| databaseTransferSize | integer           | Database transfer size in megabytes                                                                                      |
| customCodeVersion    | string            | Code version                                                                                                             |
| batchId              | string            | Shared batch identifier for clones created together via one-to-many cloning. Absent for a single (one-to-one) clone.     |
| siblingCloneIds      | array of string   | cloneIds of all clones in the same batch, in target order (includes this clone). Absent for a single (one-to-one) clone. |

**Clone Status Values**

| Status      | Description                                                               |
| ----------- | ------------------------------------------------------------------------- |
| IN_PROGRESS | Clone operation is currently running. Continue polling for updates.       |
| COMPLETED   | The clone operation finished successfully. Target sandbox is operational. |
| FAILED      | Clone operation encountered an error. Review error details.               |

**Error Responses**

**403 Forbidden** - AccessDenied

```
{
  "kind": "Status",
  "code": 403,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "User doesn't have access to this realm",
    "reason": "AccessDenied"
  }
}
```

**404 Not Found** - Invalid Sandbox Id

```
{
  "kind": "Status",
  "code": 404,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "DB entry for id '0c7bd46d-3300-4880-984f-cf8df01685e6' doesn't exist",
    "reason": "NotFound"
  }
}
```

**404 Not Found** - No Clone Found

```
{
  "kind": "Status",
  "code": 404,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "No clone found with id 'zyom-002-017-180620251331'",
    "reason": "NotFound"
  }
}
```

### List All Clones

Fetch details of all clone operations associated with a specific sandbox.

**Request**

```
GET /sandboxes/{sandboxId}/clones
Host: admin.dx.commercecloud.salesforce.com
Authorization: Bearer {access_token}
Content-Type: application/json
```

**cURL**

```
curl -X 'GET' \
  'https://<host>/api/v1/sandboxes/<sandboxId>/clones' \
  -H 'accept: application/json' \
  -H 'authorization: Bearer <token>' \
  -H 'Content-Type: application/json'
```

**Parameters**

| Parameter | Type           | Required | Description                                                                                                                                      |
| --------- | -------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| sandboxId | string (UUID)  | Yes      | Unique identifier of the source sandbox to clone                                                                                                 |
| fromDate  | string (query) | No       | Filter clones created on or after this date (ISO 8601 date format). When provided without toDate, toDate defaults to the current timestamp.      |
| toDate    | string (query) | No       | Filter clones created on or before this date (ISO 8601 date format). If omitted when fromDate is provided, it defaults to the current timestamp. |
| status    | string (query) | No       | Filter clones by status. If not provided, returns all clones regardless of status. Available values: Pending, InProgress, Failed, Completed.     |
| batchId   | string (query) | No       | Filter clones by their one-to-many batch identifier. When provided, returns only the clones that belong to that batch.                           |

**Success Response (200 OK)**

For a single (one-to-one) clone:

```
{
  "clones": [
    {
      "cloneId": "abcd-001-1771055271197",
      "realm": "abcd",
      "sourceInstance": "001",
      "targetInstance": "002",
      "sourceInstanceId": "0c7bd46d-3300-4880-984f-cf8df01685e6",
      "targetInstanceId": "2b2d1805-a66f-4b07-943f-9ef6808f5efa",
      "targetProfile": "medium",
      "createdAt": "2026-02-14T07:45:07.742Z",
      "createdBy": "test@example.com",
      "lastUpdated": "2026-02-14T07:45:07.742Z",
      "status": "IN_PROGRESS",
      "elapsedTimeInSec": 240,
      "progressPercentage": 23,
      "lastKnownState": "Data Backup In Progress",
      "customCodeVersion": "SFRA_01_01_2026",
      "storefrontCount": 1,
      "filesystemUsageSize": 1024,
      "databaseTransferSize": 2048
    }
  ]
}
```

Filtered by `batchId`, showing every target in the batch as its own row:

```
{
  "clones": [
    {
      "cloneId": "abcd-001-1784379488544",
      "realm": "abcd",
      "sourceInstance": "001",
      "targetInstance": "002",
      "sourceInstanceId": "0c7bd46d-3300-4880-984f-cf8df01685e6",
      "targetInstanceId": "2b2d1805-a66f-4b07-943f-9ef6808f5efa",
      "targetProfile": "medium",
      "createdAt": "2026-02-14T07:45:07.742Z",
      "createdBy": "test@example.com",
      "lastUpdated": "2026-02-14T08:00:19.742Z",
      "status": "COMPLETED",
      "elapsedTimeInSec": 912,
      "progressPercentage": 100,
      "lastKnownState": "Completed",
      "customCodeVersion": "SFRA_01_01_2026",
      "storefrontCount": 1,
      "filesystemUsageSize": 1024,
      "databaseTransferSize": 2048,
      "batchId": "batch-abcd-001-1784379488543-dfa36a1d",
      "siblingCloneIds": ["abcd-001-1784379488544", "abcd-001-1784379488545", "abcd-001-1784379488546"]
    },
    {
      "cloneId": "abcd-001-1784379488545",
      "realm": "abcd",
      "sourceInstance": "001",
      "targetInstance": "003",
      "sourceInstanceId": "0c7bd46d-3300-4880-984f-cf8df01685e6",
      "targetInstanceId": "faa21fa1-38b2-4f84-b892-f9967522e89e",
      "targetProfile": "medium",
      "createdAt": "2026-02-14T07:45:07.742Z",
      "createdBy": "test@example.com",
      "lastUpdated": "2026-02-14T07:53:07.742Z",
      "status": "IN_PROGRESS",
      "elapsedTimeInSec": 480,
      "progressPercentage": 47,
      "lastKnownState": "Data Restore In Progress",
      "customCodeVersion": "SFRA_01_01_2026",
      "storefrontCount": 1,
      "filesystemUsageSize": 1024,
      "databaseTransferSize": 2048,
      "batchId": "batch-abcd-001-1784379488543-dfa36a1d",
      "siblingCloneIds": ["abcd-001-1784379488544", "abcd-001-1784379488545", "abcd-001-1784379488546"]
    },
    {
      "cloneId": "abcd-001-1784379488546",
      "realm": "abcd",
      "sourceInstance": "001",
      "targetInstance": "004",
      "sourceInstanceId": "0c7bd46d-3300-4880-984f-cf8df01685e6",
      "targetInstanceId": "9d4e7c02-1a5b-4f83-b6e2-7c3a8d1f6b40",
      "targetProfile": "medium",
      "createdAt": "2026-02-14T07:45:07.742Z",
      "createdBy": "test@example.com",
      "lastUpdated": "2026-02-14T07:50:12.742Z",
      "status": "FAILED",
      "elapsedTimeInSec": 305,
      "progressPercentage": 31,
      "lastKnownState": "Failed",
      "customCodeVersion": "SFRA_01_01_2026",
      "storefrontCount": 1,
      "filesystemUsageSize": 1024,
      "databaseTransferSize": 2048,
      "batchId": "batch-abcd-001-1784379488543-dfa36a1d",
      "siblingCloneIds": ["abcd-001-1784379488544", "abcd-001-1784379488545", "abcd-001-1784379488546"]
    }
  ]
}
```

**Response Fields**

| Field                | Type              | Description                                                                                                              |
| -------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------ |
| cloneId              | string            | Unique identifier for the clone operation                                                                                |
| realm                | string            | Four-letter realm identifier                                                                                             |
| sourceInstance       | string            | Source instance number                                                                                                   |
| targetInstance       | string            | Target instance number                                                                                                   |
| sourceInstanceId     | string (UUID)     | UUID of the source sandbox                                                                                               |
| targetInstanceId     | string (UUID)     | UUID of the cloned sandbox                                                                                               |
| targetProfile        | string            | Resource profile: medium, large, xlarge, or xxlarge                                                                      |
| createdAt            | string (ISO 8601) | Timestamp when clone was initiated                                                                                       |
| createdBy            | string (email)    | Email of user who initiated the clone                                                                                    |
| lastUpdated          | string (ISO 8601) | Timestamp of most recent status update                                                                                   |
| status               | string            | Current status: IN_PROGRESS, COMPLETED, or FAILED                                                                        |
| elapsedTimeInSec     | integer           | Elapsed time since clone started (seconds)                                                                               |
| progressPercentage   | integer           | Completion progress (0-100)                                                                                              |
| lastKnownState       | string            | Current state of the clone progress                                                                                      |
| storefrontCount      | integer           | Count of storefronts                                                                                                     |
| filesystemUsageSize  | integer           | Share data transfer size in megabytes                                                                                    |
| databaseTransferSize | integer           | Database transfer size in megabytes                                                                                      |
| customCodeVersion    | string            | Code version                                                                                                             |
| batchId              | string            | Shared batch identifier for clones created together via one-to-many cloning. Absent for a single (one-to-one) clone.     |
| siblingCloneIds      | array of string   | cloneIds of all clones in the same batch, in target order (includes this clone). Absent for a single (one-to-one) clone. |

**Clone Status Values**

| Status      | Description                                                               |
| ----------- | ------------------------------------------------------------------------- |
| IN_PROGRESS | Clone operation is currently running. Continue polling for updates.       |
| COMPLETED   | The clone operation finished successfully. Target sandbox is operational. |
| FAILED      | Clone operation encountered an error. Review error details.               |

**Error Responses**

**403 Forbidden** - AccessDenied

```
{
  "kind": "Status",
  "code": 403,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "User doesn't have access to this realm",
    "reason": "AccessDenied"
  }
}
```

**404 Not Found** - Invalid Sandbox Id

```
{
  "kind": "Status",
  "code": 404,
  "status": "Failure",
  "error": {
    "status": "Failure",
    "message": "DB entry for id '0c7bd46d-3300-4880-984f-cf8df01685e6' doesn't exist",
    "reason": "NotFound"
  }
}
```

## Additional Configuration Required

After cloning completes, you must manually update (if any):

- Custom tenant-specific configurations
- Hard-coded URLs in custom cartridges or scripts
- Third-party service URLs and API endpoints
- Keystore references and certificates tied to the source sandbox
- Custom jobs or schedules that reference the source instance

**note:** In a one-to-many clone, these steps apply per target. Repeat them for each resulting sandbox.

## Best Practices

**Choose Appropriate Resource Profiles**

Select the profile that meets your requirements. For cloning, the target profile should be the same size or larger than the source sandbox profile.

**Review Custom Configurations**

After cloning completes, test all integrations and custom configurations. Update third-party endpoints, keystores, and Business Manager customizations that reference the source sandbox.

**Manage Cloned Sandboxes**

Delete cloned sandboxes when no longer needed to reduce credit consumption.

**Plan Clone Operations**

Where feasible, execute large clone operations during times when sandbox usage is low.

**Save Your Work**

During the initial backup phase of the clone process, the source sandbox is stopped. Make sure to save any open work before triggering the clone operation.

**Monitor Clone Progress**

Monitor the progress of a clone using the Monitor Clone Progress API. Poll the API every 30–60 seconds to check status, but avoid excessive polling, which may trigger rate limits. For a one-to-many clone, poll each target's cloneId independently. Don't assume all targets finish at the same time or that one target's failure affects the others.

**Set Time-to-Live Values**

Configure the ttl parameter to automatically clean up temporary clones and avoid consuming unnecessary credits.

**Resume Work on the Source Early**

The source sandbox becomes available again shortly after the clone starts, once the backup stage completes. You don't need to wait for the full clone to finish before resuming work on the source. You still can't trigger a new clone on that same source until the current one completes, even though the source itself is available again.

**Plan Multi-Target Requests**

When cloning to multiple targets, the source is stopped once, for the duration of the single shared backup step, not once per target. The targetProfile, emails, and ttl values apply to the entire batch. If different targets need different settings, submit separate clone requests, or clone with shared settings and adjust individual targets afterward using the Sandbox Update API (PATCH /sandboxes/{sandboxId}).

## Sandbox Cloning FAQ

**Q.** What state must the source sandbox be in to perform a clone?\
**A.** The source sandbox must be in an Enabled state, either Running or Stopped, to be successfully cloned.

**Q.** What happens to the source sandbox during cloning?\
**A.** It's placed in a Stopped state during the initial backup phase to protect data integrity. After the backup completes, the source becomes available again, although you can't start another clone from it until the current clone finishes.

**Q.** Can multiple clone operations run from the same source sandbox at the same time?\
**A.** No. Only one clone can run per source sandbox at a time, however different source sandboxes can be cloned simultaneously.

**Q.** Where is the cloned sandbox created?\
**A.** It's created in the same realm as the source sandbox.

**Q.** Are platform configuration files updated automatically during cloning?\
**A.** Standard platform configurations are updated automatically. Custom configurations must be reviewed manually.

**Q.** Are tenant-specific configurations and customizations updated automatically?\
**A.** No. Tenant-specific configurations, custom keystores, certificates, and Business Manager customizations aren't updated automatically.

**Q.** Can a clone operation be paused or resumed?\
**A.** No. Once started, a clone operation can't be paused or resumed.

**Q.** How long does cloning usually take?\
**A.** It typically takes 10–30 minutes. In rare cases, it may take up to 60 minutes. If it exceeds 60 minutes, the process fails and the source sandbox is restored.

**Q.** Are there any credit requirements for cloning?\
**A.** Yes. A sufficient credit balance is required for both the clone operation and the target sandbox uptime.

**Q.** What happens to feature toggles during cloning?\
**A.** Any manually set or customized feature toggles are copied to the cloned sandbox.

**Q.** What is the default minimum TTL (Time To Live) for a cloned sandbox?\
**A.** The minimum TTL is 24 hours to avoid accidental deletion during setup.

**Q.** Can I clone a sandbox to a profile lower than the current profile of the source sandbox?\
**A.** No. The cloned sandbox can have a profile that is the same as or higher than the source sandbox's profile, but not lower.

**Q.** What happens if I accidentally delete the source sandbox after successfully creating the clone?\
**A.** Once the clone sandbox is successfully created, it operates as an independent sandbox. Deleting the source sandbox will have no impact on the cloned sandbox.

**Q.** What happens if I don't include the emails attribute when calling the Create Clone API?\
**A.** If you don't explicitly provide the emails attribute, the cloned sandbox won't inherit or copy the email settings from the source sandbox by default.

**Q.** Can I clone a sandbox to more than one target at once?\
**A.** Yes. Set targetCount to a value from 1–5 in your clone request. The source is backed up once and restored to all targets concurrently.

**Q.** Is there a limit on how many targets I can clone to at once?\
**A.** Yes. targetCount accepts values from 1–5.

**Q.** If one target fails in a one-to-many clone, do the others fail too?\
**A.** No. Each target is tracked and processed independently. A failure on one target has no effect on the others. Check each target's cloneId status individually.

**Q.** Can I set a different profile, TTL, or notification email list for each target in a one-to-many clone?\
**A.** No. targetProfile, ttl, and emails apply to the whole request, not per target. Submit separate clone requests if targets need different settings, or use the Sandbox Update API to adjust individual targets afterward.

**Q.** If my source sandbox becomes available again early, can I start another clone on it right away?\
**A.** No. Although the source sandbox becomes available shortly after the backup stage completes, you can't trigger a new clone on that same source until the current clone operation finishes (Completed or Failed). The early availability lets you resume other work on the source sooner. It doesn't open a new clone slot.
