---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30933dae038623a20162fbc7e12e44fafec4ab42bd593150c207182f73cd3f72
title: Extend the Configurable Self-Reg Handler in Apex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_login_discovery_review_config_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_discovery_review_config_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb0d8d808672f58c70e6cc9c83575645fa308eef5dfb6a4a2a25f55ca1598746
description: When you select the Configurable Self-Reg Page registration type on the Login & Registration page, Salesforce generates the AutoCreatedConfigSelfReg handler. The handler contains logic for users to register with their email address or phone number. You can modify the handler in Apex to customize self-registration. You can add logic to ensure that a new member’s email address and phone number are unique in your org.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Extend the Configurable Self-Reg Handler in Apex

When you select the Configurable Self-Reg Page registration type on the Login & Registration page, Salesforce generates the AutoCreatedConfigSelfReg handler. The handler contains logic for users to register with their email address or phone number. You can modify the handler in Apex to customize self-registration. You can add logic to ensure that a new member’s email address and phone number are unique in your org.

You can find the generated Configurable Self-Reg handler from the Setup Apex Classes page. Its name begins with AutoCreatedConfigSelfReg, followed by a series of digits to ensure that the name is unique. You can rename the handler to something more meaningful.

Before you extend the configurable self-reg handler, it's useful to understand how the generated handler works.

If you choose Email as the verification method on the Login & Registration page, when a new user clicks the sign-up link on the login page, Salesforce prompts for an email address. The user receives a one-time password. When the user enters the verification code on the Verify page, their account is created and they're logged in. If you choose Text Message as the verification method, the user is prompted to enter a phone number. Salesforce sends the user a verification code via SMS. When the user enters their code on the Verify page, their account is created and they're logged in. By requiring verification, you can reduce the number of dummy users cluttering your org.

The `Auth.ConfigurableSelfRegHandler` class contains logic for generating the user fields required to create a user in case the user doesn’t supply them. The handler generates default values, ensuring that the values are unique by appending a timestamp. You can modify the handler to make sure that the email address and phone number of the customer or partner are also unique.

Now that you understand how the generated handler works, you can modify the code to customize your self-registration process.

1. Find the name of the Configurable Self-Reg handler on the Login & Registration page.
    1. From Setup, in the Quick Find box, enter All Sites, then select **All Sites**.
    2. Next to your site name, click **Workspaces**.
    3. From Experience Workspaces, select **Administration**, and then select **Login & Registration**.
    4. Under Registration Page Configuration, notice the name next to Configurable Self-Reg Handler. For example, AutocreatedConfigSelfReg1535145601649.
2. Find the handler from Setup.
    1. From Setup, in the Quick Find box, enter Apex, then select **Apex Classes**.
    2. To view the code, from the list of Apex classes, locate the handler, and click the name to open it.
3. (Optional) Rename the handler for your convenience.
    1. Click **Edit**.
        
        The name of the Configurable Self-Reg Handler appears in the first line of code:
        
        ```java
        global class AutocreatedConfigSelfReg1532475901849 implements Auth.ConfigurableSelfRegHandler
        ```
        
        .
    2. Replace the autocreated name with your own. For example, `ConfigureSelfRegHandlerMySite`.
    3. Save your changes.
4. To customize your self-registration process, modify the Apex code. For more information on usage, methods, and example implementations, see the [ConfigurableSelfRegHandler Interface](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_Auth_ConfigurableSelfRegHandler.htm) documentation in the _Apex Reference Guide_.