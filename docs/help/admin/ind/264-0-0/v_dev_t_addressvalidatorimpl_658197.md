---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab41214c3da41ffa3486217132c1a207cb42ba2ea23c41eeb5d9ae234d14eb35
title: AddressValidatorImpl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_addressvalidatorimpl_658197.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_addressvalidatorimpl_658197.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f9eaed9f706c513bc47cc72a2bb309e9c6be26bb50e0fc333453c53e1ea5c46
description: Returns a list of counties when a list of addresses are provided. The Validate method calls to SmartyStreets to validate whether the address passed in is valid and if it is valid, return the county to which this address belongs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AddressValidatorImpl

Returns a list of counties when a list of addresses are provided. The Validate method calls to SmartyStreets to validate whether the address passed in is valid and if it is valid, return the county to which this address belongs.

**Interface**

InterfaceRuleValidatorInterfaceRuleValidator

**Sample Code**

```
String clsName = 'AddressValidatorImpl';
   String sNS;
   List<ApexClass> acList = [SELECT Name, NameSpacePrefix FROM ApexClass WHERE Name=:clsName LIMIT 1];
   if(acList.size() > 0)
      sNS = acList[0].NameSpacePrefix;
   if(sNS == null || sNS.equals(''))
      sNS = '';
   Type t = Type.forName(sNS, clsName);
   if(t != null)
   {
      AddressValidatorImpl addrV = (AddressValidatorImpl)t.newInstance();
      addrV.setTest(true, 'https://api.smartystreets.com/street-address');
      List<SmartAddress> listOfAddrs= new List<SmartAddress>();
      SmartAddress tempAdd = new SmartAddress();
      tempAdd.street = '425 Market1 Street';
      tempAdd.street2 = 'fake';
      tempAdd.city = 'San Francisco';
      tempAdd.state = 'CA';
      tempAdd.zipcode = '94105';
      tempAdd.secondary = 'fake';
      tempAdd.lastline = 'fake';
      tempAdd.urbanization = 'fake';
      listOfAddrs.add(tempAdd);
      SmartAddress tempAdd2 = new SmartAddress();
      tempAdd2.street = '425 Market Street';
      tempAdd2.city = 'San Francisco';
      tempAdd2.state = 'CA';
      tempAdd2.zipcode = '94105';
      listOfAddrs.add(tempAdd2);
      List<Boolean> resultList = (List<Boolean>)addrV.Validate();
      addrV.set('listOfAddresses', listOfAddrs);
      resultList = (List<Boolean>)addrV.Validate();
      List<String> countyNameList = addrV.getCountyName();
      Logger.dbg(addrV.get('countyNameList'));
      addrV.Validate();
   }
```

**Related Implementations**

None