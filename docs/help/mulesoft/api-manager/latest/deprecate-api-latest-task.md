---
product: API Manager
version: 2.x
is-latest-version: true
---

# Deprecating an API instance on API Manager

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

While transitioning consumers of your API to an updated instance, you can prevent developers from
signing up for access to your old API instance. As an API administrator, you mark an API as
deprecated to remove the invitation for developers to request access from the portal page. Existing
application contracts remain active but no new contracts can be created for that API instance.
Deprecated APIs have an indicator in any location where they appear showing they are deprecated. A
badge in search results indicates that the instance is deprecated.

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  In **API Administration**, click the name of the API instance you want to deprecate.

3.  Select **Actions** > **Deprecate API**.

4.  Click **Ok**.

    The API is now deprecated.

## See Also

- [About Sharing Assets, including an API](../../exchange/to-create-an-asset)

- [To Request Access to an API](../../exchange/to-request-access)
