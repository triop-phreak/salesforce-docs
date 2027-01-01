---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8f044ac34044cc2bbfaab75595ee3a697341770c0692c658fe83468ca342ef7
title: Security Enhancements for Standard User Profiles in CME Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/security_enhancements_for_standard_user_profiles_in_cme_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.security_enhancements_for_standard_user_profiles_in_cme_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a27130e9cf76727072802db21397fcb16fffb776e15f98b538340d89450a156
description: To secure your data, update the permissions for Standard User profiles.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Security Enhancements for Standard User Profiles in CME Managed Package

To secure your data, update the permissions for Standard User profiles.

Update the permissions for these custom objects to CRUD:

 
| Custom Objects | Permission Type |
| --- | --- |
| vlocity\_cmt\_\_quoteappliedpromotionitem\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_quoteappliedpromotion\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quotegroup\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quotelineitempricingadjustment\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quotelineitemrelationship\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quotepricingadjustment\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quotediscountitem\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quotediscountpricing\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quotediscount\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quotemember\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_quoteproductrollup\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_orderitempriceadjustment\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_orderrelationship\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_orderproductrollup\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunityappliedpromotionitem\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunityappliedpromotion\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunitygroup\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunitylineitemrelationship\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunitypriceadjustment\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunitydiscountitem\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunitydiscountpricing\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunitydiscount\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_opportunitymember\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_assetpricingadjustment\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_accountappliedpromotionitem\_\_c | Create, Read, Update, Delete |
| vlocity\_cmt\_\_asyncprocess\_\_c | Create, Read, Update, Delete |

Update the permissions for these custom objects, custom metadata types, and custom settings to READ:

 
| Custom Objects | Permission Type |
| --- | --- |
| vlocity\_cmt\_\_asyncprocessjob\_\_c | Read |
| vlocity\_cmt\_\_asyncprocessstep\_\_c | Read |
| vlocity\_cmt\_\_asyncprocess\_\_c | Read |
| vlocity\_cmt\_\_cachedapiresponse\_\_c | Read |
| vlocity\_cmt\_\_configurationsnapshot\_\_c | Read |
| vlocity\_cmt\_\_interfaceimplementationdetail\_\_c | Read |
| vlocity\_cmt\_\_interfaceimplementation\_\_c | Read |
| vlocity\_cmt\_\_vlocityapimetadata\_\_c | Read |
| vlocity\_cmt\_\_vlocityaction\_\_c | Read |
| vlocity\_cmt\_\_calculationmatrixcolumn\_\_c | Read |
| vlocity\_cmt\_\_calculationmatrixdimension\_\_c | Read |
| vlocity\_cmt\_\_attributeassignmentexport\_\_c | Read |
| vlocity\_cmt\_\_attributeassignmentrule\_\_c | Read |
| vlocity\_cmt\_\_attributeassignment\_\_c | Read |
| vlocity\_cmt\_\_entityfilterconditionargument\_\_c | Read |
| vlocity\_cmt\_\_objectfieldattribute\_\_c | Read |
| vlocity\_cmt\_\_objectruleassignment\_\_c | Read |
| vlocity\_cmt\_\_picklistvalue\_\_c | Read |
| vlocity\_cmt\_\_picklist\_\_c | Read |
| vlocity\_cmt\_\_pricingcomponent\_\_c | Read |
| vlocity\_cmt\_\_productrelationshiptype\_\_c | Read |
| vlocity\_cmt\_\_TimePlan\_\_c | Read |
| vlocity\_cmt\_\_TimePolicy\_\_c | Read |

 
| Custom Metadata Type | Permission Type |
| --- | --- |
| vlocity\_cmt\_\_functiondefinition\_\_mdt | Read |
| vlocity\_cmt\_\_cpqmembertype\_\_mdt | Read |

 
| Custom Setting | Permission Type |
| --- | --- |
| vlocity\_cmt\_\_triggersetup\_\_c | Read |
| vlocity\_cmt\_\_cpqconfigurationsetup\_\_c | Read |
| vlocity\_cmt\_\_customclassimplementation\_\_c | Read |
| vlocity\_cmt\_\_fieldsettings\_\_c | Read |
| vlocity\_cmt\_\_userencryptionsettings\_\_c | Read |
| vlocity\_cmt\_\_vlocitydatacache\_\_c | Read |
| vlocity\_cmt\_\_vlocityfeature\_\_c | Read |
| vlocity\_cmt\_\_customfieldmap\_\_c | Read |
| vlocity\_cmt\_\_customfilterformula\_\_c | Read |
| vlocity\_cmt\_\_customfilter\_\_c | Read |
| vlocity\_cmt\_\_customobjectmap\_\_c | Read |
| vlocity\_cmt\_\_fieldsconfiguration\_\_c | Read |
| vlocity\_cmt\_\_fieldslookupconfiguration\_\_c | Read |