---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0418a091c2465261ef6224fec9465f65a04e7cc7a0c1d83a522a76b038c187d
title: Create a Message Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/message-channel/use-message-channel-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a55bf46ac7bee115ff85a560ecc231a0c457c6823be21f938ced4238f9e564c
products:
  - Salesforce Platform
---
# Create a Message Channel

To create a Lightning message channel, use the LightningMessageChannel metadata type.

## Define Message Channel Metadata in Your Org

To deploy a LightningMessageChannel into your org, create an SFDX project. Include the XML definition in the `force-app/main/default/messageChannels/` directory. The LightningMessageChannel file name follows the format `messageChannelName.messageChannel-meta.xml`.

For an example metadata file, see [Metadata API Developer Guide: LightningMessageChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_lightningmessagechannel.htm).

To add it to your scratch org or another type of org, such as a sandbox or a Developer Edition org, run `sf project deploy start`.

## Import a Message Channel

Here’s how to import a Lightning message channel that a component can use to communicate via the Lightning Message Service.

```javascript
// Basic syntax
import channelName from "@salesforce/messageChannel/channelReference";

// Syntax for resources in a managed package
import channelName from "@salesforce/messageChannel/namespace__channelReference";
```

```javascript
// Examples
import recordSelected from "@salesforce/messageChannel/Record_Selected__c";
import recordSelectedFromPackage from "@salesforce/messageChannel/namespace__Record_Selected__c";
```

**note:** `Record_Selected__c` refers to a custom instance of the LightningMessageChannel metadata type. Although it uses the `__c` suffix, it isn’t a custom object.

- `channelName`—An imported symbol that identifies the message channel.
- `channelReference`—The API name of the message channel in the format `Channel_Name__c`.
- `namespace`—If the message channel is in a managed package, this value is the namespace of the managed package. If the message channel is not in a managed package, do not include a namespace.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [messageChannel-meta.xml example](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/messageChannels).
