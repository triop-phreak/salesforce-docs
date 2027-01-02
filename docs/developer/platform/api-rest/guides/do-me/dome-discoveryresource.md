---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b94f56d27e797ddf7980409e4e6187090d27f3432f56b31b7be80fa3b81cf64a
title: List Available REST Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-discoveryresource.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-discoveryresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e18b382700bc3db82fb81f1e013c281d9bb98133c4c956fe604dd6b76022a7b
products:
  - Salesforce Platform
---

# List Available REST Resources

Use the Resources by Version resource to list the resources available for the specified API version. This provides the name and URI of each additional resource.

**Example**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/ -H "Authorization: Bearer token"
```

**Example request body:** none required

**Example JSON response body**

```nolang
{
   "tooling" : "/services/data/v68.0/tooling",
   "metadata" : "/services/data/v68.0/metadata",
   "eclair" : "/services/data/v68.0/eclair",
   "folders" : "/services/data/v68.0/folders",
   "prechatForms" : "/services/data/v68.0/prechatForms",
   "contact-tracing" : "/services/data/v68.0/contact-tracing",
   "jsonxform" : "/services/data/v68.0/jsonxform",
   "chatter" : "/services/data/v68.0/chatter",
   "payments" : "/services/data/v68.0/payments",
   "tabs" : "/services/data/v68.0/tabs",
   "appMenu" : "/services/data/v68.0/appMenu",
   "quickActions" : "/services/data/v68.0/quickActions",
   "queryAll" : "/services/data/v68.0/queryAll",
   "commerce" : "/services/data/v68.0/commerce",
   "wave" : "/services/data/v68.0/wave",
   "iot" : "/services/data/v68.0/iot",
   "analytics" : "/services/data/v68.0/analytics",
   "search" : "/services/data/v68.0/search",
   "smartdatadiscovery" : "/services/data/v68.0/smartdatadiscovery",
   "identity" : "https://MyDomainName.my.salesforce.com/id/
      00DRO0000008aXd2AI/005RO000000HfnkYAC",
   "composite" : "/services/data/v68.0/composite",
   "parameterizedSearch" : "/services/data/v68.0/parameterizedSearch",
   "fingerprint" : "/services/data/v68.0/fingerprint",
   "theme" : "/services/data/v68.0/theme",
   "nouns" : "/services/data/v68.0/nouns",
   "domino" : "/services/data/v68.0/domino",
   "event" : "/services/data/v68.0/event",
   "serviceTemplates" : "/services/data/v68.0/serviceTemplates",
   "recent" : "/services/data/v68.0/recent",
   "connect" : "/services/data/v68.0/connect",
   "licensing" : "/services/data/v68.0/licensing",
   "limits" : "/services/data/v68.0/limits",
   "process" : "/services/data/v68.0/process",
   "dedupe" : "/services/data/v68.0/dedupe",
   "async-queries" : "/services/data/v68.0/async-queries",
   "query" : "/services/data/v68.0/query",
   "jobs" : "/services/data/v68.0/jobs",
   "localizedvalue" : "/services/data/v68.0/localizedvalue",
   "mobile" : "/services/data/v68.0/mobile",
   "emailConnect" : "/services/data/v68.0/emailConnect",
   "consent" : "/services/data/v68.0/consent",
   "tokenizer" : "/services/data/v68.0/tokenizer",
   "compactLayouts" : "/services/data/v68.0/compactLayouts",
   "async" : "/services/data/v68.0/async",
"sobjects" : "/services/data/v68.0/sobjects",
   "actions" : "/services/data/v68.0/actions",
   "support" : "/services/data/v68.0/support"
}
```

**Example XML response body**

```nolang
<?xml version="1.0" encoding="UTF-8"?> 
<urls>
   <tooling>/services/data/v68.0/tooling</tooling>
   <metadata>/services/data/v68.0/metadata</metadata>
   <eclair>/services/data/v68.0/eclair</eclair>
   <folders>/services/data/v68.0/folders</folders>
   <prechatForms>/services/data/v68.0/prechatForms</prechatForms>
   <contact-tracing>/services/data/v68.0/contact-tracing</contact-tracing>
   <jsonxform>/services/data/v68.0/jsonxform</jsonxform>
   <chatter>/services/data/v68.0/chatter</chatter>
   <payments>/services/data/v68.0/payments</payments>
   <tabs>/services/data/v68.0/tabs</tabs>
   <appMenu>/services/data/v68.0/appMenu</appMenu>
   <quickActions>/services/data/v68.0/quickActions</quickActions>
   <queryAll>/services/data/v68.0/queryAll</queryAll>
   <commerce>/services/data/v68.0/commerce</commerce>
   <wave>/services/data/v68.0/wave</wave>
   <iot>/services/data/v68.0/iot</iot>
   <analytics>/services/data/v68.0/analytics</analytics>
   <search>/services/data/v68.0/search</search>
   <smartdatadiscovery>/services/data/v68.0/smartdatadiscovery</smartdatadiscovery>
   <identity>https://MyDomainName.my.salesforce.com/id/
      ​​​00DRO0000008aXd2BI/​005RO000000HfnkYAB</identity>
   <composite>/services/data/v68.0/composite</composite>
   <parameterizedSearch>/services/data/v68.0/parameterizedSearch</parameterizedSearch>
   <fingerprint>/services/data/v68.0/fingerprint</fingerprint>
   <theme>/services/data/v68.0/theme</theme>
   <nouns>/services/data/v68.0/nouns</nouns>
   <domino>/services/data/v68.0/domino</domino>
   <event>/services/data/v68.0/event</event>
   <serviceTemplates>/services/data/v68.0/serviceTemplates</serviceTemplates>
   <recent>/services/data/v68.0/recent</recent>
   <connect>/services/data/v68.0/connect</connect>
   <licensing>/services/data/v68.0/licensing</licensing>
   <limits>/services/data/v68.0/limits</limits>
   <process>/services/data/v68.0/process</process>
   <dedupe>/services/data/v68.0/dedupe</dedupe>
   <async-queries>/services/data/v68.0/async-queries</async-queries>
   <query>/services/data/v68.0/query</query>
   <jobs>/services/data/v68.0/jobs</jobs>
   <localizedvalue>/services/data/v68.0/localizedvalue</localizedvalue>
   <mobile>/services/data/v68.0/mobile</mobile>
   <emailConnect>/services/data/v68.0/emailConnect</emailConnect>
   <consent>/services/data/v68.0/consent</consent>
   <tokenizer>/services/data/v68.0/tokenizer</tokenizer>
   <compactLayouts>/services/data/v68.0/compactLayouts</compactLayouts>
      <async>/services/data/v68.0/sobjects</async>
   <sobjects>/services/data/v68.0/sobjects</sobjects>
   <actions>/services/data/v68.0/actions</actions>
   <support>/services/data/v68.0/support</support>
</urls>
```

## Further Information

For information about the identity resource, see [Identity URLs](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_using_openid.htm&type=5).

For the other resources, see [Reference](https://developer.salesforce.com/docs/platform/api-rest/resources/resources-list.md).

