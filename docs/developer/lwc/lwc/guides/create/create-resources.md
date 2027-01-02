---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbfdb87f946882ae7ac27e4a412f9dd1984e493d62365e660df7279561fed2b0
title: Access Static Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-resources.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c699a282a119c791428d7b95e3650c428000c83fac421b23968a7b91481e871
products:
  - Salesforce Platform
---
# Access Static Resources

Import static resources from the `@salesforce/resourceUrl` scoped module. Static resources can be archives (such as .zip and .jar files), images, stylesheets, JavaScript, and other files.

Before you can import a static resource, create and upload the file.

## Create and Upload a Static Resource

To create and upload a static resource:

1. From Setup, enter `Static Resources` in the Quick Find box, then select **Static Resources**.
2. Click **New**.
3. In the `Name` text box, enter the text that's used to identify the resource in your LWC code.

   **note:** A static resource name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

4. In the `Description` text area, specify an optional description of the resource.
5. Click **Browse** to navigate to a local copy of the resource that you want to upload. The maximum file size is 5 MB. An org can have up to 250 MB of static resources.
6. Set the `Cache Control` for user sessions, including API and Experience Cloud user sessions:
   - `Private` specifies that the static resource data cached on the Salesforce server must not be shared with other users. The static resource is stored in cache only for the current user’s session.
   - `Public` specifies that the static resource data cached on the Salesforce server is shared with other users in your organization for faster load times. After it’s cached, the resource is accessible to all Internet traffic, including unauthenticated users.
7. Click **Save**.

For more information, see [_Salesforce Help_: Static Resources](https://help.salesforce.com/articleView?id=pages_static_resources.htm).

## Import a Static Resource

Import a static resource using this syntax.

```javascript
import myResource from "@salesforce/resourceUrl/resourceReference";
```

```javascript
import myResource from "@salesforce/resourceUrl/namespace__resourceReference";
```

- `myResource`—A name that refers to the static resource.
- `resourceReference`—The name of the static resource.
- `namespace`—If the static resource is in a managed package, this value is the namespace of the managed package.

Let’s look at some sample code.

The JavaScript code imports two resources: a Trailhead logo and an image of a Trailhead character.

```javascript
// miscStaticResource.js
import { LightningElement } from "lwc";
import TRAILHEAD_LOGO from "@salesforce/resourceUrl/trailhead_logo";
import TRAILHEAD_CHARACTERS from "@salesforce/resourceUrl/trailhead_characters";

export default class MiscStaticResource extends LightningElement {
  // Expose the static resource URL for use in the template
  trailheadLogoUrl = TRAILHEAD_LOGO;

  // Expose URL of assets included inside an archive file
  einsteinUrl = TRAILHEAD_CHARACTERS + "/images/einstein.png";
}
```

A static resource can be an archive file with a nested directory structure. To reference an item in an archive, concatenate a string to create the path to the item, as the example does to build `einsteinUrl`.

To reference a resource in a template, use `{property}` syntax, which is the same syntax you use to reference any JavaScript property.


```html
<!-- miscStaticResource.html -->
<template>
  <lightning-card title="MiscStaticResource" icon-name="custom:custom19">
    <div class="slds-m-around_medium">
      <img src={trailheadLogoUrl} />
      <img src={einsteinUrl} />
    </div>
  </lightning-card>
</template>
```

In a Salesforce DX project, static resources live in the `/force-app/main/default/staticresources` directory. You can’t create subdirectories of `staticresources`.

Create a `.resource-meta` metadata file for each resource. The metadata file defines the [content type](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_staticresource.htm) of the resource.

**tip:** This code sample is the `miscStaticResource` component in the [github.com/trailheadapps/lwc-recipes](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc/miscStaticResource) repo.

**See Also**

- [_Salesforce DX Developer Guide_: Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_source_file_format.htm)
- [_Lightning Aura Components Developer Guide_: \$Resource](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/expr_resource_value_provider.htm)
- [_Metadata API Developer Guide_: StaticResource](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_staticresource.htm)
- [_Object Reference_: StaticResource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_staticresource.htm)
- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)
