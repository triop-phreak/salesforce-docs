---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f67eef5154c36887c567b08894c769ccfa2fd0af80c9dd5e11b28bf38f8dd43
title: Social Message DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-socialmessagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-socialmessagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ec6d9df1b0f703399b42b2dd49328f07ad7817c3a480304c93915590aa8e098
products:
  - Data 360
---
# Social Message DMO

## Object Properties

**Object API Name:** `ssot__SocialMessage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ChannelEngagementId** has a FOREIGNKEY relationship with the [Channel Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-channelengagementdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [ImageUrl](#imageurl)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ChannelEngagementId](#kq_channelengagementid)
- [KQ_Id](#kq_id)
- [MessageText](#messagetext)
- [MessageTextTagsList](#messagetexttagslist)
- [SocialMessageCategory](#socialmessagecategory)
- [SocialMessageCreatedDate](#socialmessagecreateddate)
- [StoryText](#storytext)
- [StoryTextTagsList](#storytexttagslist)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ssot__ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** The channel engagement associated with the social message.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SocialMessage record. Maximum size is 36 characters.

### ImageUrl

- **Field API Name:** `ssot__ImageUrl__c`
- **Data Type:** TEXT
- **Description:** A link to the picture included in the post.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ChannelEngagementId

- **Field API Name:** `KQ_ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChannelEngagementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MessageText

- **Field API Name:** `ssot__MessageText__c`
- **Data Type:** TEXT
- **Description:** Free text field that contains the message in the social media post.

### MessageTextTagsList

- **Field API Name:** `ssot__MessageTextTagsList__c`
- **Data Type:** TEXT
- **Description:** Comma seperated list of hashtags associated with the social message.

### SocialMessageCategory

- **Field API Name:** `ssot__SocialMessageCategory__c`
- **Data Type:** TEXT
- **Description:** Indicates the type of entity (, business, organization, or public figure) that created the post.

### SocialMessageCreatedDate

- **Field API Name:** `ssot__SocialMessageCreatedDate__c`
- **Data Type:** DATEONLY
- **Description:** Records the creation date for the individual social posts.

### StoryText

- **Field API Name:** `ssot__StoryText__c`
- **Data Type:** TEXT
- **Description:** The text of stories, such as those generated when two users become friends for example John Doe is now friends with Jane Smith. or for custom stories I just bought this cool laptop!

### StoryTextTagsList

- **Field API Name:** `ssot__StoryTextTagsList__c`
- **Data Type:** TEXT
- **Description:** Comma seperated list of hashtags associated with the story.
