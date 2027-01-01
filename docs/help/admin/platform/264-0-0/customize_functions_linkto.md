---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d75dbb9c7b61e5fabb3373a69d5d66ab4c126db330febcd20acd18735f94bf2
title: LINKTO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_linkto.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_linkto.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77ac190e656129752557040a8fc71fbab78f01292aad090a037e824c7f4f6ce0
description: Returns a relative URL in the form of a link (href and anchor tags) for a custom s-control or Salesforce page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# LINKTO

Returns a relative URL in the form of a link (href and anchor tags) for a custom s-control or Salesforce page.

## Use

`{!LINKTO(label, target,​ id, [inputs], [no override]}​` and replace label with the text for the link, target with the URL, and id with a reference to the record. Inputs are optional and can include any additional parameters you want to add to the link. The no override argument is also optional and defaults to “false.” It applies to targets for standard Salesforce pages such as $Action.Account.New. Replace no override with “true” when you want to display a standard Salesforce page regardless of whether you have defined an override for it elsewhere.

## Tips

- Avoid using this function in an inline s-control if you want it to open in a new window.
- Enclose multiple inputs in brackets to indicate they are together:
    
    ```
    {!LINKTO("View Case", $Action.Case.View, Case.Id, [parm1="A", parm2="B"])}
    ```
- Set inputs to null if you do not have any to pass yet you want to set the no override argument:
    
    ```
    {!LINKTO("View Case", $Action.Case.View, Case.Id, null, true)}
    ```
- When you override the tab home page for a standard or custom tab, use the tab’s $Action global variable as the target value, and the tab’s object type for the id value. For example, `LINKTO("Accounts Tab", $Action.Account.Tab, $ObjectType.Account)`
- This function is only available in custom buttons, links, and s-controls.

![New Account S-Control Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

New Account S-Control Example

```html
<html>
    <body>
        {!LINKTO(
            "Create a New Account", 
            $Action.Account.New, 
            $ObjectType.Account
         )}
    </body>
</html>
```

This example allows users to click a link to create an account. It is useful in account list views or Web tabs where you want users to create an account directly from that page. Use the $Action global variable to access the new account page in Salesforce.

![Email Window S-Control Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Email Window S-Control Example

```html
<html>
<body>
{!LINKTO("Email link", ​
  "mailto:support@yourcompany.com?​​subject=Please%20Help")};
</body>
</html>
```

This example launches a new email window addressed to support@yourcompany.com with the subject “Please Help” whenever a user clicks “Mail link.”

![Link to Another S-Control Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Link to Another S-Control Example

```html
<html>
<body>
{!LINKTO("Check for duplicates",​ 
  $Scontrol.dedup_account, Account.Id)}
</body>
</html>
```

Use this example to generate a page containing a hyperlink labeled “Check for duplicates.” When users click this link, Salesforce runs your custom s-control. This example assumes you have already created a custom s-control to find duplicate accounts and merge their information.