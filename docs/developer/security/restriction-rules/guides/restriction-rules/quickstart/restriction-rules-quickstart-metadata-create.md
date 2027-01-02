---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd7aa23500ec5fe1aee139581d76233fbfcc3eb02ea3c46b7cba6d29f4750b8a
title: Create the Restriction Rule Using the Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/quickstart/restriction-rules-quickstart-metadata-create.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-quickstart-metadata-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52f053b82e4646994430dd076997390521c56afd62a7fa3d4cdb5b0d2e10bb0c
products:
  - Security
---

# Create the Restriction Rule Using the Metadata API

Create a restriction rule that controls which tasks members of the Sales Team can access using the RestrictionRule Metadata API type.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

|User Permissions Needed| |
|-----------------------|--|
|To create and manage restriction rules:|Manage Sharing|
|To view restriction rules:|View Setup & Configuration AND View Restriction and Scoping Rules|

You can create up to two restriction rules per object in Enterprise and Developer Editions and up to five restriction rules per object in Performance and Unlimited Editions.

1.  Set up the `package.xml` manifest file and your directory.

    Example `package.xml` file:

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
      <types>
        <members>*</members>
        <name>RestrictionRule</name>
      </types>
      <version>55.0</version>
    </Package>
    ```

    Example directory:

    ```nolang
    myPackage/package.xml
    myPackage/restrictionRules
    myPackage/restrictionRules/Rule1.rule
    myPackage/restrictionRules/Rule2.rule
    
    ```

2.  Include all required fields. For more information, see the reference topic [RestrictionRule](https://developer.salesforce.com/docs/atlas.en-us.restriction_rules.meta/restriction_rules/meta_restrictionrule.htm).

    For our example, we set the fields as follows:

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
      <active>true</active>
      <description>Sales team can see only task records with specified record type</description>
      <enforcementType>Restrict</enforcementType>
      <masterLabel>Sales Team Record Type</masterLabel>
      <recordFilter>recordTypeId = '011xxxxxxxxxxxx'</recordFilter>
      <targetEntity>Task</targetEntity>
      <userCriteria>$User.ProfileId = '00exxxxxxxxxxxx'</userCriteria>
      <version>1</version>
    </RestrictionRule>
    ```

3.  Zip your directory and deploy your changes. For more information, see [Deploying and Retrieving Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based.htm) in the Metadata API Developer Guide.

4.  Note the ID returned for the newly created restriction rule for later reference.


-   **[Retrieve and Update Information](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-quickstart-metadata-calls.md)**  


    Use the deploy() and retrieve() calls to move metadata (XML files) between a Salesforce organization and a local file system.


