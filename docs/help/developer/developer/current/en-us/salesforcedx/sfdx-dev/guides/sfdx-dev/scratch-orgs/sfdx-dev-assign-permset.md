---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fce2b85759e44e7653c3bdb493576725225b4b24e0192e74d1f0df94ce80718
title: Assign a Permission Set
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-assign-permset.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-assign-permset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b44b4e112eb24af47cf6456c55686af62b23196ffa309ed5483a0fe1b8f788f8
products:
  - Salesforce Platform
---

# Assign a Permission Set

After creating your scratch org and deploying the source, you must sometimes give your users access to your application, especially if your app contains custom objects.

1.  If needed, create the permission set in the scratch org.


    1.  Open the scratch org in your browser.

        ```nolang
        sf org open --target-org <scratch org username/alias>
        ```

    2.  From Setup, enter `Perm` in the Quick Find box, then select **Permission Sets**.

    3.  Click **New**.

    4.  Enter a descriptive label for the permission set, then click **Save**.

    5.  Under Apps, click **Assigned Apps** | **Edit**.

    6.  Under Available Apps, select your app, then click **Add** to move it to Enabled Apps.

    7.  Click **Save**.

2.  Retrieve the permission set from the scratch org to your project.

    ```nolang
    sf project retrieve start --target-org <scratch org username/alias>
    ```

3.  Assign the permission set to one or more users of the org that contains the app:

    ```nolang
    sf org assign permset --name <permset_name> --target-org <username/alias>
    ```

    The target username must have permission to assign a permission set. Use the `--on-behalf-of` flag to assign a permission set to non-administrator users.

    ```nolang
    sf org assign permset --name <permset_name> --target-org <admin-user> --on-behalf-of <non-admin-user>
    ```

You can also assign permission set licenses to users using the `org assign permsetlicense` command. It works similarly to the `org assign permset` command.

**See Also**

- [_Salesforce Help_: Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5)
- [_Salesforce Help_: Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&type=5)
