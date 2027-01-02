---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39f1c6e5e9b71d438110d8344075f780424d9905665fba04f3c57b9ea73a4b6d
title: chatteranswers:registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatteranswers-registration.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatteranswers-registration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ae17f36cbf63cc5d00a7eb958938ef90643618108bf24c0d2bb5d4bd20fd49c
products:
  - Salesforce Platform
---

# chatteranswers:registration

Displays the Chatter Answers registration page.

## Example

This example displays the Chatter Answers registration component.

```visualforce

            <apex:page showHeader="true">
                <chatteranswers:registration hideTerms="false" useUrlRewriter="false" profileId="00exx0000000000" registrationClassName="ChatterAnswersRegistration"/>
            </apex:page>


```

## Attributes

| Attribute Name          | Attribute Type | Description                                                                                                                                                                                                                                      | Required? | API Version | Access |
| ----------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- | ----------- | ------ |
| `hideTerms`             | Boolean        | Flag to hide Terms and Conditions section.                                                                                                                                                                                                       |           | 24.0        |        |
| `id`                    | String         | An identifier that allows the component to be referenced by other components in the page.                                                                                                                                                        |           | 14.0        | global |
| `profileId`             | id             | If this component is accessed through a Salesforce Community, it represents the profile ID of the self-registered user. This profile is used only for Salesforce Community site registration and not for standalone Force.com site registration. |           | 24.0        |        |
| `registrationClassName` | String         | The name of the Apex class that implements the ChatterAnswers.AccountCreator Apex interface. If unused, Chatter Answers registration uses the generated ChatterAnswers or ChatterAnswersRegistration Apex class.                                 |           | 24.0        |        |
| `rendered`              | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.                                                                                                                     |           | 14.0        | global |
| `useUrlRewriter`        | Boolean        | A flag that rewrites urls based on the Sites URL Rewriter.                                                                                                                                                                                       |           | 24.0        |        |
