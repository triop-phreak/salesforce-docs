---
product: Studio
---

# Edit an Imported API Specification and Publish the Changes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Edit an API specification that you imported as a dependency by opening it as an API specification
project in Studio. Then synchronize your changes with MuleSoft VCS and publish the new version to
Exchange.

Before you begin, ensure that you have the necessary permissions to edit the API specification, and
that you don’t already have an API specification project for that API specification in your Studio
workspace.

1.  In the Package Explorer view, right-click the API dependency of your API specification project,
    select the name of the API you want to edit, and select **Import API Spec from MuleSoft VCS**.

    ![\*Edit API specification\* option highlighted in the dependency context menu.](_images/edit-api-spec.png)

    By default, Studio pulls the `main` branch in MuleSoft VCS. If the API version that you imported
    from Exchange belongs to a different branch in MuleSoft VCS, you must switch to that branch
    before continuing.

2.  Apply the changes to your API specification.

3.  Synchronize your changes with MuleSoft VCS before publishing to Exchange.

    Refer to
    [Commit Changes to Your API Specification Project](sync-api-projects-design-center#commit-to-branch)
    for more information.

4.  In the Package Explorer view, right-click your API specification project and select **Publish to
    Exchange**.

5.  Update the asset and API version:

    ![A window showing an API diagram, project files, and a menu with options including ](_images/update-asset-version.png)

6.  Click **Finish**.

7.  In the Package Explorer view, right-click the Mule project where you imported the API
    specification that edited, and select **API Specs** > the name of your API > **Update Version**.

    !["A window displaying the API Specs section](_images/update-version-api-dc.png)

8.  Select the new version of your API specification and select **Apply and Close**.

Studio updates the API specification to the selected version and asks you if you want to regenerate
the flow based on the new version.

To manually generate a flow for the updated API, right-click the Mule project where you updated the
API specification, and select **API Specs** > the name of your API > **Generate Flows**.
