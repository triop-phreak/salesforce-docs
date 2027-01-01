---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17c8021f01f93a7fd5334bedaecc1080c1a5b788a915d3fc58a7743f96a5dde0
title: Configure a Content Selector From Scratch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-external-configure-from-scratch.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-external-configure-from-scratch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a959486df70598d4884ce4aa78fa6d45b06f83d9236f815a86ee95ea8bbcdf3
products:
  - Salesforce CMS
---
# Configure a Content Selector From Scratch

If you prefer to create your own content selector for Salesforce CMS that connects an external content system, these are the main steps involved.

1. Define the DgtAssetMgmtProvider type, which provides basic provider information.
2. Create a LightningComponentBundle that implements a user interface for the external content provider in the CMS content editor.
3. Configure the DgtAssetMgmtPrvdLghtCpnt type, which links the external provider to the component.
4. Set up DgtAssetMgmtProviderInstance for the runtime configuration. See [CMS Digital Asset Management Providers](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_dam_providers.htm) in the Connect REST API Developer Guide.
5. Deploy and test the complete integration.

## Create an Instance of the Provider

To create a provider instance, you can use Apex code. You can create multiple provider instances, each using its own URL and Lightning web component, but there can be only one default instance.

In this Apex example:

- Replace `yourProviderLabel` with the name of your provider's label.
- Replace the value assigned to `input.name`with the name of your instance.
- Replace the value assigned to `input.instanceUrl` with the URL of your instance.

```
String providerLightningComponentId = null;
String yourProviderLabel = 'MyProvider1';

// retrieve the ID of the 'DgtAssetMgmtPrvdLghtCpnt' component with the matching label 'MyProvider1'
ConnectApi.ManagedContentProviderCollection providerCollection =
   ConnectApi.ManagedContent.getManagedContentProviders();
if (providerCollection != null) {
    List<ConnectApi.ManagedContentProvider> providers = providerCollection.providers;

    for (ConnectApi.ManagedContentProvider provider : providers) {
        if (yourProviderLabel.equals(provider.label)) {
            providerLightningComponentId  = provider.providerLightningComponentId;
            break;
        }
    }
}
if (providerLightningComponentId == null) {
    return;
}

// create the default instance
ConnectApi.ManagedContentProviderInput input = new ConnectApi.ManagedContentProviderInput();
input.name = 'MyProvider1-DefaultInstance';
input.instanceKey = 'www.salesforce.com';
input.isDefault = true;
input.providerLightningComponentId = providerLightningComponentId;

ConnectApi.ManagedContentProviderInstance providerInstance =
       ConnectApi.ManagedContent.createManagedContentProvider(input);
```

## Lightning Web Component Interaction

A JSON object with the following context property shape is set on the custom Lightning component instance when created from the component definition.

```
context: {
  spaceId: ‘0ZuZ600000000YCKAY’,    // the CMS Enhanced Workspace ID
  mediaType: ‘IMAGE’,  // the requested media type
  instanceKey: ‘https://salesforce.com/assets’ // the key that uniquely identifies the provider instance
}
```

### Media Types

| Name     | Value    | Preview Available |
| -------- | -------- | ----------------- |
| Audio    | AUDIO    | Yes               |
| Document | DOCUMENT | No                |
| Image    | IMAGE    | Yes               |
| Video    | VIDEO    | Yes               |

### Context Properties

| Property      | Type    | Description                                                                    | Constraints              |
| ------------- | ------- | ------------------------------------------------------------------------------ | ------------------------ |
| `spaceId`     | string  | CMS Enhanced Workspace ID                                                      | Standard 18 characters   |
| `mediaType`   | string  | Requested media type                                                           | One of Media Type values |
| `instanceKey` | string  | A key that uniquely identifies the Digital Asset Provider instance             | Max 255 characters       |
| `isBuilder`   | boolean | Indicator to determine whether the context is launched from Experience Builder |                          |

## Asset Selection Event

When the user selects an external asset, your custom Lightning web component must fire an assetselected event with a payload that can be associated with the CMS content item, such as in this example.

```
handleAssetClick({ currentTarget: { dataset: { id } }) {
    const selectedAsset = this.assets.find(asset => asset.id === id);
    const {altText, id, slug, title} = selectedAsset;

    this.dispatchEvent(new CustomEvent('assetselected', {
        detail:  {
            url: selectedAsset.imageUrl,  // e.g. ‘The Hamptons Chair’
            contentInfo: {
                externalId: id, // e.g. “asset-12345”,
                title, // e.g. ‘https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&w=800&auto=format&fit=crop’,
                altText, // e.g. Comfort Chair,
                urlName: slug // e.g. comfort-chair
            }
        }
    }));
});
```

### Event Detail Payload

| Event         | Property                 | Type   | Required | Constraints                                                                                                                                          |
| ------------- | ------------------------ | ------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| assetselected | `url`                    | string | Yes      | Max 2000 chars.                                                                                                                                      |
|               | `contentInfo.title`      | string | Yes      | Max 255 chars                                                                                                                                        |
|               | `contentInfo.altText`    | string | No       | Max 255 chars                                                                                                                                        |
|               | `contentInfo.externalId` | string | No       | Max 255 chars. Every asset click will be treated as new content if externalId is not provided.                                                       |
|               | `contentInfo.urlName`    | string | No       | Max 255 chars, alphanumeric content slug with lowercase letters, and without spaces (use hyphen instead). Will be derived from title if not provided |

## See Also

- [Second-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm)
