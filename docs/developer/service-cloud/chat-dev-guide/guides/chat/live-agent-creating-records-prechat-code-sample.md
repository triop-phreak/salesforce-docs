---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4def36365e2213bab7fec21de1732402260583c97634b6f2c04c1f33d418f49
title: Find and Create Records Pre-Chat API Code Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-code-sample.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-code-sample.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bd4ed566bd821cebb06eb8a2314facb0936877aa4fbfac697ffa9585e09db2c
products:
  - Service Cloud
---

# Find and Create Records Pre-Chat API Code Sample

Test and preview how to automatically create records when a customer completes a pre-chat form using this code sample.

The following code searches for and creates records when a customer completes a pre-chat form using the following methods:

-   findOrCreate.map
-   findOrCreate.map.doFind
-   findOrCreate.map.isExactMatch
-   findOrCreate.map.doCreate
-   findOrCreate.saveToTranscript
-   findOrCreate.showOnCreate
-   findOrCreate.linkToEntity


```javascript
<form method="post" action="#">
<label>First Name: </label> <input type='text' name='liveagent.prechat:ContactFirstName' /><br />
<label>Last Name: </label> <input type='text' name='liveagent.prechat:ContactLastName' /><br />
<label>Subject: </label> <input type='text' name='liveagent.prechat:CaseSubject' /><br />
<input type="hidden" name="liveagent.prechat:CaseStatus" value="New" /><br />
<input type="hidden" name="liveagent.prechat.findorcreate.map:Contact" value="FirstName,ContactFirstName;LastName,ContactLastName" />
<input type="hidden" name="liveagent.prechat.findorcreate.map.doFind:Contact" value="FirstName,true;LastName,true" />
<input type="hidden" name="liveagent.prechat.findorcreate.map.isExactMatch:Contact" value="FirstName,true;LastName,true" />
<input type="hidden" name="liveagent.prechat.findorcreate.map.doCreate:Contact" value="FirstName,true;LastName,true" />
<input type="hidden" name="liveagent.prechat.findorcreate.saveToTranscript:Contact" value="ContactId" />
<input type="hidden" name="liveagent.prechat.findorcreate.showOnCreate:Contact" value="true" />
<input type="hidden" name="liveagent.prechat.findorcreate.linkToEntity:Contact" value="Case,ContactId" />
<input type="hidden" name="liveagent.prechat.findorcreate.map:Case" value="Subject,CaseSubject;Status,CaseStatus" />
<input type="hidden" name="liveagent.prechat.findorcreate.map.doCreate:Case" value="Subject,true;Status,true" />
<input type="submit" value="Submit" />
</form>
```

