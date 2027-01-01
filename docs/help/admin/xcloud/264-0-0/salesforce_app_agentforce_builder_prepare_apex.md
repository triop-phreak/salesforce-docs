---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 839f95c7f86bfcb32cd9952b0a75c7bcfe5c281997bb91c67a1b5b238dfe3317
title: Prepare Your Apex Action for Mobile Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_agentforce_builder_prepare_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_agentforce_builder_prepare_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2af0c2685f19e09582f0a2f4ac6aaefd0e30fb1216b58405f1f619b2ce75c5c0
description: For an Apex invocable action to be configurable in Mobile Builder for Agentforce, the action must meet these requirements.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Prepare Your Apex Action for Mobile Builder

For an Apex invocable action to be configurable in Mobile Builder for Agentforce, the action must meet these requirements.

 
| Requirement | Why |
| --- | --- |
| The invocable method returns a List<> of an Apex class. | The builder renders responses as a carousel, which requires a list. For single-item responses, return a list with one element. |
| All output fields use simple types: String, Integer, Boolean, Decimal. | Nested objects and complex types aren't supported in Beta. |
| The output is flat, without any no nested objects or lists within lists. | The builder only exposes top-level fields as selectable in the property pane. |
| The Show in Conversation flag is selected on the @InvocableVariable output variable. | Without this flag, the action shows in the builder but can't be saved correctly. |
| The output type is an Apex class, not a generic SObject. | The builder reads field names and types from the Apex class. |

## Example of a compatible Apex action:

```
public class FetchRecipes {
    @InvocableMethod(label='Fetch Recipes' description='Returns a list of recipes')
    public static List<RecipeOutput> execute(List<RecipeInput> inputs) {
        // Implementation
    }

    public class RecipeOutput {
        @InvocableVariable(label='Recipe Title')
        public String recipe_title;

        @InvocableVariable(label='Cook Time')
        public Integer cook_time;

        @InvocableVariable(label='Image URL')
        public String image_url;
    }
}
```

After you deploy the Apex class, create an Agentforce agent, topic, and action that point to the invocable method. Then return to Mobile Builder for Agentforce to configure its mobile layout.