---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87040e4d1f01db2f326721a99af533e5c61e5e6899fc2edcf803598880e240aa
title: Create Attribute Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_attribute_rules_608035.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_attribute_rules_608035.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c299a7909f1bb7e201711323c279b04b770574e92dc8c8cea541a4b18bf3aa0
description: Create attribute rules that define how attributes and their values are shown or hidden from users.
products:
  - Insurance
release: "264"
---
# Create Attribute Rules

Create attribute rules that define how attributes and their values are shown or hidden from users.

1. Open the child spec or root product spec you want to add attribute rules to.
2. On the Attributes tab, click the row of the attribute you want to add a rule to.
3. On the right pane where the attribute details are, click the Rules icon ![The rules icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/rules.png) at the top of the pane.
4. Click **Add Rule**.
5. Choose a **Type**.
    
    - **Hide**
        
        Hides this attribute/value if the expression you enter in step 4 = true.
    - **Message**
        
        Displays a message if the expression = **true**.
        
        You can choose from four message types:
        
        - **Information**: Black text
        - **Warning**: Orange text
        - **Error**: Red text
            
            In an OmniScript LWC, if you select Error for tasks associated with an attribute value rule the error message displays, but the user can continue with the task without resolving the error.
        - **Recommendation**: Blue text
    - **Set Value**
        
        Displays a value if the expression = **true**. You must enter a value to set. The value can be calculated, static, or any of the functions listed in the **Functions** box below.
    - **Set Default Value**
        
        Sets a default value for this attribute to display if the rule condition is met. The user can change this value when going through a quote or policy flow.
        
        The `InsProductService: getRatedProducts` runs this rule.
6. Enter the rule into **Expression**.
    
    If you're creating a Set Value or Set Default Value attribute rule that applies to a specific user profile, use the syntax `USER_PROFILE == '<_profile name_>'`. For example:
    
    `USER_PROFILE == 'Customer Service Representative'`
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    If you use a Picklist attribute in a Set Value or Set Default Value rule, verify that the rule expresses the attribute's data type as text for the Value to Set and in the rule's Expression. Picklist attribute values are stored as text, even if the corresponding picklist has another **Data Type**, such as **Number**.