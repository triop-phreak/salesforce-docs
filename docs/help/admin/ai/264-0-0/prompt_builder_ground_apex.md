---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c97b14aca7b0a3e0642033d8a242725f8ff9988ae4942f5f7f772d4fd6a539c7
title: Grounding with Apex Merge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_ground_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94482b2eee5a345fe37b12e7001801a639ed6dd78658d25c70bb1a6fc5fe80f1
description: You can use an Apex merge field in a prompt template to return data from a SOQL query or an external API. Apex is also effective if you want to generate well-formatted JSON or do programmatic data filtering.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Grounding with Apex Merge Fields

You can use an Apex merge field in a prompt template to return data from a SOQL query or an external API. Apex is also effective if you want to generate well-formatted JSON or do programmatic data filtering.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

To use Apex in Prompt Builder, you must create an Apex class that contains at least 1 method annotated with `InvocableMethod`. For details, see the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note You no longer need to set `CapabilityType` on the `@InvocableMethod` annotation to use an Apex class in a prompt template. If your existing Apex class specifies a `CapabilityType`, you can remove it. Without a `CapabilityType`, the class is available as a merge field in all prompt templates, not just templates of one type.

## Method Input

The method’s input parameter must have a `List<Request>` type. The `Request` class defines an `InvocableVariable` member for each input defined by the prompt template. All inputs are passed from the prompt template into the invocable method. Only the first element in the list has data.

Define an `InvocableVariable` member for each object in the prompt template, using the exact spelling and case sensitivity. In this example, the prompt template defined Account as the object that the template is updating.

```java
public class Request {
                @InvocableVariable
                public Account RelatedEntity;
        }
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If you change the inputs for a flow or Apex class that’s used as a resource in a prompt template, the prompt template no longer works and you can’t save new versions of the prompt template. See this [known issue](https://issues.salesforce.com/issue/a028c00000ywyBZ/changing-the-shape-of-flowapex-inputs-while-referenced-in-a-prompt-template-leads-to-runtime-failures-and-inability-to-save-new-versions-of-the-temp).

## Method Output

The method output has a `List<Response>` type containing a single string member named `Prompt` that’s annotated with `InvocableVariable`. For details, see the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableVariable.htm).

## Example Apex Class

```java
public with sharing class AccountPromptData {

    public class Request {
        @InvocableVariable
        public Account RelatedEntity;
    }

    public class Response {
        @InvocableVariable
        public String Prompt;
    }

    @InvocableMethod(
        label='Get Account Highlights'
        description='Returns account details for a prompt template'
    )
    public static List<Response> getHighlights(List<Request> requests) {
        Account acct = requests[0].RelatedEntity;
        Response res = new Response();
        res.Prompt = 'Account: ' + acct.Name + ', Industry: ' + acct.Industry;
        return new List<Response>{ res };
    }
}
```

## Add Apex Resource to a Prompt Template

In the Prompt Template Workspace, add an Apex class to a prompt template by clicking the **Resource** field in the Prompt section and selecting **Apex**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If you open the Developer Console before you preview a prompt template that uses Apex, you can see debug statements in the Developer Console. For more information, see [Working with Logs in the Developer Console](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_debugging_system_log_console.htm) and [debug(msg)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_system.htm#apex_System_System_debug) in the Apex Developer Guide.

To use Apex in Prompt Builder, see:

- [Add Apex Merge Fields to a Sales Email Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_apex_sales_email.htm&release=264.0.0&type=5 "Create an example sales email prompt template that uses Apex.")
- [Add Apex Merge Fields to a Field Generation Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_apex_field_gen.htm&release=264.0.0&type=5 "Create an example field generation prompt template that uses Apex.")
- [Add Apex Merge Fields to a Flex Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_apex_flex.htm&release=264.0.0&type=5 "Create an example Flex prompt template that uses Apex.")