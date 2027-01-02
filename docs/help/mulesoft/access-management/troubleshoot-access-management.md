---
product: Access Management
version: master
---

# Troubleshoot Access Management

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These tips provide information on what to do if you encounter issues.

## Problems with Accessing Anypoint Platform

### Signin Credentials are Not Recognized

If your credentials aren’t recognized when you sign in to Anypoint Platform, try the following:

- Check that you are using the correct URL to sign in to your organization.

  If your organization uses an external identity management system, your signin URL is
  **anypoint.mulesoft.com/accounts/login/_yourOrganizationDomain_**.

- Verify that you are using the correct username and password for the account.

- If your organization isn’t using an external identity management system and your signin
  credentials aren’t working, reset your password or ask your Organization Administrator if your
  account is still active.

### Access Management Invitation Link Returns an Error

If you click the link in your invitation and an error is returned, your invitation may have expired
or been rescinded. Please contact your Organization Administrator for a new invitation. If your
organization has no other active users who can resend the invitation, see
[Invitation, Welcome, and License Key Emails](users#invitation-welcome-license-emails).

### Administrative Access Lost

To avoid losing administrator access, assign the Organization Administrator permission to more than
one user.

If you do lose administrator access, for example, if all Anypoint Platform administrators have left
the company, are unknown, or have deactivated or deleted accounts, you must contact MuleSoft Support
to regain access.

1.  Log in to the [MuleSoft Support Portal](https://www.mulesoft.com/support-and-services) and
    request the organization reclamation process.

2.  You must provide:

    - A signed letter on company letterhead from a C-level executive that requests the administrator
      change.

    - Your company details, such as your company name and Anypoint Platform organization name or ID.

    - Information about the previous administrators, such as their names and email addresses.

    - The name and email address of the new administrator.

## OpenID Connect Client Management

### Error received when you try to update a client application

If you receive an `There was an error while talking to CoreServices` when you try to update a client
application under OpenID Connect management, this is because updates of clients created through this
integration are not currently supported.

See [Configure OpenID Connect Client Management](configure-client-management-openid-task)

### Error Received When Doing a Redirect

When a redirect to the OpenID Connect Provider occurs, you receive an `Invalid Scopes error`.

Cause: This can happen if the `openid`, `profile`, and `email` scopes aren’t supported by the
auto-registered client.

Solution: Add the `openid`, `profile`, and `email` scopes to the client manually.

## Connected Apps

### Token Requests Return a 429 Error

When you request an access token from the `/accounts/api/v2/oauth2/token` or
`/accounts/oauth2/token` endpoint, you receive an HTTP `429 Too Many Requests` response.

Cause: The client ID and IP address you’re using exceeded the limit of 10 authentication failures in
120 seconds. Other apps or workloads that share the same client ID and IP address count toward the
same limit.

Solution:

1.  Read the wait time in the response body, and wait that long before you retry.

2.  Check that the client ID, client secret, and grant type parameters in your requests are correct.

3.  Cache access tokens and reuse them until they expire, instead of requesting a new token for each
    operation.

4.  Avoid concurrent token requests from the same client ID and IP address.

For more information, see
[Rate Limiting on Token Requests](creating-connected-apps-dev#rate-limiting-on-token-requests).

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
