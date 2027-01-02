---
product: API Manager
version: 2.x
is-latest-version: true
---

# Managing API Instance Versions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you publish new version details for an API definition to Exchange, you must update the **Asset
version** of your deployed API instances in API Manager to reflect the changes.

The API Asset version can only be upgraded or downgraded within the same major version (minor and
patch versions). If you need to upgrade to a different major version, you must create a new API
Instance.

For more information about versions in Exchange, see
[Asset Versions](../../exchange/asset-versions).

To change the asset version of an API instance:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  In **API Administration**, click the name of the API instance for which you want to change the
    version.

3.  Select **Actions** > **Change API specification**.

4.  In **Asset version**, select your desired version.

5.  Click **Change**.

## See Also

- [API Instance](api-instance-landing-page)

- [Granting Permission to Access an environment](environment-permission-task)

- [Anypoint Exchange documentation](../../exchange/)

- [Create an Asset in Exchange](../../exchange/to-create-an-asset)

- [Delete an Asset in Exchange](../../exchange/to-delete-asset) (also describes deprecating an
  asset)

- [About Exchange Portals](../../exchange/about-portals)
