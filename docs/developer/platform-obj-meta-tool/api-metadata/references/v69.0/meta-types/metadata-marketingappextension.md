---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4afed213f6b30181609f835274dc3cd18601bdce2e252e781a66b924fa6b04c
title: MarketingAppExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-marketingappextension.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-marketingappextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c0bc61c4b5bea204d7dc323a51aa5038cd5c8fb78247c0965b3db09ef146efb
products:
  - Salesforce Platform
---
# MarketingAppExtension

Represents an integration with a third-party app or service that is used to work with prospects.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) type and inherits its `fullName` field.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MarketingAppExtension components have the suffix `.marketingappextension` and are stored in the `marketingappextensions` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

The first Salesforce or designated marketing admin to access Marketing App Extensions in an org must have the Manage Public List Views user permission. Subsequent users don’t need the permission to work with the feature.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the extension for internal reference. Appears in the UI.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** This field makes data for a Marketing App Extension available to use in Account Engagement automations. Label is Active in Automations.

### isProtected

- **Type:** boolean
- **Required:** No

### marketingAppExtActions

- **Type:** [MarketingAppExtAction[]](#marketingappextaction-type)
- **Required:** No
- **Description:** This field is a related list of associated external actions.

### marketingAppExtActivities

- **Type:** [MarketingAppExtActivity[]](#marketingappextactivity-type)
- **Required:** No
- **Description:** This field is a related list of associated external prospect activities.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the MarketingAppExtension. In the UI, this field is Extension Name.

## MarketingAppExtAction Type

Represents an Action Type, which is an action that executes in a third-party app and can be used in Engagement Studio programs.

### Fields

#### actionName

- **Type:** string
- **Required:** Yes
- **Description:** The name of the action for internal use. Appears in the UI.

#### actionParams

- **Type:** string
- **Required:** No
- **Description:** The parameters for the invocable action. Appears in the UI.

#### actionSchema

- **Type:** string
- **Required:** No
- **Description:** The JSON schema for the invocable action. Appears in the UI.

#### actionSelector

- **Type:** string
- **Required:** Yes
- **Description:** Invocable action selector. Appears in the UI.

#### apiName

- **Type:** string
- **Required:** Yes
- **Description:** This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API. Appears in the UI.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the action for internal reference. Appears in the UI.

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** This field makes data for the Action Type available to use in Engagement Studio Label is Active in Automations.

#### marketingAppExtension

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Marketing App Extension associated with the action.

## MarketingAppExtActivity Type

Represents an Activity Type, which is a prospect activity that occurs in a third-party app and can be used in Account Engagement automations.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the activity for internal reference. Appears in the UI.

#### endpointUrl

- **Type:** string
- **Required:** No
- **Description:** A sample endpoint that can be used to help connect the activity type to a third-party app. Appears in the UI.

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** This field makes data for the Activity Type available to use in Account Engagement automations. Label is Active in Automations.

#### isProtected

- **Type:** boolean
- **Required:** No

#### marketingAppExtension

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Marketing App Extension associated with the activity.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the MarketingAppExtActivity. In the UI, this field is Activity Name.

## Declarative Metadata Sample Definition

This example retrieves all Activity Types associated with the MarketingAppExtension component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MarketingAppExtension xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>VidLand extension for US region</description>
    <isActive>true</isActive>
    <marketingAppExtActivities>
        <fullName>user_attended</fullName>
        <description>User attended activity capture for VidLand</description>
        <isActive>true</isActive>
        <marketingAppExtension>VidLand_US</marketingAppExtension>
        <masterLabel>user attended</masterLabel>
    </marketingAppExtActivities>
    <marketingAppExtActivities>
        <fullName>user_registered</fullName>
        <description>User registered activity capture for VidLand</description>
        <isActive>true</isActive>
        <marketingAppExtension>VidLand_US</marketingAppExtension>
        <masterLabel>user registered</masterLabel>
    </marketingAppExtActivities>
    <masterLabel>VidLand_US</masterLabel>
</MarketingAppExtension>
```

This example `package.xml` references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<!--
~ Copyright 2021 Salesforce, Inc.
~ All Rights Reserved
~ Company Confidential
-->
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<members>VidLand_US</members>
<name>MarketingAppExtension</name>
</types>
</Package>
```

This example retrieves a specific Activity Type from the associated MarketingAppExtension component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MarketingAppExtension xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>VidLand extension for US region</description>
    <isActive>true</isActive>
    <marketingAppExtActivities>
        <fullName>user_attended</fullName>
        <description>User attended activity capture for VidLand</description>
        <isActive>true</isActive>
        <marketingAppExtension>VidLand_US</marketingAppExtension>
        <masterLabel>user attended</masterLabel>
    </marketingAppExtActivities>
    <masterLabel>VidLand_US</masterLabel>
</MarketingAppExtension>
```

This example `package.xml` references the previous definition.

```
<<?xml version="1.0" encoding="UTF-8"?>
<!--
~ Copyright 2021 salesforce.com, inc.
~ All Rights Reserved
~ Company Confidential
-->
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<members>VidLand_US.user_attended</members>
<name>MarketingAppExtActivity</name>
</types>
<types>
<members>VidLand_US</members>
<name>MarketingAppExtension</name>
</types>
</Package>
```

## Declarative Metadata Sample Definition

This example retrieves a specific action associated the MarketingAppExtension component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MarketingAppExtension xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>VidLand_US</fullName>
    <description>VidLand extension for US region</description>
    <isActive>true</isActive>
    <marketingAppExtActions>
        <marketingAppExtension>VidLand_US</marketingAppExtension>
        <apiName>register_user</apiName>
        <isActive>true</isActive>
        <description>Register User for VidLand</description>>
        <actionSelector>VidLand_Register_User</actionSelector>
        <actionSchema>
			<![CDATA[
   				{
	"properties": {
	  "UserId": {
		"type": "string",
		"title": ""
	  },
	  "WebinarId": {
		"type": "string",
		"value": "webinarIdXYZ"
	  }
	},
	"view": {
	  "components": [{
		"definition": "lightning/control",
		"scope": "#/properties/UserId"
	  }]
	},
	"required": [
	  "UserId",
	  "WebinarId",
	  "From",
	  "Body"
	]
  }
			]]>
        </actionSchema>
        <actionParams>
        <![CDATA[
   				{
	"isStandard": false,
    "type": "apex"
  }
			]]>
        </actionParams>
        <actionName>Register User</actionName>
    </marketingAppExtActions>
    <masterLabel>VidLand US</masterLabel>
</MarketingAppExtension>
```

This example `package.xml` references the previous definition.

```
<<?xml version="1.0" encoding="UTF-8"?>
<!--
~ Copyright 2021 salesforce.com, inc.
~ All Rights Reserved
~ Company Confidential
-->
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<members>VidLand_US</members>
<name>MarketingAppExtension</name>
</types>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

