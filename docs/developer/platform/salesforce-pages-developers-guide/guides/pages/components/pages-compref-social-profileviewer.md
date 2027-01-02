---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb45ce50b29446a5ca46f89e8adb5773dff62088f95d14bb8cb1ec045a7e478f
title: social:profileViewer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-social-profileviewer.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-social-profileviewer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 400a8fab4a2ecdf4eb373fe20bd271268277c72112275a921dd7ad7912a45461
products:
  - Salesforce Platform
---

# social:profileViewer

UI component that adds the Social Accounts and Contacts viewer to Account (including person account), Contact, or Lead detail pages. The viewer displays the record name, a profile picture, and the social network icons that allow users to sign in to their accounts and view social data directly in Salesforce.

Social Accounts and Contacts must be enabled for your organization. Note that this component is only supported for Account, Contact, and Lead objects and can only be used once on a page. This component isn't available for Visualforce pages on Force.com sites.

**note:** The Social Accounts, Contacts, and Leads feature is now unavailable. See [Twitter/X Public API Access](https://help.salesforce.com/s/articleView?id=000396136&type=1).

## Example

This example displays the Social Accounts and Contacts viewer for a contact.

```visualforce

    <apex:page standardController="Contact">
      <social:profileViewer entityId="{!contact.id}"/>
    </apex:page>


```

## Attributes

| Attribute Name | Attribute Type | Description                                                                                                                  | Required? | API Version | Access |
| -------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- | ----------- | ------ |
| `entityId`     | id             | Entity ID of the record for which to display the Social Accounts and Contacts viewer; for example, Contact.Id.               | Yes       | 24.0        |        |
| `id`           | String         | An identifier that allows the component to be referenced by other components in the page.                                    |           | 14.0        | global |
| `rendered`     | Boolean        | A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true. |           | 14.0        | global |
