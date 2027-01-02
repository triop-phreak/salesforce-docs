---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deac1472dc4267b182196a1ad8034c25a41fa74861423162f91bb4d801871ed9
title: Access Content Asset Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-content-assets.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-content-assets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 231e639513e9accb3b87fca050d326ce6604f75129d1faddfc08e1151ecb45fa
products:
  - Salesforce Platform
---
# Access Content Asset Files

Import content asset files from the `@salesforce/contentAssetUrl` scoped module. Convert a Salesforce file into a content asset file to use the file in custom apps and Experience Builder templates.

```javascript
import myContentAsset from "@salesforce/contentAssetUrl/contentAssetReference";
```

```javascript
import myContentAsset from "@salesforce/contentAssetUrl/namespace__contentAssetReference";
```

- `myContentAsset`—A name that refers to the asset file.
- `contentAssetReference`—The name of the asset file.

  An asset file name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

- `namespace`—If the asset file is in a managed package, this value is the namespace of the managed package.

Let’s look at some sample code.

The JavaScript code imports two content asset files.

```javascript
// assetFileExample.js
import { LightningElement } from "lwc";
import SALES_WAVE_LOGO from "@salesforce/contentAssetUrl/SalesWaveLogo";
import PARTNER_LOGOS from "@salesforce/contentAssetUrl/PartnerLogos";

export default class AssetFileExample extends LightningElement {
  // Expose the asset file URL for use in the template
  salesWaveLogoUrl = SALES_WAVE_LOGO;

  // Expose URL of assets included inside an archive file
  goldPartnerLogoUrl = PARTNER_LOGOS + "?pathinarchive=images/gold_partner.png";
}
```

A content asset file can be an archive file with a nested directory structure. To reference an item in an archive, concatenate a string to create the path to the item, as the example does to build `goldPartnerLogoUrl`. To specify the path to the content asset file in the archive, use the `pathinarchive` parameter.

To reference a resource in a template, use `{property}` syntax, which is the same syntax you use to reference any JavaScript property.


```html
<!-- assetFileExample.html -->
<template>
  <lightning-card title="Asset File Example" icon-name="custom:custom19">
    <div class="slds-m-around_medium">
      <img src={salesWaveLogoUrl} />
      <img src={goldPartnerLogoUrl} />
    </div>
  </lightning-card>
</template>
```

In a Salesforce DX project, asset files live in the `/force-app/main/default/contentassets` directory. You can’t create subdirectories of `contentassets`. Create an `.asset-meta` [metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_contentasset.htm) file that defines the asset file.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [miscContentAsset](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/miscContentAsset) component that demonstrates asset file usage.

**See Also**

- [_Lightning Aura Components Developer Guide_: \$ContentAsset](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/expr_contentasset_value_provider.htm)
- [_Salesforce Help_: Find and Create Asset Files in Experience Builder](https://help.salesforce.com/articleView?id=community_builder_find_create_assets.htm)
- [_Salesforce Help_: View and Edit Asset Files](https://help.salesforce.com/articleView?id=files_asset_files_edit_view.htm)
- [_Metadata API Developer Guide_: ContentAsset](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_contentasset.htm)
- [_Object Reference_: ContentAsset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentasset.htm)
- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)
