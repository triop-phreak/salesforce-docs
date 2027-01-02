---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 315051097bd681cd421aa328345b25292a44ae39ac3bbbbdade2cad50ea4d26f
title: Set Up Named Credentials for External Callouts in Code Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/set-up-external-callouts.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-external-callouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30a7d9f49a23d93ff2239c2881b2a937ccbea14f40ae78f5174d7adbf9376616
products:
  - Data 360
---
# Set Up Named Credentials for External Callouts in Code Extension

Set up an external credential, named credential, and permission set so Salesforce can authenticate code extension callouts to an external HTTPS service. Code extension runs these callouts as the Platform Integration User.

| Edition Table |
| :---- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| User Permissions Needed | Permission |
| :---- | :---- |
| To create named credentials and external credentials | Manage Named Credentials or Customize Applications |
| To grant principal access in a permission set | Manage Profiles and Permission Sets |
| To assign the permission set to the Platform Integration User | Author Apex and Assign Permission Sets |

## Prerequisites

- Obtain the external service base URL, supported authentication protocol, credentials or a certificate, and any provider-specific configuration details.
- For OAuth 2.0 auth flow, create an external auth identity provider in Salesforce. See [Create or Edit an External Auth Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_auth_identity_provider.htm&release=264.0.0&type=5).

## Create an External Credential

The external credential defines the authentication protocol.

1. From Setup, in the Quick Find box, enter `Named Credentials`, and then select **Named Credentials**.

2. Click **External Credentials**.

3. To create an external credential, click **New**.

4. Complete these fields.

   - Label: A user-friendly name for the external credential that’s shown in the Salesforce user interface, such as in list views.
   - Name: A unique identifier that’s used to refer to this external credential from callout definitions and through the API. The name can contain only alphanumeric characters and underscores without spaces, must begin with a letter, and can't end with an underscore or contain consecutive underscores.

5. Select the authentication protocol that your external service requires, such as OAuth 2.0, AWS Signature Version 4, Basic, Custom, JWT, or No Authentication.

6. Complete the remaining fields for the selected protocol. The required fields vary by protocol. See [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5).

7. Save the external credential.

## Create a Named Principal

The named principal identifies the external service account that Salesforce uses for authentication.

1. From Setup, in the Quick Find box, enter `Named Credentials`, and then select **Named Credentials**.

2. Click **External Credentials** and select your external credential.

3. In the Principals section, click **New**.

4. Enter a descriptive parameter name for the external service account, such as `CodeExtensionGoogleAPIAccount`.

   Specify a name that clearly identifies the principal, and use it when granting principal access.

5. Set Sequence Number to `1`.

   Salesforce uses this value to determine the order in which principals are applied when more than one principal applies to a user. Lower numbers have higher priority.

6. Set Identity Type to **Named Principal**.

   Code extension runs in the system context and uses one authentication identity for the org. For the Custom and No Authentication protocols, Salesforce sets Identity Type to **Named Principal** automatically.

7. Complete any credential fields shown for the selected protocol. The required fields depend on the authentication protocol that you selected when you created the external credential. See [Understand the Authentication Status for External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_understand_configuration_status.htm&type=5).

8. Save your changes.

## Create a Named Credential

The named credential specifies the external service endpoint and links to the external credential.

1. From Setup, in the Quick Find box, enter `Named Credentials`, and then select **Named Credentials**.

2. To create a named credential, click **New**.

3. Complete these fields.

   - Label: A user-friendly name for the named credential that’s shown in the Salesforce user interface, such as in list views.
   - Name: A unique identifier that’s used to refer to this named credential from callout definitions and through the API. The name can contain only alphanumeric characters and underscores without spaces, must begin with a letter, and can't end with an underscore or contain consecutive underscores.

   Your code references this name as `callout:<NAME>`. For example, a named credential `googleapi` is referenced as `callout:googleapi`.

4. Set the URL to the HTTPS base endpoint of the external service.

5. Set External Credential to the external credential that you created.

6. Leave **Enabled for Callouts** and **Generate Authorization Header** selected unless the external service requires a custom authorization header or another protocol-specific configuration.

7. Save your changes.

## Grant Principal Access in a Custom Permission Set

In a permission set, grant access to the named principal you created and to the **User External Credentials** object.

