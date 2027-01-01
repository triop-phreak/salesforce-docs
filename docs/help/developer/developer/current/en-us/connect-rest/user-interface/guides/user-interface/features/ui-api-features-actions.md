---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d08318bae6ec377bf078bfacb4d1f7ca215b419b64ef0e170e2dc1eb3f20953
title: Work with Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04565b4220ed63cc9160dc6e8ef94c174c7c74c46454199012bc0af734173ba8
products:
  - Salesforce Platform
---

# Work with Actions

Use the Actions resources to get data and metadata about actions displayed in the Salesforce UI. Examples include standard and custom buttons, quick actions, and productivity actions.

You can use the actions endpoints to fetch lists of actions, but not to execute actions. It’s handy to get a list of actions if you want to use quick actions, if you have Visualforce overrides, or if you want to determine CRUD based on visible actions. For example, if a New action exists, then a user can create a record.

- Get Actions for a Record Detail Page

  - : As an example, let’s say we have an Account record detail page with a record ID of `001R0000003IDlwIAG`. The page has some standard buttons and quick actions. To get information about all the actions on this page, make this request:

    ```nolang
    GET /services/data/v69.0/ui-api/actions/record/001R0000003IDlwIAG
    ```

    The request returns a list of actions on the page and the URLs of the request and subrequests.

- Filter the Action Results

  - : To filter the results returned by the Actions resources, use the following request parameters:

    - `actionTypes`—The action type.
    - `formFactor`—The layout display size.
    - `sections`—The section of the user interface that the action resides in.

    For example, to filter a record actions request so that it includes only standard button actions, set the `actionTypes` parameter to `StandardButton`.

    ```nolang
    GET /services/data/v69.0/ui-api/actions/record/001R0000003IDlwIAG?actionTypes=StandardButton
    ```

**See Also**

- [Actions](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Actions)
