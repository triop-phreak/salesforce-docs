---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a39015ff59209014770ae20246223c1298c2822ee40b972202d35bca21eff2f6
title: JSON Structure for Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_json_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_json_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d03d0b71326d475f7070f16ae693b23de3b2bfc9f915de165919bdd7b21ef82
description: Understand the hierarchy and structure of the JSON properties that are available to the Mustache template processor in Life Sciences Customer Engagement email templates.
products:
  - Life Sciences
release: "264"
---
# JSON Structure for Email Templates

Understand the hierarchy and structure of the JSON properties that are available to the Mustache template processor in Life Sciences Customer Engagement email templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

In the Life Sciences Cloud mobile app, all populated account and user fields, along with the associated objects, are available in lowercase within the JSON. Formula fields aren’t included.

```
{
	"sender" : {
		"firstname" : "John",
		"lastname" : "Doe",
		"username" : "john.doe@company.com",
		"email" : "john.doe@company.com",
...,
		"useradditionalinfo" : {
			"userpictureurl" : "https://publicurltopicture.com/user-picture",
			"secondaryphone" : "555-5555",
			...,
			"secondaryemail" : "jdoe@anotheremail.com"
},
"lifesciencemobileapp" : {
			"devicemetadataversion" : ""
			...,
			"isdownloadsyncsuccessful" : true
}
},
"recipient" : {
	"firstname" : "Jane",
	"lastname" : "Smith",
	"personemail" : "jane.smith@recipient.com",
	...
	"healthcareprovider" : {
		"providertype" : "Medical Doctor",
		...,
		"phoneticname" : "Jayn Doe"
},
healthcareproviderspecialty : {
	"specialtycode" : "1234567",
		...,
		"specialtytype" : "Oncology"
}
contactpointaddress : {
	"addresstype" : "Business",
		...,
		"address" : "123 Main St, San Francisco, CA, 94115"
},
contactpointemail : [
{
	"emailaddress" : "jsmith@companyemail.com",
		...,
		"preferencerank" : "1"
},
{
	"emailaddress" : "jsmith2@companyemail.com"
	...
}
],
contactpointphones : [
{
	"telephonenumber" : "555-5550",
		...,
		"isprimary" : true
},
{
	"telephonenumber" : "555-5551",
		...

}
],
contactpointsocials : [
{
	"socialplatformprovider" : "Facebook",
		...,
		"socialhandlename" : "Jane Doe"
},
{
	"socialplatformprovider" : "Twitter"
	...
}
],
},
"visit" : {
	"status" : "Planned",
	...,
	"visitpriority" : "High",
	"providervisit" : {
		"isadhocprovidervisit" : true,
		...,
		"isconfirmed" : true
}
},
"surveyinvitationlink" : "https://invitationtosurvey.com/link",
"surveydevelopername" : "Survey Developer Name",
"remotesession.url" : "https://urltosession.com/session-id"
}
```

This code enables you to use the raw JSON that's supplied to the Mustache template processor as a JavaScript object variable.

```
<script type="text/javascript">
<script type="text/javascript">
    var allData = {{{.}}};
</script>
```