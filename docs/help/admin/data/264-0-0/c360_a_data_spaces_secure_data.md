---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c2a96d762a53efa10dd6ef0ce14cfbad6bc393b9b45cb0859917f7d86b3edcd
title: Secure Your Data with Data Spaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_spaces_secure_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_secure_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63fedcc9ed1102148a6010adfed7186d8d013c65780ef76717cd10620a3dbf19
description: Logically segregate your data using Data Spaces so that different brands, regions, or business units can operate independently within the same Salesforce Data 360 instance. This segregation ensures that users access only the data that belongs to the Data Space they’re assigned to. Control access to data spaces with permission sets. By default, users with standard permission sets are granted access to the default data space. Create additional permission sets and customize which data spaces they’re associated with to change how users can view, update, or manipulate data in your org’s data spaces.
products:
  - Data 360
release: "264"
---
# Secure Your Data with Data Spaces

Logically segregate your data using Data Spaces so that different brands, regions, or business units can operate independently within the same Salesforce Data 360 instance. This segregation ensures that users access only the data that belongs to the Data Space they’re assigned to. Control access to data spaces with permission sets. By default, users with standard permission sets are granted access to the default data space. Create additional permission sets and customize which data spaces they’re associated with to change how users can view, update, or manipulate data in your org’s data spaces.

- **[Associate a Permission Set with a Data Space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&release=264.0.0&type=5)**  
    When Data Cloud is enabled, the default data space is associated with standard Data Cloud permission sets, except the Data Cloud Architect. To give access to other data spaces, change the data space permission set that it’s associated with or create a permission set.
- **[Data Space Access with Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_access_with_perm_sets.htm&release=264.0.0&type=5)**  
    To grant users access to a data space, add a data space access entry to a permission set. Each entry controls these settings:
- **[Manage Feature Access for Data Space-Aware Data Cloud Features](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_feature_access.htm&release=264.0.0&type=5)**  
    By default, Data Cloud standard permission sets control access to Data Cloud features with preset object permissions. You can further restrict feature access within each data space assigned to a permission set by changing the data space’s feature permissions.