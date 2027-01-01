---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20a27da6703282b445d66b7c169c3af6a84efb0e6e958cf13245167fb9d58aa4
title: Tips for Creating Macros
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/macros_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.macros_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10a35ee70660d83401f31304d5937d41c88b0404e42439b7444de6f92e17764b
description: How you name and design your macro can impact its usefulness to support reps. Keep these tips in mind when creating macros.
products:
  - Service Cloud
release: "264"
---
# Tips for Creating Macros

How you name and design your macro can impact its usefulness to support reps. Keep these tips in mind when creating macros.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Create Macro page with enumerated user interface elements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/macros/macros_create.png)

- The Macro Name helps support reps decide which macro to use. The name is used when support reps search for macros. It’s useful to use a short name (so that support reps can see it in the macros list) that succinctly identifies the macro’s purpose. (1)
- Although Description is optional, it is useful for helping support reps to understand what the macro does. (2)
- The macro instructions are like a little computer program, so you must tell the macro each step to perform. Each instruction is equivalent to a click that the support rep makes when manually performing the task. The first macro instruction selects the object that the macro acts upon, such as the Active Case Tab. (3)
- The second macro instruction specifies the context, or component of the Salesforce Console for Service, in which the macro works. For example, the Email Action context allows the macro to set fields and perform actions within the Email Publisher. (4)
    
    If a Salesforce Console for Service component isn’t enabled and configured, then you can’t create a macro for it.
- The third macro instruction specifies the action that the macro performs. For example, the macro in the screenshot changes the value for the CC Address field in an email action in the active case tab. (5)
- You can add an extra set of instructions in the same context or in a different context. A simple macro just performs one task. Create more complex macros by adding instructions. (6)

If you use the International Components for Unicode (ICU) library instead of the Java Development Kit (JDK) library, review and manually update your Salesforce Classic macros that set the date, time, or currency. Otherwise, your macros can fail or introduce errors.

- Date and Time: Ensure that the date and time format is supported in the ICU library. For example, for the US locale, add a comma in between the date and time.
    - Valid format before ICU library: `01/09/2018 00:00`
    - Valid format after ICU library: `01/09/2018, 00:00`
- Currency: Ensure that the comma and decimal are valid for your currency. Errors can be introduced if your org’s currency locale is different from your user's locale.

#### See Also

- [Supported Date and Time Formats (ICU)](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_date_time_format.htm&type=5&language=en_US)