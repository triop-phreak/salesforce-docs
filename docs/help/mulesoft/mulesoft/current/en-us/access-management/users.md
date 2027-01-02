---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77b3e4f2f440912b16b6965f7658ee494c05eaea9482201353277414247f8bba
title: Managing Users
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/users.md
canonical_url: https://docs.mulesoft.com/access-management/users
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 943f2843bd620897d0365f19d84b3c62eba5d2bb495231df34b8c4d91ce4b027
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Managing Users

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Control who has access to your Anypoint Platform organization by managing user accounts. As an
organization administrator, you can invite users, assign permissions, update user settings, enable
and disable users, and remove users when needed.

## Before You Begin

Make sure that you have the required permissions:

- Organization Administrator permission (required for all user management tasks)

- API Version Owner permission (required only if you manage user permissions for your API version)

## Invite a User to Anypoint Platform

> [!NOTE] This feature isn’t available in Anypoint Platform Private Cloud Edition, Government Cloud,
> or for organizations that use external identity providers for single sign-on (SSO) and have
> [disabled account creation](https://docs.mulesoft.com/access-management/external-identity-index#account-creation-changes). You must manage
> users, including invitations for new users, through your third-party IdP or LDAP.

As an organization administrator of a business group, you can invite new users and manage existing
users for your organization.

To invite new users to your organization:

1.  In the Access Management navigation menu, click **Users**.

2.  Click **Invite user**.

3.  Enter the email addresses of the users that you want to invite to your organization as a
    comma-separated list.

4.  Optionally, select a [team](https://docs.mulesoft.com/access-management/teams) or [role](https://docs.mulesoft.com/access-management/roles) to assign permissions to these users.

5.  Click **Send Invitation**.

The users you specify receive email invitations to join your organization. The invitation link
expires after one week. When they click the link, they are presented with a sign-up form that
already has the **Company** field completed with the name of your organization.

Invited users have access to the same set of resources as you (although they may have different
permissions that restrict what they can view or do).

## Resend or Cancel a Sent Invitation

If a user didn’t receive an invitation or the invitation link expired, resend the invitation. The
new invitation link expires after one week.

1.  In the Access Management navigation menu, click **Users**.

2.  Click **Pending Invites** to view all invitations that have not yet been accepted.

3.  Click the more actions menu (**…​**) in the row for the invitation to manage.

4.  Select **Re-send Invite** or **Cancel Invite**.

## Invitation, Welcome, and License Key Emails

Anypoint Platform users receive these types of emails:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Email</th><th>When it’s sent</th><th>How to resend it</th></tr></thead><tbody><tr><td><p>Invitation email</p></td><td><p>An organization administrator invites a user from the <strong>Users</strong> page.</p></td><td><p>An organization administrator resends it from <strong>Pending Invites</strong>. See <a href="#resend-or-cancel-invitation">Resend or Cancel a Sent Invitation</a>.</p></td></tr><tr><td><p>Welcome email</p></td><td><p>MuleSoft provisions a new organization</p></td><td><p>You can’t resend it from Anypoint Platform. Contact your MuleSoft Account Executive or provisioning team for help.</p></td></tr><tr><td><p>License key email</p></td><td><p>MuleSoft fulfills a Mule runtime license order</p></td><td><p>You can’t resend it from Anypoint Platform. Contact your MuleSoft Account Executive or provisioning team for help.</p></td></tr></tbody></table>

## Access the User’s Settings Page

The user’s **Settings** page is where you can edit the user’s first and last name, email address,
and exempt them from multi-factor authentication.

1.  In the Access Management navigation menu, click **Users**.

2.  Access the user’s **Settings** page:

    - Click the user’s name in the **Name** column.

    - Click the username in the **Username** column.

    - Click the more actions menu (**…​**) in the user’s row, and select **Manage User**.

3.  Click the **Settings** tab.

## Grant Permissions to Users

Organization administrators manage user access using [teams](https://docs.mulesoft.com/access-management/teams) or [roles](https://docs.mulesoft.com/access-management/roles), or by
granting permissions to users individually. Teams and roles functionality are mutually exclusive.

For more information about configuring Teams, see
[Manage Team Permissions](https://docs.mulesoft.com/access-management/configure-teams#manage-team-permissions).

In the **Users** page, click a user name to access more information about that user, manage and view
permissions, manage and view teams, or reset their password.

You can assign permissions in these areas:

- **API permissions**: Grant access to specific APIs by selecting the API name, version, and
  permission level.

- **Runtime Manager permissions**: Grant access to Runtime Manager environments by selecting the
  environment and permission level.

- **Teams**: Add users to teams with predefined permission sets.

- **Roles**: Assign predefined roles that bundle multiple permissions. See [Roles](https://docs.mulesoft.com/access-management/roles) for
  descriptions of default roles.

To grant permissions to individual users:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Users**.

4.  Click the name of the user to assign permissions to.

5.  Click the **Permissions** tab and click **Add permissions**.

6.  Select the permissions to add and click **Next**.

7.  Select the business groups to apply the permissions to.

    If environment-level permissions are available, select which environments to apply the
    permission to.

8.  Click **Next**.

9.  Review the permissions and the business groups and environments they apply to, and then click
    **Add Permissions**.

    The user now has the permissions you selected in the business groups and environments you
    specified.

## Remove Permissions for a User

You can remove user permissions for an individual user, but if those permissions are granted through
an assigned team, you can remove them only by using the [Teams](https://docs.mulesoft.com/access-management/teams) feature. You can’t view or
remove team-based permissions in the **Users** page.

To edit or remove permissions for an individual user:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Users**.

4.  Click the name of the user to edit permissions for.

5.  In the row that has the permissions to edit, click **Edit**.

    The **Edit Permissions** dialog shows the permissions that are assigned to the user.

6.  Deselect the permissions to remove from the user, and then click **Done**.

## View Limits for a User

Each administrative page for a user contains a **Limits** section that shows how close the account
is to hitting limits imposed by Anypoint Platform.

To view limits:

1.  In the Access Management navigation menu, click **Users**.

2.  Click the user for which you want to view limits.

3.  Click the **Limits** tab.

> [!NOTE] The number of permissions used might include internal permissions granted automatically by
> the system, which are not always visible in the UI.

For more information on limits in Access Management, see
[Limits](https://docs.mulesoft.com/access-management/troubleshooting-anypoint-platform-access#access-management-limits).

## Manage Deleted Users

When you delete a user from your root organization, the user is _soft deleted_. The deleted user can
no longer access the root organization or business groups but maintains an Anypoint Platform account
and can later be associated with another organization. Anypoint Platform maintains a record of such
users for the purposes of audit logs.

Deleting a user does not affect the assets created by that user. For instance, deleting a user who
has created an API in Exchange, an API in API Manager, or an application in Runtime Manager does not
have any impact on the assets they created.

An Anypoint Platform user can’t sign into an organization they were removed from. If a user tries to
sign in to an organization they were removed from, they are added to a new trial organization as an
administrator.

An organization administrator can invite a user to rejoin the organization they were previously
removed from, but the user must create a new username.

A deleted federated user appears in the organization as a disabled account. An organization
administrator can reenable this user.

## Manage External Users of Your Public APIs

When you make an API portal public, users from any other Anypoint Platform organization can register
client applications to call your API. When these users sign in to your public developer portal, they
are considered external users because they are outside of your organization.

When a user logs into Anypoint Platform for the first time, they are automatically added to the
**External Users** tab. From the **External Users** tab in Access management, you can view a list of
all external users. You can also enable or disable each of these external users from this screen.
When you disable an external user, they can no longer log in to your public portal.

You cannot search for external users in other parts of Anypoint Platform because these users do not
belong to your organization and do not have additional permissions. To grant users permission to
perform tasks like deploying an application, you must invite the user to join your organization.

## Manage Sensitive Account Information

As an organization administrator, you can modify some sensitive user information. For enhanced
security, Access Management might ask you to reauthenticate before you can modify an organization
user’s email address. Connected apps and clients are exempt from reauthentication. If you have a
script that makes an API call to change an organization user’s email addresses, it might need to
accommodate reauthentication.

Access Management prompts you to reauthenticate when:

- More than 30 minutes have elapsed since you entered your password, Access Management prompts you
  to reenter your password.

- You have multifactor authentication (MFA) enabled and more than eight hours have elapsed since you
  entered your password and used MFA, Access Management prompts you to reenter your password and
  confirm the signin using MFA.

Each time you sign in or reauthenticate, the timer resets. If less than 30 minutes have elapsed
since you signed in, Access Management does not prompt for your password again.

## See Also

- [To Share an Asset or Publish to a Portal](https://docs.mulesoft.com/exchange/to-share-an-asset)

- [Managing Users with an External Identity Provider](https://docs.mulesoft.com/access-management/external-identity#managing-users-external-identity)

- [SSO through a Third-party IdP](https://docs.mulesoft.com/access-management/external-identity#instructions-for-saml-configuration)

- [LDAP](https://docs.mulesoft.com/access-management/external-identity#configure-ldap)
