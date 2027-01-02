---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfe2f193f5cf457cc84e6e8513299a8fefc161670dfce5033358692e5f3ea9ab
title: OauthCustomScope
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-oauthcustomscope.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-oauthcustomscope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe4bb222e2810bc3b49564fdae3529d36af65ece0a50c1d75c55ff0f3b01c503
products:
  - Salesforce Platform
---
# OauthCustomScope

Represents a permission defining the protected data that a connected app can access from an external entity when Salesforce is the OAuth authorization provider.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OauthCustomScope components have the suffix `.oauthcustomscope` and are stored in the `oauthcustomscopes` directory.

## Version

OAuth custom scopes are available in API version 46.0 and later.

## Special Access Rules

You must have the “Manage Connected Apps” permission to access this object.

## Fields

### assignedTo

- **Type:** [OauthCustomScopeApp[]](#oauthcustomscopeapp-type)
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Represents the name of the connected app to which the custom scope is assigned. If the connected app is part of a package, include the package’s namespace prefix with the connected app’s name. Use the following format: `<namespace_prefix>__<connected_app>`. Use two underscores (_) between the namespace prefix and connected app’s name.

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. The description of the permission provided to the connected app by the scope. The custom scope’s description must be unique, can only include alphanumeric characters, and can be up to 60 characters long.

You can enter a custom label in place of a description. An advantage of using a custom label is that you can maintain reusable text in a single location and translate the text into multiple languages. See [Custom Labels](https://help.salesforce.com/articleView?id=cl_about.htm).

**note:** The description formatting requirements that apply to custom scopes also apply to custom labels.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Use when referring to the OAuth custom scope from a program.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Required. Indicates whether this component is protected () or not (`false`). Protected components cannot be linked to or referenced by components created in the installing org.

### isPublic

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the object is included in the connected app’s OpenID Connect discovery endpoint. The default setting is `false`. For more information, see [OpenID Connect Discovery Endpoint](https://help.salesforce.com/articleView?id=remoteaccess_using_openid_discovery_endpoint.htm).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The primary label for the custom scope record. This label must be unique and begin with a letter. It can include only alphanumeric characters and underscores. It can’t contain spaces.

## OauthCustomScopeApp Type

### Fields

#### connectedApp

- **Type:** string
- **Required:** Yes

## Declarative Metadata Sample Definition

The following is an example of an OAuthCustomScope component. In this example, `basicScope` is the name of custom scope entity being retrieved.

```
<?xml version="1.0" encoding="UTF-8"?>
<OauthCustomScope xmlns="http://soap.sforce.com/2006/04/metadata">
    <assignedTo>
        <connectedApp>MyOrgNamespace__TestApp</connectedApp>
    </assignedTo>
    <description>Example of a basic custom scope</description>
    <developerName>basicScope</developerName>
    <masterLabel>basicScope</masterLabel>
    <isProtected>false</isProtected>
    <isPublic>true</isPublic>
</OauthCustomScope>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<members>basicScope</members>
<name>OauthCustomScope</name>
</types>
<version>49.0</version>
</Package>
```

## Usage

An OAuth custom scope tells an external entity about a connected app’s permissions to access protected data. The OAuth custom scope you create in your Salesforce org corresponds to the same custom scope defined in your external entity and assigned to the resource.

For example, you define an Order Status custom scope in your external entity that allows access to customer order status data in your order system’s API. In Salesforce, you create an OAuth custom scope that you also name Order Status. You assign this custom scope to the connected app requesting access to the order status API. When the external entity receives the connected app’s request to access a customer’s order status, it validates the connected app’s access token and Order Status scope. With a successful validation, the app can access the customer order status information in the order system’s API.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

