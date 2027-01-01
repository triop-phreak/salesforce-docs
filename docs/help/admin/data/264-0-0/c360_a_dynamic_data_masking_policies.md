---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e260f34790dee3b3adfb8fde50b0f05e209b1f315e5062f3cb2c42c730bbfadc
title: Dynamic Data Masking Policies in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_dynamic_data_masking_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_dynamic_data_masking_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daf053d8eed5b78da8a768cdcfcb7d9fb2c166612e5dab2638a8abb7352bbd23
description: Dynamic data masking conceals sensitive data without altering its usability, accuracy, or relationships. It applies to all Data 360 objects and fields, regardless of the access method.
products:
  - Data 360
release: "264"
---
# Dynamic Data Masking Policies in Data 360

Dynamic data masking conceals sensitive data without altering its usability, accuracy, or relationships. It applies to all Data 360 objects and fields, regardless of the access method.

Data 360 protects sensitive data by encrypting it at rest, which prevents unauthorized access even if the database is compromised. With dynamic data masking, authorized users can view the data, but sensitive data is masked to prevent them from seeing it in plaintext.

Masking works together with other security features. First, access policies determine if users can see data. Then, masking policies determine if the user sees the data masked or unmasked. This is also known as dynamic or query-time masking.

Supported masking methods include redaction (with selective redaction), nullification, and rounding of datetime or numeric values for structured data.

- **[Dynamic Masking Types in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_types_of_dynamic_data_masking.htm&release=264.0.0&type=5)**  
    Dynamic data masking policies protect sensitive data by changing or hiding values when you query them. This is done based on user information, roles, or policy rules, but it doesn't change the data itself.
- **[Create a Dynamic Data Masking Policy for Structured Data in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_dynamic_data_masking_policy.htm&release=264.0.0&type=5)**  
    Protect sensitive information by restricting data visibility based on user roles and permissions.
- **[Unstructured Data Masking in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_unstr_data_masking.htm&release=264.0.0&type=5)**  
    Protect sensitive information in unstructured files, such as PDFs, text documents, and HTML files, from unauthorized access. When you ingest unstructured data in Data 360, automatic tagging and masking policies hide personal, financial, and health details in search and query results.
- **[Create a Dynamic Data Masking Policy for Unstructured Data](https://help.salesforce.com/s/articleView?id=data.c360_a_create_unstruc_dynamic_data_masking_policy.htm&release=264.0.0&type=5)**  
    Define a masking policy to protect sensitive information in unstructured files, such as PDFs and text documents.
- **[Dynamic Data Masking Best Practices](https://help.salesforce.com/s/articleView?id=data.c360_a_dynamic_masking_best_practices.htm&release=264.0.0&type=5)**  
    Use these best practices to protect sensitive information with dynamic data masking in Data 360 while preserving data usability and query performance.