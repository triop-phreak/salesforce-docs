---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f9e94496276c57d7bf1e3b229f38991c4dda07cfc303752b99d4a708fb37c19d
title: Restarting Mule Applications on Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/restart-applications.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/restart-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 32f241303fd6657bff4fbb23e8a266419919dc20a29e341d1f446bc40c41d0d0
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "3.0"
latest: true
---
---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Restarting Mule Applications on Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Anypoint Runtime Manager API to restart Mule applications. Restarting an application can help
resolve issues such as memory leaks, unresponsive services, or other runtime problems without
requiring a full redeployment.

Restarting an application offers several benefits:

- Resolve runtime issues without redeploying the application

- Restart applications faster than a full redeployment cycle

- Test configuration changes or clear transient issues

- All restart activities are tracked in the Access Management audit log for compliance and tracking
  purposes

> [!NOTE] The restart feature is available for Mule applications deployed to Runtime Fabric only.
> This feature is not available for CloudHub 2.0 applications.

## Before You Begin

Before restarting a Mule application, ensure that you have one of these permissions:

- **Restart Applications**

- **Manage Settings**

To grant the permissions to a user:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the navigation menu.

3.  In the Access Management navigation menu, click **Users**.

4.  Click the name of the user to assign permissions to.

5.  Click the **Permissions** tab and click **Add permissions**.

6.  Select **Restart Applications** or **Manage Settings** from the list of permissions and click
    **Next**.

    ![Restart Applications permission in Access Management](/mulesoft/current/en-us/runtime-fabric/latest/_images/rtf-restart-permission.png)

7.  Select the business groups to apply the permissions to.

8.  Select the environments to apply the permission to.

9.  Click **Next**.

10. Review the permissions and the business groups and environments they apply to, and then click
    **Add Permissions**.

The user now has the permissions to restart applications in the business groups and environments you
specified.

> [!IMPORTANT] All application restart activities are tracked in the Access Management audit log.
> You can view the audit log by navigating to **Access Management** > **Audit Log** in Anypoint
> Platform.

## Restart an Application Using the Runtime Manager API

Restart a Mule application programmatically using the Runtime Manager API.

### API Endpoint Specification

```yaml
/organizations/{organizationId}/environments/{environmentId}/actions/restart:
  post:
    tags:
      - Action
    description: Trigger restarting mule application action
    parameters:
      - name: organizationId
        in: path
        required: true
        schema:
          type: string
      - name: environmentId
        in: path
        required: true
        schema:
          type: string
    requestBody:
      content:
        application/json:
          schema:
            $ref: "#/components/schemas/ActionExecutionRequest"
      required: true
    responses:
      "400":
        description: Bad Request
      "202":
        description: OK
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/AmcActionResponse"
      "403":
        description: Forbidden
      "404":
        description: Not Found
```

Path parameters:

- `organizationId` (required, string): Your organization ID

- `environmentId` (required, string): The environment ID where the application is deployed

Request body:

```json
{
  "type": "RESTART_APPLICATION",
  "options": {
    "applicationName": "your-application-name",
    "deploymentId": "your-deployment-id"
  },
  "selector": {}
}
```

Request body schema:

The request body must conform to the `ActionExecutionRequest` schema:

- `type` (required, string): Must be set to `RESTART_APPLICATION`

- `options` (required, object):

  - `applicationName` (required, string): The name of the application to restart

  - `deploymentId` (required, string): The deployment ID of the application

- `selector` (required, object): An empty object

Responses:

- `202 Accepted`: The restart request was successfully accepted. Returns an `AmcActionResponse`
  object.

- `400 Bad Request`: The request was malformed or missing required parameters

- `403 Forbidden`: You don’t have permission to restart the application

- `404 Not Found`: The application or deployment was not found

### Example cURL Command

```bash
curl --location 'https://anypoint.mulesoft.com/amc/application-manager/api/v2/organizations/{organizationId}/environments/{environmentId}/actions/restart' \
--header 'Authorization: Bearer {access-token}' \
--header 'Content-Type: application/json' \
--data '{
  "type": "RESTART_APPLICATION",
  "options": {
    "applicationName": "my-application",
    "deploymentId": "f295d257-6bb2-4b32-b47c-a4fcdbc2f196"
  },
  "selector": {}
}'
```

Replace `{organizationId}`, `{environmentId}`, `{access-token}`, and the values in the request body
with your actual values.

After a successful API call (202 accepted response), you can monitor the application status in
Runtime Manager to confirm that the restart completed successfully.

## See Also

- [Managing Mule Apps Deployed to Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/managing-apps-deployed-runtime-fabric)

- [Deploying Mule Apps to Runtime Fabric Using Runtime Manager](https://docs.mulesoft.com/runtime-fabric/latest/deploy-to-runtime-fabric)

- [Reviewing Mule App Versioning on Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/app-versioning)

- [Managing Mule App Schedules](https://docs.mulesoft.com/runtime-fabric/latest/manage-schedules)

- [Audit Logging](https://docs.mulesoft.com/access-management/audit-logging)
