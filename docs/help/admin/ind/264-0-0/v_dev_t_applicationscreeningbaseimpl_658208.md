---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64d46c114fb384f86963b6faa428feaca69a8277ebbe4369422ef5eefbc20209
title: ApplicationScreeningBaseImpl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_applicationscreeningbaseimpl_658208.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_applicationscreeningbaseimpl_658208.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 069107a4376151459adcf9b0a326f16d128c42feb506a88bc8a82b2c69f0b8b8
description: Calls validation on an application and populates the screening result and summary on the Application object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ApplicationScreeningBaseImpl

Calls validation on an application and populates the screening result and summary on the Application object.

**Interface**

InterfaceApplicationScreeningInterfaceApplicationScreening

**Sample Code**

```
Application__c app = new Application__c(Name='food assistance', Type__c='Child Care', Content__c='');
insert app;
ApplicationScreeningBaseImpl ab = new ApplicationScreeningBaseImpl();
Logger.dbg(ab.Screen((Id)app.Id));
Logger.dbg(ab.GetError());
```

**Related Implementations**

None