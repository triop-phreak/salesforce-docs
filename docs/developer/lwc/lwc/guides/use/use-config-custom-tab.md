---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc2feca7cf4f8a28a5543950f91080e77526c212cae016be7c44082da9ba872a
title: Configure Components for Custom Tabs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-custom-tab.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb5fc3260271135a61e962adde2fb375fcab7951fe39b900a91249490d9b26ad
products:
  - Salesforce Platform
---
# Configure Components for Custom Tabs

To use a Lightning web component as a custom tab in Lightning Experience or in the Salesforce mobile app, add the tab target in the component’s configuration file.

The [`componentName.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) defines the metadata values for the component, including the setting to allow usage in a custom tab. Add the `lightning__Tab` target to the component’s configuration file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>58.0</apiVersion>
   <targets>
     <target>lightning__Tab</target>
  </targets>
</LightningComponentBundle>
```

**note:** The `lightning__Tab` target doesn't support the `property` and `supportedFormFactor` tags.

After you configure the tab target, [add your Lightning web component as a custom tab](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab-lex.md) in Lightning Experience or the Salesforce mobile app. When the component is available as a custom tab in your app, you can navigate to the tab using the `standard__navItemPage` page reference type.

```javascript
navigateToTab() {
        this[NavigationMixin.Navigate]({
            type: 'standard__navItemPage',
            attributes: {
                apiName: 'My_Custom_Tab'
            }
        });
    }
```

The `apiName` of the custom tab corresponds to the tab name. If you enter the tab label "My Custom Tab" when creating your custom tab, the tab name is "My_Custom_Tab".

**See Also**

- [Add Tabs in Lightning Experience](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab-lex.md)
- [Basic Navigation](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-basic.md)
