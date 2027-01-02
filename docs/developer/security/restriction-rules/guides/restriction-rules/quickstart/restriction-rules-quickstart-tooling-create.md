---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a725c1b23c1acc9c4f646cb1054abe8d3c9593b2f8d70c791b817e00d6b57b95
title: Create a Restriction Rule Using the Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/quickstart/restriction-rules-quickstart-tooling-create.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-quickstart-tooling-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 917c90cdaf09a8b4f67d8a2d1097a113b7cdc9e4d34a8ce6b0d4403ca4340d28
products:
  - Security
---

# Create a Restriction Rule Using the Tooling API

Create a restriction rule that controls which tasks members of the Sales Team can access using the RestrictionRule Tooling API object.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

|User Permissions Needed| |
|-----------------------|--|
|To create and manage restriction rules:|Manage Sharing|
|To view restriction rules:|View Setup & Configuration AND View Restriction and Scoping Rules|

You can create up to two restriction rules per object in Enterprise and Developer Editions and up to five restriction rules per object in Performance and Unlimited Editions.

1.  Set a value for the `FullName` value (the full name of the associated metadata object in Metadata API). We don't support two consecutive underscores in the `FullName` field.

2.  Include all other required fields. For more information, see the reference topic [RestrictionRule](https://developer.salesforce.com/docs/atlas.en-us.restriction_rules.meta/restriction_rules/tooling_api_objects_restrictionrule.htm).

    For our example, we set the fields as follows:

    ```nolang
    {
        "FullName": "restrictionrulesalesteam",
        "Metadata": {
            "active": true,
            "description": "Sales team can see only task records with specified record type",
            "enforcementType": "Restrict",
            "masterLabel": "Sales Team Record Type",
            "recordFilter": "recordTypeId = '011xxxxxxxxxxxx'",
            "targetEntity": "Task",
            "userCriteria": "$User.ProfileId = '00exxxxxxxxxxxx'",
            "version": 1
        }
    }
    ```

3.  Use a POST request to create the restriction rule.

    `POST /services/data/v55.0/tooling/sobjects/RestrictionRule`

4.  Copy your restriction rule definition into the request body.

5.  Execute your request. Note the ID returned for the newly created restriction rule for later reference.


-   **[Retrieve and Update Information](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-quickstart-tooling-methods.md)**  


    Use the GET, PATCH, and DELETE methods to retrieve, update, and delete restriction rules.


