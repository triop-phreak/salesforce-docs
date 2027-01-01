---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f8501159ebc68b30bf1cdd82f95e73febc7dd07927f74c26d11398327a09c66
title: Using Context Rules to Check User's Eligibility in Self-Service Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_using_context_rules_to_check_user_s_eligibility_in_self_service_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_using_context_rules_to_check_user_s_eligibility_in_self_service_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bafa538ee64d6f9c1737f993d9a6cbda804a6614a11b571c065116fcc38213b
description: "The following configurations enable you to evaluate the eligibility of the logged-in user for self-service transactions:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Using Context Rules to Check User's Eligibility in Self-Service Transactions

The following configurations enable you to evaluate the eligibility of the logged-in user for self-service transactions:

- [Create a New Custom Formula Field for the Order Object](https://help.salesforce.com/s/articleView?id=ind.comms_using_context_rules_to_check_user_s_eligibility_in_self_service_transactions.htm&release=264.0.0&type=5 "This task is a step in the process for Using Context Rules to Check User's Eligibility in Self-Service Transactions.")
- [Create a New Rule with Simple Condition](https://help.salesforce.com/s/articleView?id=ind.comms_using_context_rules_to_check_user_s_eligibility_in_self_service_transactions.htm&release=264.0.0&type=5 "This task is a step in the process for Using Context Rules to Check User's Eligibility in Self-Service Transactions.")

## Creating a New Custom Formula Field for the Order Object

This task is a step in the process for Using Context Rules to Check User's Eligibility in Self-Service Transactions.

To create a new field:

1. As a System Administrator, navigate to **Setup**.
2. Search for Orders Fields.
3. In the Order Custom Fields & Relationships section, click **New**.
4. In the **Data Type** page, select **Text**.
5. Click **Next**.
6. Complete the required fields.
7. In the **Default Value** text area, click **Show Formula Editor**.
8. Define the validation formula: `$User.<Field>`
    
    For example, the below formula checks whether the currently logged in user belongs to a specific company:
    
    `$User.CompanyName`
9. Click **Next** and **Save**.
10. In the list of custom fields, find the new field.
11. Copy and save the API name without the namespace.
    
    For example:
    
    `UserCompany__c`
    
    You will use the API name when configuring a new context dimension.

## Creating a New Rule with Simple Condition

This task is a step in the process for Using Context Rules to Check User's Eligibility in Self-Service Transactions.

To create a new rule:

1. In **Vlocity Product Console**, the **Rules** area, click the **Plus** icon.
2. Complete the required fields and click **Save**.
3. In the right menu, click the **Rule Conditions** option.
4. Click **Add Condition** and select **Simple**.
5. Enter the following rule conditions:
    
    - **Code** — any unique value
    - **Field Name** — name of the context dimension you have created
    - **Operator** — select a desired operator
    - **Value** — select a desired value
    - **Fail Level** — select a desired value