1. From Setup, in the Quick Find box, enter `permission sets`, and then select **Permission Sets**.

2. To create a new permission set, click **New**.

3. Enter a label and API name for the permission set. Leave **Session Activation Required** cleared, and click **Save**.

4. In the permission set, open **External Credential Principal Access** in the Apps section, and then select **Edit**.

5. Under Available External Credential Principals, select the principal you created, and move it to Enabled External Credential Principals.

   The principal appears as `<ExternalCredentialName> - <ParameterName>`. For example, an external credential named `CodeExtensionCredential` with the parameter name `CodeExtensionGoogleAPIAccount` appears as `CodeExtensionCredential - CodeExtensionGoogleAPIAccount`.

6. Save your changes.

7. In the permission set, under Apps, click **Object Settings**, and then click **User External Credentials**.

8. Select the object permissions required for the authentication protocol you chose in **Create an External Credential**.

   The Platform Integration User needs these permissions to run the callout. See [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5) and [Permission Concepts for User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials_permissions.htm&type=5).

9. Save the object settings.

## Authenticate an OAuth 2.0 Principal

Complete this task only if the external credential uses the browser flow.

1. From Setup, in the Quick Find box, enter `Named Credentials`, and then select **Named Credentials**.

2. Click **External Credentials** and open your external credential.

3. In the Principals section, open your principal's **actions** menu and select **Authenticate**.

4. Complete the external service's sign-in flow. For a named principal, a Salesforce admin authenticates once on behalf of the org.

## Assign the Permission Set to the Platform Integration User

Code extension runs as the [Platform Integration User](https://help.salesforce.com/s/articleView?id=xcloud.security_platform_integration_user.htm&type=5) (PIU). The PIU is built into every Salesforce org. You can't create or manage it. Salesforce users don't have permission to view or edit the PIU user record, so you can't assign the permission set from the standard permission-set assignment UI.

1. Open the Developer Console.

2. From the Debug menu, select **Open Execute Anonymous Window**.

3. Run this Apex to assign the permission set to the Platform Integration User if it isn't already assigned. The Apex code assigns the permission set only if one Platform Integration User and one permission set with the specified API name are found.

   Replace `ByocProxyPermSet2` with the API name of the permission set that you created.

   ```apex
   String permSetName = 'ByocProxyPermSet2'; // Replace ByocProxyPermSet2 with the API name of the permission set that you created.
   List<User> users = [SELECT Id FROM User WHERE Name = 'Platform Integration User'];
   List<PermissionSet> permSets = [SELECT Id FROM PermissionSet WHERE Name = :permSetName];

   if (users.size() == 1 && permSets.size() == 1) {
       Id userId = users[0].Id;
       Id psId = permSets[0].Id;

       List<PermissionSetAssignment> existing = [
           SELECT Id
           FROM PermissionSetAssignment
           WHERE AssigneeId = :userId AND PermissionSetId = :psId
       ];

       if (existing.isEmpty()) {
           insert new PermissionSetAssignment(
               AssigneeId = userId,
               PermissionSetId = psId
           );
           System.debug('Assigned ' + permSetName + ' to Platform Integration User (' + userId + ').');
       } else {
           System.debug(permSetName + ' is already assigned to Platform Integration User.');
       }
   } else {
       System.debug('Guard failed: users=' + users.size() + ', permSets=' + permSets.size());
   }
   ```

## Reference the Named Credential in Your Code Extension

In your code extension, refer to the named credential by its symbolic callout URL: `callout:<NAME>[/<PATH>]`. Replace `<NAME>` with the named credential's name. If you include a path, Salesforce appends it to the base URL in the named credential. Salesforce uses the authentication configured in the linked external credential and principal. For example, `callout:googleapi` uses the base URL and authentication configured for `googleapi`.

## See Also

- [Call External Services in Code Extension Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-external-callout-in-custom-script.md)
- [Call External Services in Code Extension Functions](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/function/use-external-callout-in-custom-function.md)
- [Move Named Credentials from Sandbox to Production for Code Extension Callouts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/migrate-named-credentials-to-prod.md)
- [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5)
- [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5)
- [Understand the Authentication Status for External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_understand_configuration_status.htm&type=5)
- [Enable External Credential Principals](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5)
- [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5)
- [Permission Concepts for User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials_permissions.htm&type=5)
