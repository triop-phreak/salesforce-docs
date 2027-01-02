---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d254c1ce03a9ac874857b6ab3e7dfe06f900da93f4a6be2b1451fca470ba9d8c
title: apex:param
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-param.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-param.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcd1d7c36b29b0e424b68ec24b0f38f949ae72a060282b2e0580d4212812d7ac
products:
  - Salesforce Platform
---

# apex:param

A parameter for the parent component. The `<apex:param>` component can only be a child of the following components:

- `<apex:actionFunction>`
- `<apex:actionSupport>`
- `<apex:commandLink>`
- `<apex:outputLink>`
- `<apex:outputText>`
- `<flow:interview>`

Use this component to get user input for a controller method that does not correspond to a field on an sObject. Only `<apex:inputField>` and `<apex:outputField>` can be used with sObject fields.

Within `<apex:outputText>`, there’s support for the `<apex:param>` tag to match the syntax of the MessageFormat class in Java.

## apex:outputLink Example

```apex
<!-- For this example to render fully, associate the page
with a valid contact record in the URL.
For example: https://MyDomain_login_URL/apex/myPage?id=001D000000IRt53 -->

<apex:page standardController="Contact">
    <apex:outputLink value="http://google.com/search">
        Search Google
        <apex:param name="q" value="{!contact.name}"/>
    </apex:outputLink>
</apex:page>
```

## Attributes

| Attribute Name | Attribute Type | Description                                                                                                                                                                                                                | Required? | API Version | Access |
| -------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `assignTo`     | Object         | A setter method that assigns the value of this param to a variable in the associated Visualforce controller. If this attribute is used, getter and setter methods, or a property with get and set values, must be defined. |           | 10.0        | global |
| `id`           | String         | An identifier that allows the param component to be referenced by other components in the page.                                                                                                                            |           | 10.0        | global |
| `name`         | String         | The key for this parameter, for example, name="Location".                                                                                                                                                                  | Yes       | 10.0        | global |
| `value`        | Object         | The data associated with this parameter, for example, value="San Francisco, CA". The value attribute must be set to a string, number, or boolean value.                                                                    | Yes       | 10.0        | global |
