---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5854be3075e4cbf08aa4f8e1f4acd41693cf5855210a3180f9f9e09519bed74
title: messaging:plainTextEmailBody
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-messaging-plaintextemailbody.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-messaging-plaintextemailbody.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1eda034f77c887e174a8b148243b2c140f2ecaa4d4fdee44a62019913f09759
products:
  - Salesforce Platform
---

# messaging:plainTextEmailBody

The plain text (non-HTML) version of the email body.

## Example

```apex
<messaging:emailTemplate recipientType="Contact"
	relatedToType="Account"
	subject="Case report for Account: {!relatedTo.name}"
	replyTo="support@acme.com">
            
	<messaging:plainTextEmailBody>
		Dear {!recipient.name}, 
            
		Below is a list of cases related to {!relatedTo.name}.
            
		<apex:repeat var="cx" value="{!relatedTo.Cases}">         
			Case Number: {!cx.CaseNumber}
			Origin: {!cx.Origin}
			Contact-email: {!cx.Contact.email}
			Status: {!cx.Status}         
		</apex:repeat> 
            
		For more detailed information login to Salesforce.com
            
	</messaging:plainTextEmailBody>
            
</messaging:emailTemplate>
```

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the plainTextEmailBody component to be referenced by other components in the page.| |14.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|

**See Also**  


-   [Visualforce Email Templates](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/email-and-templates/pages-email-templates-intro.md)

