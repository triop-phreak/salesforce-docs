---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a494acdf6ad2e6995fdd76a7440f1ba4514b22e8d2f22d140ad9cf5a95bece5
title: Personalize with Custom Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_personalize_with_custom_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_personalize_with_custom_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e697c286a1a3b55ca062dfba055b66e690c5aec06cd5304350db0f321062af4b
description: Use custom objects and AMPscript to personalize your messages in Marketing Cloud Connect for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Personalize with Custom Objects

Use custom objects and AMPscript to personalize your messages in Marketing Cloud Connect for Marketing Cloud Engagement.

Use custom objects associated to a contact or lead for personalization in triggered sends from the Sales and Service Clouds. Use AMPscript with custom objects for more personalization.

For example, instead of sending generic replies such as, “Susan, your case has been closed,” use custom objects to personalize the reply as “Susan, your Case ABC123XYZ, ‘Unable to Send’ was closed at 11:29PM by John Smith.”

Sample:

```html
%%[
Set @mySObject = SObject
Set @myRecordId = RecordId
set @Case = RetrieveSalesforceObjects(SObject,"Subject,Status","Id", "=", RecordId)
Set @CaseRow = Row(@Case, 1)
Set @Subject = FIELD(@CaseRow, "Subject")
Set @Status = FIELD(@CaseRow, "Status")
]%% 
<br><br>
SObject From API Call: %%=v(@mySObject)=%% <br>
RecordId From API Call: %%=v(@myRecordId)=%% <br>
Subject From RetrieveSalesforceObjects: %%=v(@Subject)=%% <br>
Status From RetrieveSalesforceObjects: %%=v(@Status)=%% <br>
```

#### See Also

- [Introduction to Programmatic Marketing Content](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/programmatic-content-overview.html)